/**
 * mappedGraph — asking the dr CLI for a model read through a spec mapping, and
 * telling an older CLI (no route) from a failure.
 */

import { describe, it, expect, vi } from 'vitest';
import {
  fetchMappedGraph,
  isMappedGraph,
  isMappingUnavailable,
  mappedGraphUrl,
  MappingRequestError,
  postMappedGraph,
  toMappingPayload,
} from '@/apps/embedded/data/mapping/mappedGraph';
import { derive, link, node, ref } from './c4/fixture';
import { mappedGraphOf } from '../helpers/c4Mapped';

const REF = { project: 'my project', checkout: 'feature/x' };

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

function sample() {
  const app = node('ux.uxapplication', 'Web', { channel: 'web' }, 'The web app.');
  const a = node('application.applicationcomponent', 'Shell', { type: 'internal' });
  return { app, a, model: derive([app, a], [link(app, 'composes', a)]) };
}

describe('mappedGraph: the request', () => {
  it('names the checkout and the mapping, encoded', () => {
    expect(mappedGraphUrl(REF, 'c4')).toBe('/api/projects/my%20project/checkouts/feature%2Fx/mappings/c4');
  });

  it('sends a model with each node named by the viewer\'s dotted id', () => {
    const { app, a, model } = sample();
    const payload = toMappingPayload(model);
    expect(payload.nodes.map((n) => n.path)).toEqual([ref(app), ref(a)]);
    expect(payload.nodes[0]).toMatchObject({ id: app.id, type: 'uxapplication', layer_id: 'ux', name: 'Web', description: 'The web app.', attributes: { channel: 'web' } });
    expect(payload.links).toEqual([{ id: model.links[0].id, source: app.id, target: a.id, type: 'composes' }]);
  });

  it('GETs the checkout\'s model and POSTs one it built', async () => {
    const { model } = sample();
    const graph = mappedGraphOf(model);
    const fetcher = vi.fn(async () => json(graph));

    expect(await fetchMappedGraph(REF, 'c4', fetcher as unknown as typeof fetch)).toEqual(graph);
    expect(fetcher).toHaveBeenLastCalledWith(mappedGraphUrl(REF, 'c4'), { headers: { Accept: 'application/json' } });

    expect(await postMappedGraph(REF, 'c4', model, fetcher as unknown as typeof fetch)).toEqual(graph);
    const [url, init] = fetcher.mock.calls[1] as unknown as [string, RequestInit];
    expect(url).toBe(mappedGraphUrl(REF, 'c4'));
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual(toMappingPayload(model));
  });
});

describe('mappedGraph: the answer', () => {
  it('knows a mapped graph by the parts every reader needs', () => {
    const graph = mappedGraphOf(sample().model);
    expect(isMappedGraph(graph)).toBe(true);
    expect(isMappedGraph({ ...graph, elements: undefined })).toBe(false);
    expect(isMappedGraph(null)).toBe(false);
    expect(isMappedGraph([])).toBe(false);
  });

  it('reads an older CLI (no route, or an answer that is not a mapped graph) as unavailable', async () => {
    const missing = vi.fn(async () => new Response('Not Found', { status: 404 }));
    const notGraph = vi.fn(async () => json({ hello: 'world' }));
    for (const fetcher of [missing, notGraph]) {
      const error = await fetchMappedGraph(REF, 'c4', fetcher as unknown as typeof fetch).catch((e) => e);
      expect(error).toBeInstanceOf(MappingRequestError);
      expect(isMappingUnavailable(error)).toBe(true);
    }
  });

  it('keeps the CLI\'s own reason for a failure: an unknown mapping is not an older CLI', async () => {
    const unknown = vi.fn(async () => json({ error: "No spec mapping 'nope'", mappings: ['c4'] }, 404));
    const error = await fetchMappedGraph(REF, 'nope', unknown as unknown as typeof fetch).catch((e) => e);
    expect(error).toBeInstanceOf(MappingRequestError);
    expect(error.status).toBe(404);
    expect(error.message).toBe("No spec mapping 'nope'");
    expect(isMappingUnavailable(error)).toBe(false);

    const broken = vi.fn(async () => json({}, 500));
    const failure = await postMappedGraph(REF, 'c4', sample().model, broken as unknown as typeof fetch).catch((e) => e);
    expect(failure.status).toBe(500);
    expect(isMappingUnavailable(failure)).toBe(false);
    expect(isMappingUnavailable(new Error('x'))).toBe(false);
  });
});
