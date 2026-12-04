/**
 * The dr CLI's `c4` mapping, replayed. The viewer holds no C4 rule: the mapped
 * graph of a model is the CLI's engine's answer, so the tests that draw C4
 * models read recorded answers.
 *
 * `mappedGraphOf(model)` returns the recorded answer for a model's content (its
 * nodes and links, with ids made positional so a test's generated ids don't
 * matter), in the model's own ids. `buildC4Model(model)` is that answer through
 * `c4FromMapped`. `mappingHandlers` serves the same answers on the mapping
 * routes, for tests that render components.
 *
 * Answers live in `tests/fixtures/c4-mapping.json`. A model with no recorded
 * answer fails the test and says how to record it:
 *
 *   DR_CLI=~/path/to/documentation_robotics/cli RECORD_C4_MAPPING=1 npx vitest run --no-file-parallelism
 *
 * (the CLI built with `npm run build` there). The recorder runs the CLI's own
 * engine, so a recording is what that CLI says, not what a test hoped.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { http, HttpResponse } from 'msw';
import type { ModelDerived } from '@/apps/embedded/data/useModel';
import { c4FromMapped, type C4Model } from '@/apps/embedded/data/c4/c4Model';
import { toMappingPayload, type MappedGraph, type MappingPayload } from '@/apps/embedded/data/mapping/mappedGraph';

const FIXTURE = path.join(__dirname, '../fixtures/c4-mapping.json');
const RECORDER = path.join(__dirname, 'recordMapping.mjs');

type Model = Pick<ModelDerived, 'nodes' | 'links'>;

/** `model` as the CLI is sent it, with each node and link id made positional (`~n0`, `~l0`), and the id of each. */
function canonical(model: Model) {
  const payload = toMappingPayload(model);
  const nodeIds = payload.nodes.map((n) => n.id);
  const linkIds = payload.links.map((l) => l.id);
  const token = new Map<string, string>(nodeIds.map((id, i) => [id, `~n${i}`]));
  const canon: MappingPayload = {
    nodes: payload.nodes.map((n, i) => ({ ...n, id: `~n${i}` })),
    links: payload.links.map((l, i) => ({ ...l, id: `~l${i}`, source: token.get(l.source) ?? l.source, target: token.get(l.target) ?? l.target })),
  };
  return { canon, nodeIds, linkIds };
}

const keyOf = (canon: MappingPayload) => createHash('sha1').update(JSON.stringify(canon)).digest('hex');

/** `value` with every `~nN` / `~lN` string (and object key) swapped for the id it stands for. */
function relabel<T>(value: T, ids: Map<string, string>): T {
  const swap = (s: string) => ids.get(s) ?? s;
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string') return swap(v);
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [swap(k), walk(x)]));
    return v;
  };
  return walk(value) as T;
}

const readRecorded = (): Record<string, MappedGraph> => (existsSync(FIXTURE) ? JSON.parse(readFileSync(FIXTURE, 'utf-8')) : {});
let recorded: Record<string, MappedGraph> | null = null;

function record(key: string, canon: MappingPayload): MappedGraph {
  const out = execFileSync('node', [RECORDER], { input: JSON.stringify(canon), env: process.env, maxBuffer: 64 * 1024 * 1024 }).toString();
  const graph = JSON.parse(out) as MappedGraph;
  const all = { ...readRecorded(), [key]: graph };
  const sorted = Object.fromEntries(Object.entries(all).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(FIXTURE, `${JSON.stringify(sorted)}\n`);
  recorded = sorted;
  return graph;
}

/** The CLI's `c4` mapping of `model`, in the model's own ids. */
export function mappedGraphOf(model: Model): MappedGraph {
  const { canon, nodeIds, linkIds } = canonical(model);
  const key = keyOf(canon);
  recorded ??= readRecorded();
  let graph = recorded[key];
  if (!graph) {
    if (!process.env.RECORD_C4_MAPPING) {
      throw new Error(
        `No recorded C4 mapping for this model (${canon.nodes.length} nodes, ${canon.links.length} links, key ${key.slice(0, 8)}). ` +
          'Record it: DR_CLI=<documentation_robotics>/cli RECORD_C4_MAPPING=1 npx vitest run --no-file-parallelism',
      );
    }
    graph = record(key, canon);
  }
  const ids = new Map<string, string>([...nodeIds.map((id, i) => [`~n${i}`, id] as const), ...linkIds.map((id, i) => [`~l${i}`, id] as const)]);
  return relabel(graph, ids);
}

/** The C4 model of `model`, as the app builds it: the CLI's mapping, adapted. */
export function buildC4Model(model: Model): C4Model {
  return c4FromMapped(mappedGraphOf(model), model);
}

/**
 * msw handlers for the mapping routes: GET reads `checkoutModel`, POST reads
 * the model it is sent (its nodes and links, as `GET /model` has them: ids are
 * the page's own, so the recorded answer is found by content).
 */
export function mappingHandlers(checkoutModel: Model | (() => Model)) {
  const route = '*/api/projects/:project/checkouts/:checkout/mappings/:id';
  return [
    http.get(route, () => HttpResponse.json(mappedGraphOf(typeof checkoutModel === 'function' ? checkoutModel() : checkoutModel))),
    http.post(route, async ({ request }) => {
      const body = (await request.json()) as MappingPayload;
      // The payload is a model: the nodes carry the page's ids, and `path` is the dotted id the model derives anyway.
      const nodes = body.nodes.map((n) => ({ id: n.id, type: n.type, layer_id: n.layer_id, name: n.name, description: n.description, attributes: n.attributes }));
      return HttpResponse.json(mappedGraphOf({ nodes: nodes as ModelDerived['nodes'], links: body.links as ModelDerived['links'] }));
    }),
  ];
}
