/**
 * coverage — what the spec allows between layers against what the model has (#647, #718).
 *
 * The spec's relationship schemas (`/api/spec`) are the baseline: each is one *link type* — a source node type, a
 * predicate and a destination node type — and sits in a layer pair (source layer → destination layer). The model's
 * links are matched to them by the same key the Model view's edge inspector uses (`layer.type` of each end, and the
 * link's predicate), so a link type is *used* when at least one model link has its shape. The baseline is the
 * viewer's own (a viewer-specific reading of the spec, not a Heimdall feature): nothing here asks the server for it.
 *
 * Per layer pair: how many link types the spec allows, how many of them the model uses, how many links the model
 * has there, and which of those links the spec has no link type for (`offSpec`). The totals count cross-layer pairs
 * only: the diagonal (links within a layer) is context, not coverage.
 *
 * The Coverage view's tabs share this: the Rules tab (#719) lists the same `types`, a link type's `linkIds` saying
 * whether the model has it.
 *
 * Pure: no React, no store.
 */

import type { ModelDerived } from './useModel';
import { resolveEndpoint, type ModelIndex } from './modelGraph';
import { allRelationshipSchemas, type SpecPayload } from './specGraph';
import { LAYER_ORDER } from '../ui/domain';

/** A layer pair's key in the URL and the maps: `<source layer>:<destination layer>` (a layer slug has no colon). */
export const pairKey = (source: string, target: string): string => `${source}:${target}`;

/** The two layers of a pair key, or null when it isn't one. */
export function parsePairKey(key: string | null | undefined): { source: string; target: string } | null {
  if (!key) return null;
  const at = key.indexOf(':');
  if (at <= 0 || at === key.length - 1 || key.indexOf(':', at + 1) >= 0) return null;
  return { source: key.slice(0, at), target: key.slice(at + 1) };
}

/** One link type the spec allows: a relationship schema, and the model links that have its shape. */
export interface LinkType {
  /** The schema's id (`<source node type>.<predicate>.<destination node type>`). */
  id: string;
  sourceLayer: string;
  targetLayer: string;
  /** `spec_node_id` of the source node type, e.g. `testing.testcase`. */
  sourceType: string;
  targetType: string;
  predicate: string;
  cardinality?: string;
  required?: boolean;
  /** The model's links of this type (link ids): none, and the model doesn't use it. */
  linkIds: string[];
}

/** A model link placed in its layer pair, with the link type that allows it (null: the spec has none like it). */
export interface PairLink {
  id: string;
  /** Source and target elements (node UUIDs). */
  sourceId: string;
  targetId: string;
  predicate: string;
  typeId: string | null;
}

export interface PairCoverage {
  key: string;
  sourceLayer: string;
  targetLayer: string;
  /** The link types the spec allows in this pair. */
  types: LinkType[];
  /** `types.length`. */
  allowed: number;
  /** How many of `types` the model has a link of. */
  used: number;
  /** The model's links in this pair (resolved ones only). */
  links: PairLink[];
  /** How many of `links` no link type of the spec allows. */
  offSpec: number;
}

/**
 * How a pair reads on the heat map:
 *  - `none`: the spec allows nothing here and the model has nothing;
 *  - `gap`: the spec allows link types here and the model uses none;
 *  - `partial` / `full`: some / all of the allowed link types are used;
 *  - `off-spec`: the model has links here that the spec has no link type for (and none allowed).
 */
export type PairState = 'none' | 'gap' | 'partial' | 'full' | 'off-spec';

export function pairState(pair: PairCoverage | undefined): PairState {
  if (!pair) return 'none';
  if (pair.allowed === 0) return pair.links.length > 0 ? 'off-spec' : 'none';
  if (pair.used === 0) return 'gap';
  return pair.used === pair.allowed ? 'full' : 'partial';
}

export interface CoverageTotals {
  /** Link types the spec allows between layers, and how many the model uses. */
  typesAllowed: number;
  typesUsed: number;
  /** Cross-layer pairs the spec allows a link type in, and how many have a link in the model. */
  pairsAllowed: number;
  pairsUsed: number;
  /** The model's cross-layer links (resolved ones), and how many no link type of the spec allows. */
  links: number;
  offSpec: number;
}

export interface Coverage {
  /** The layers, in spec order (rows are the source, columns the target). */
  layers: string[];
  /** Every pair with a link type or a link, by `pairKey`. */
  pairs: Map<string, PairCoverage>;
  totals: CoverageTotals;
  /** The model's links with an end the model doesn't have: counted nowhere. */
  unresolved: number;
}

/** What `/api/spec` gives, or null while it has nothing (no layer schema carried a relationship schema). */
export function hasBaseline(spec: SpecPayload | undefined): boolean {
  return allRelationshipSchemas(spec).length > 0;
}

/** The layers coverage draws: the spec's order, then any other layer the spec or the model names. */
function layersOf(extra: Iterable<string>): string[] {
  const layers: string[] = [...LAYER_ORDER];
  for (const slug of extra) if (!layers.includes(slug)) layers.push(slug);
  return layers;
}

/** The link-type key a model link is matched on: both ends' node types and the predicate. */
const shapeKey = (sourceType: string, targetType: string, predicate: string) => `${sourceType}|${targetType}|${predicate}`;

export function buildCoverage(spec: SpecPayload | undefined, model: ModelDerived, index: ModelIndex): Coverage {
  const pairs = new Map<string, PairCoverage>();
  const pairOf = (source: string, target: string): PairCoverage => {
    const key = pairKey(source, target);
    let pair = pairs.get(key);
    if (!pair) {
      pair = { key, sourceLayer: source, targetLayer: target, types: [], allowed: 0, used: 0, links: [], offSpec: 0 };
      pairs.set(key, pair);
    }
    return pair;
  };

  // The baseline: one link type per relationship schema.
  const byShape = new Map<string, LinkType[]>();
  const extraLayers = new Set<string>();
  for (const rel of allRelationshipSchemas(spec)) {
    const type: LinkType = {
      id: rel.id,
      sourceLayer: rel.source_layer,
      targetLayer: rel.destination_layer,
      sourceType: rel.source_spec_node_id,
      targetType: rel.destination_spec_node_id,
      predicate: rel.predicate,
      cardinality: rel.cardinality,
      required: rel.required,
      linkIds: [],
    };
    extraLayers.add(type.sourceLayer);
    extraLayers.add(type.targetLayer);
    pairOf(type.sourceLayer, type.targetLayer).types.push(type);
    const key = shapeKey(type.sourceType, type.targetType, type.predicate);
    const same = byShape.get(key);
    if (same) same.push(type);
    else byShape.set(key, [type]);
  }

  // The model's links, each in its pair and, where the spec has one like it, on its link type.
  let unresolved = 0;
  for (const [i, link] of model.links.entries()) {
    const source = resolveEndpoint(index, link.source);
    const target = resolveEndpoint(index, link.target);
    if (!source || !target) {
      unresolved += 1;
      continue;
    }
    extraLayers.add(source.layer_id);
    extraLayers.add(target.layer_id);
    const id = link.id ?? `link-${i}`;
    const types = byShape.get(shapeKey(`${source.layer_id}.${source.type}`, `${target.layer_id}.${target.type}`, link.type));
    for (const t of types ?? []) t.linkIds.push(id);
    pairOf(source.layer_id, target.layer_id).links.push({
      id,
      sourceId: source.id,
      targetId: target.id,
      predicate: link.type,
      typeId: types?.[0]?.id ?? null,
    });
  }

  const totals: CoverageTotals = { typesAllowed: 0, typesUsed: 0, pairsAllowed: 0, pairsUsed: 0, links: 0, offSpec: 0 };
  for (const pair of pairs.values()) {
    pair.allowed = pair.types.length;
    pair.used = pair.types.filter((t) => t.linkIds.length > 0).length;
    pair.offSpec = pair.links.filter((l) => l.typeId === null).length;
    if (pair.sourceLayer === pair.targetLayer) continue;
    totals.typesAllowed += pair.allowed;
    totals.typesUsed += pair.used;
    totals.links += pair.links.length;
    totals.offSpec += pair.offSpec;
    if (pair.allowed > 0) {
      totals.pairsAllowed += 1;
      if (pair.links.length > 0) totals.pairsUsed += 1;
    }
  }

  return { layers: layersOf(extraLayers), pairs, totals, unresolved };
}

/** The pair with this key, or an empty one (nothing allowed, nothing modelled) for a pair the maps don't hold. */
export function pairOf(coverage: Coverage, key: string): PairCoverage | undefined {
  return coverage.pairs.get(key);
}

/** A heat-map cell's fill, 0..1: the share of the allowed link types the model uses. */
export const usedShare = (pair: PairCoverage): number => (pair.allowed === 0 ? 0 : pair.used / pair.allowed);
