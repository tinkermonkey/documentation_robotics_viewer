// @vitest-environment happy-dom
/**
 * trace.spec.ts — an element's trace across layers (#648): the same reach the
 * inspector's "Followed across layers" lists, as a lanes subgraph, with the
 * Testing lane folded into one node once it holds more than 12 elements.
 */
import { describe, it, expect } from 'vitest';
import { buildModelLayeredIndex, elementReach } from '@/apps/embedded/data/reach';
import { buildModelIndex } from '@/apps/embedded/data/modelGraph';
import {
  FOLD_PREFIX,
  TRACE_FOLD_THRESHOLD,
  foldLayerOf,
  foldNodeId,
  traceOf,
  traceSummary,
} from '@/apps/embedded/data/trace';
import type { ModelDerived, ModelLink, ModelNode } from '@/apps/embedded/data/useModel';
import modelFixture from '../fixtures/model.json';

interface RawModel {
  nodes: ModelNode[];
  links: ModelLink[];
}
function derive(raw: RawModel): ModelDerived {
  return { nodes: raw.nodes, links: raw.links, countsByLayer: {}, nodesByLayer: {}, relCount: raw.links.length };
}
const raw = modelFixture as unknown as RawModel;
const model = derive(raw);
const layered = buildModelLayeredIndex(model, buildModelIndex(model));
const BEARER = raw.nodes.find((n) => n.name === 'Bearer Token Policy')!;

/** One application element tested by `tests` testing elements, and served by one API. */
function testedModel(tests: number): { model: ModelDerived; subject: ModelNode } {
  const node = (id: string, layer_id: string, type: string): ModelNode =>
    ({ id, spec_node_id: `${layer_id}.${type}`, type, layer_id, name: id, attributes: {} }) as unknown as ModelNode;
  const subject = node('subject', 'application', 'applicationservice');
  const nodes = [subject, node('endpoint', 'api', 'operation')];
  const links: ModelLink[] = [{ id: 'l-api', source: 'endpoint', target: 'subject', type: 'references', layer_id: 'api' } as ModelLink];
  for (let i = 0; i < tests; i++) {
    nodes.push(node(`test-${i}`, 'testing', 'testcase'));
    links.push({ id: `l-t${i}`, source: `test-${i}`, target: 'subject', type: 'tests', layer_id: 'testing' } as ModelLink);
  }
  return { model: derive({ nodes, links }), subject };
}
const layeredOf = (m: ModelDerived) => buildModelLayeredIndex(m, buildModelIndex(m));

describe('traceOf', () => {
  it('is null for an element the model does not have', () => {
    expect(traceOf(layered, 'no-such-id', 1)).toBeNull();
  });

  it('draws the origin and exactly what the inspector reach counts, at every follow depth', () => {
    for (const follow of [0, 1, 2] as const) {
      const trace = traceOf(layered, BEARER.id, follow)!;
      const reach = elementReach(layered, BEARER.id, follow);
      expect(trace.originId).toBe(BEARER.id);
      expect(trace.nodeCount).toBe(reach.nodeCount);
      expect(trace.layerCount).toBe(reach.layerCount);
      expect(trace.nodes.some((n) => n.id === BEARER.id)).toBe(true);
      expect(trace.hopOf.get(BEARER.id)).toBe(0);
      // Lane counts are the inspector's reach strip.
      expect(trace.lanes.map((l) => [l.layerId, l.count])).toEqual(
        reach.byLayer.filter((l) => l.layerId !== BEARER.layer_id || l.count > 0).map((l) => [l.layerId, l.count]),
      );
    }
  });

  it('follow 0 reaches direct neighbours only; deeper follows reach more', () => {
    const direct = traceOf(layered, BEARER.id, 0)!;
    const one = traceOf(layered, BEARER.id, 1)!;
    const two = traceOf(layered, BEARER.id, 2)!;
    expect([...direct.hopOf.values()].every((h) => h <= 1)).toBe(true);
    expect(one.nodeCount).toBeGreaterThan(direct.nodeCount);
    expect(two.nodeCount).toBeGreaterThanOrEqual(one.nodeCount);
  });

  it('every edge joins two drawn nodes, and carries a link category for the lanes', () => {
    const trace = traceOf(layered, BEARER.id, 2)!;
    const ids = new Set(trace.nodes.map((n) => n.id));
    expect(trace.edges.length).toBeGreaterThan(0);
    for (const e of trace.edges) {
      expect(ids.has(e.sourceId), e.id).toBe(true);
      expect(ids.has(e.targetId), e.id).toBe(true);
      expect(['structural', 'relational']).toContain(e.attributes?.category);
    }
  });

  it('the lanes are in layer order', () => {
    const trace = traceOf(layered, BEARER.id, 2)!;
    const order = layered.layers.map((l) => l.id);
    const idx = trace.lanes.map((l) => order.indexOf(l.layerId));
    expect(idx).toEqual([...idx].sort((a, b) => a - b));
  });
});

describe('the Testing lane fold', () => {
  it('folds a lane over the threshold into one node standing for its members', () => {
    const { model: m, subject } = testedModel(TRACE_FOLD_THRESHOLD + 1);
    const trace = traceOf(layeredOf(m), subject.id, 1)!;
    const testing = trace.lanes.find((l) => l.layerId === 'testing')!;
    expect(testing).toMatchObject({ count: TRACE_FOLD_THRESHOLD + 1, foldable: true, folded: true });
    const fold = trace.nodes.filter((n) => n.id.startsWith(FOLD_PREFIX));
    expect(fold).toHaveLength(1);
    expect(fold[0].id).toBe(foldNodeId('testing'));
    expect(fold[0].label).toBe(`${TRACE_FOLD_THRESHOLD + 1} tests`);
    expect(trace.folds.get(foldNodeId('testing'))).toHaveLength(TRACE_FOLD_THRESHOLD + 1);
    expect(trace.nodes.some((n) => n.id.startsWith('test-'))).toBe(false);
    // One merged link to the origin, not one per test; the elements are still counted.
    expect(trace.edges.filter((e) => e.sourceId === foldNodeId('testing'))).toHaveLength(1);
    expect(trace.nodeCount).toBe(TRACE_FOLD_THRESHOLD + 2);
    expect(trace.hopOf.get(foldNodeId('testing'))).toBe(1);
  });

  it('leaves a lane at the threshold alone', () => {
    const { model: m, subject } = testedModel(TRACE_FOLD_THRESHOLD);
    const trace = traceOf(layeredOf(m), subject.id, 1)!;
    expect(trace.lanes.find((l) => l.layerId === 'testing')).toMatchObject({ foldable: false, folded: false });
    expect(trace.nodes.filter((n) => n.id.startsWith('test-'))).toHaveLength(TRACE_FOLD_THRESHOLD);
    expect(trace.folds.size).toBe(0);
  });

  it('draws every element when the lane is opened, or fold is off', () => {
    const { model: m, subject } = testedModel(20);
    const l = layeredOf(m);
    for (const options of [{ expanded: new Set(['testing']) }, { fold: false }]) {
      const trace = traceOf(l, subject.id, 1, options)!;
      expect(trace.lanes.find((x) => x.layerId === 'testing')).toMatchObject({ foldable: true, folded: false });
      expect(trace.nodes.filter((n) => n.id.startsWith('test-'))).toHaveLength(20);
      expect(trace.folds.size).toBe(0);
    }
  });

  it('never folds other lanes, however long', () => {
    const { model: m, subject } = testedModel(0);
    const nodes = [...m.nodes];
    const links = [...m.links];
    for (let i = 0; i < 20; i++) {
      nodes.push({ ...nodes[1], id: `api-${i}`, name: `api-${i}` });
      links.push({ id: `l-a${i}`, source: `api-${i}`, target: subject.id, type: 'references', layer_id: 'api' } as ModelLink);
    }
    const trace = traceOf(layeredOf(derive({ nodes, links })), subject.id, 1)!;
    expect(trace.lanes.find((x) => x.layerId === 'api')).toMatchObject({ count: 21, foldable: false, folded: false });
    expect(trace.folds.size).toBe(0);
  });
});

describe('fold ids and the summary', () => {
  it('foldLayerOf reads a fold node id back, and nothing else', () => {
    expect(foldLayerOf(foldNodeId('testing'))).toBe('testing');
    expect(foldLayerOf('462e2931-4c7c-4051-a9ac-8817c270d650')).toBeNull();
  });

  it('traceSummary counts elements and layers, singular when one', () => {
    const { model: m, subject } = testedModel(1);
    const trace = traceOf(layeredOf(m), subject.id, 0)!;
    expect(traceSummary(trace)).toBe('2 elements in 3 layers');
    const lone = traceOf(layeredOf(testedModel(0).model), subject.id, 0)!;
    expect(traceSummary(lone)).toBe('1 element in 2 layers');
  });
});
