/**
 * trace — one element's trace across layers, drawn as layer lanes (#648).
 *
 * The same reach the Model inspector's "Followed across layers" lists
 * (`data/reach.ts`: Heimdall's `computeReach` over the whole-model layered
 * index), as a subgraph: the traced element, what it reaches at the Follow
 * depth and the links the reach travels, ready for `GraphCanvas
 * layout="layer-lanes"` (`ui/TraceView.tsx`).
 *
 * A lane that holds more than `TRACE_FOLD_THRESHOLD` elements can fold into one
 * node (Testing: a heavily tested element reaches dozens of tests that would
 * bury the lanes above it). The fold is a view of the same trace, so the
 * counts stay true to the elements, not the nodes drawn. Pure: no store, no UI.
 */

import {
  computeReach,
  type GraphEdgeData,
  type GraphNodeData,
  type LayeredIndex,
} from '@tinkermonkey/heimdall-ui';
import { isStructuralPredicate } from './predicates';
import type { FollowDepth } from './followDepth';

/** Lanes that fold when they hold more than `TRACE_FOLD_THRESHOLD` elements. */
export const TRACE_FOLD_LAYERS: readonly string[] = ['testing'];
/** A foldable lane with more elements than this is drawn as one node. */
export const TRACE_FOLD_THRESHOLD = 12;
/** Prefix of a folded lane's node id; the rest is the layer (`fold:testing`). */
export const FOLD_PREFIX = 'fold:';

export interface TraceLane {
  layerId: string;
  /** Elements the trace reaches in this lane (the traced element excluded). */
  count: number;
  /** The lane is over the threshold and one of `TRACE_FOLD_LAYERS`. */
  foldable: boolean;
  /** The lane is drawn as one node. */
  folded: boolean;
}

export interface Trace {
  /** The traced element's id. */
  originId: string;
  /** What the lanes draw: the origin, what it reaches, any fold node in place of its members. */
  nodes: GraphNodeData[];
  /** The links the reach travels, one per predicate (`attributes.category`), merged onto fold nodes. */
  edges: GraphEdgeData[];
  /** Element id → hop (0 for the origin), for every element reached, folded or not. */
  hopOf: Map<string, number>;
  /** Fold node id → the element ids it stands for. */
  folds: Map<string, string[]>;
  /** Elements reached, the origin excluded. */
  nodeCount: number;
  /** Distinct layers drawn, the origin's own included. */
  layerCount: number;
  /** Per lane that holds elements, in layer order. */
  lanes: TraceLane[];
}

export function foldNodeId(layerId: string): string {
  return `${FOLD_PREFIX}${layerId}`;
}

/** A fold node id's layer, or null for any other id. */
export function foldLayerOf(id: string): string | null {
  return id.startsWith(FOLD_PREFIX) ? id.slice(FOLD_PREFIX.length) : null;
}

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

/** The word a folded lane's node uses for its members. */
function memberWord(layerId: string): string {
  return layerId === 'testing' ? 'test' : 'element';
}

export interface TraceOptions {
  /** Fold foldable lanes into one node each (default true). */
  fold?: boolean;
  /** Layers whose fold is opened (`uiStore.openGroups`): drawn in full. */
  expanded?: ReadonlySet<string>;
}

/**
 * The trace of `elementId` at `follow` depth over the whole-model layered
 * index; null when the element isn't in the model.
 */
export function traceOf(
  layered: LayeredIndex,
  elementId: string,
  follow: FollowDepth,
  options: TraceOptions = {},
): Trace | null {
  const origin = layered.nodeById.get(elementId);
  if (!origin) return null;
  const { fold = true, expanded = new Set<string>() } = options;
  const reach = computeReach(layered, elementId, { follow });

  const hopOf = new Map<string, number>();
  const members: GraphNodeData[] = [];
  const perLayer = new Map<string, GraphNodeData[]>();
  for (const [id, hop] of reach.hopOf) {
    const node = layered.nodeById.get(id);
    if (!node) continue;
    hopOf.set(node.nodeId, Math.min(hop, hopOf.get(node.nodeId) ?? Infinity));
    members.push(node.source);
    if (node.nodeId === elementId) continue;
    const list = perLayer.get(node.layerId) ?? perLayer.set(node.layerId, []).get(node.layerId)!;
    list.push(node.source);
  }

  const edges: GraphEdgeData[] = [];
  const edgeKeys = new Set<string>();
  for (const linkId of reach.linkHop.keys()) {
    const link = layered.linkById.get(linkId);
    const source = link && layered.nodeById.get(link.sourceId);
    const target = link && layered.nodeById.get(link.targetId);
    if (!link || !source || !target) continue;
    for (const predicate of link.predicates) {
      const key = `${source.nodeId}|${predicate}|${target.nodeId}`;
      if (edgeKeys.has(key)) continue;
      edgeKeys.add(key);
      edges.push({
        id: `${link.id}|${predicate}`,
        sourceId: source.nodeId,
        targetId: target.nodeId,
        label: predicate,
        attributes: { category: isStructuralPredicate(predicate) ? 'structural' : 'relational' },
      });
    }
  }

  const lanes: TraceLane[] = [];
  const folds = new Map<string, string[]>();
  const folded = new Map<string, string>(); // member id → fold node id
  const foldNodes: GraphNodeData[] = [];
  for (const layer of layered.layers) {
    const list = perLayer.get(layer.id);
    if (!list) continue;
    const foldable = TRACE_FOLD_LAYERS.includes(layer.id) && list.length > TRACE_FOLD_THRESHOLD;
    const isFolded = foldable && fold && !expanded.has(layer.id);
    lanes.push({ layerId: layer.id, count: list.length, foldable, folded: isFolded });
    if (!isFolded) continue;
    const id = foldNodeId(layer.id);
    folds.set(id, list.map((n) => n.id));
    for (const n of list) folded.set(n.id, id);
    foldNodes.push({
      id,
      label: plural(list.length, memberWord(layer.id)),
      kind: memberWord(layer.id),
      domainColor: layer.id,
    });
  }
  // Counted before the fold nodes join `hopOf`: they stand for elements already in it.
  const nodeCount = hopOf.size - 1;
  hopOfFolds(hopOf, folds);

  const at = (id: string) => folded.get(id) ?? id;
  const drawnEdges: GraphEdgeData[] = [];
  const drawnKeys = new Set<string>();
  for (const e of edges) {
    const sourceId = at(e.sourceId);
    const targetId = at(e.targetId);
    if (sourceId === targetId) continue;
    const key = `${sourceId}|${e.label}|${targetId}`;
    if (drawnKeys.has(key)) continue;
    drawnKeys.add(key);
    drawnEdges.push(sourceId === e.sourceId && targetId === e.targetId ? e : { ...e, id: `${e.id}@${key}`, sourceId, targetId });
  }

  return {
    originId: elementId,
    nodes: [...members.filter((n) => !folded.has(n.id)), ...foldNodes],
    edges: drawnEdges,
    hopOf,
    folds,
    nodeCount,
    layerCount: new Set([origin.layerId, ...perLayer.keys()]).size,
    lanes,
  };
}

/** A fold node sits at its nearest member's hop. */
function hopOfFolds(hopOf: Map<string, number>, folds: ReadonlyMap<string, string[]>): void {
  for (const [id, ids] of folds) hopOf.set(id, Math.min(...ids.map((m) => hopOf.get(m) ?? Infinity)));
}

/** "8 elements in 6 layers" — the Trace header's summary line. */
export function traceSummary(trace: Trace): string {
  return `${plural(trace.nodeCount, 'element')} in ${plural(trace.layerCount, 'layer')}`;
}
