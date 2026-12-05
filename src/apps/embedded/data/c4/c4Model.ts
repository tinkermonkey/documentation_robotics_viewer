/**
 * c4Model — a DR model read as a C4 model: people, the software system,
 * external systems, containers and components, with the relationships between
 * them. Pure: a mapped graph in, `C4Model` out.
 *
 * The reading itself is the dr CLI's: the `c4` spec mapping (rules as data in
 * documentation_robotics' `spec/mappings/c4`, maintained through Context
 * Studio) applied by the CLI's engine. This module only adapts the mapped graph
 * to what the diagrams draw: the lookups the views need (`byId`, `childrenOf`,
 * `elementOf`, `anchorsOf`), and each source named by the model element behind
 * it. The viewer holds no C4 rule.
 *
 * Every element and relationship keeps the model elements and links it came
 * from (`sources`, `linkIds`), so a box opens what is behind it and nothing is
 * drawn that the model doesn't hold. Model elements that are not C4 elements
 * are folded onto the ones they test, realize or access (`anchorsOf`); what no
 * rule placed is counted in `unplaced`, never dropped silently.
 */

import type { ModelDerived, ModelNode } from '../useModel';
import { buildModelIndex, dottedId } from '../modelGraph';
import type { MappedGraph } from '../mapping/mappedGraph';

/** The kinds the `c4` mapping declares for its target. */
export type C4Kind = 'person' | 'system' | 'external-system' | 'container' | 'component';

export const C4_SYSTEM_ID = 'system';

/** A model element behind a C4 element. */
export interface C4Source {
  /** The element's UUID, as `/api/model` sends it. */
  id: string;
  /** Its dotted id, `layer.type.slug`. */
  ref: string;
  name: string;
  layerId: string;
  type: string;
}

export interface C4Element {
  /** The dotted id of its first source, or a `C4_*_ID` for a synthetic element. */
  id: string;
  kind: C4Kind;
  name: string;
  description?: string;
  /** Technology line: an attribute of the source, then the system software serving it. */
  technology?: string;
  shape?: 'datastore';
  parentId: string | null;
  sources: C4Source[];
  /** Model elements folded onto this one, counted by spec node type id. */
  folded: Record<string, number>;
  /** Not a model element: the system, or a stand-in container. */
  synthetic?: boolean;
}

export interface C4Relationship {
  /** `sourceId>targetId`. */
  id: string;
  sourceId: string;
  targetId: string;
  /** Arrow label → how many model links carry it. */
  labels: Record<string, number>;
  /** The model links behind the arrow. */
  linkIds: string[];
  /** Ids of the derived rules that produced it (empty for a direct link). */
  derivedBy: string[];
}

export interface C4Model {
  systemId: string;
  elements: C4Element[];
  byId: Map<string, C4Element>;
  /** Children per parent id, A–Z. */
  childrenOf: Map<string, string[]>;
  relationships: C4Relationship[];
  /** Model element UUID → the C4 element it is. */
  elementOf: Map<string, string>;
  /** Model element UUID → the C4 elements it is folded onto. */
  anchorsOf: Map<string, string[]>;
  /** Model elements no rule placed. */
  unplaced: { total: number; byType: Record<string, number> };
  /** Rules the spec doesn't support, and placements the model left open. */
  issues: string[];
}


export const sourceOf = (id: string, node: ModelNode | undefined): C4Source =>
  node
    ? { id: node.id, ref: dottedId(node), name: node.name, layerId: node.layer_id, type: node.type }
    : // A source the model has no element for (a model that moved under the read): kept, named by its id.
      { id, ref: id, name: id, layerId: '', type: '' };

const EMPTY_MODEL: Pick<ModelDerived, 'nodes' | 'links'> = { nodes: [], links: [] };

/**
 * The C4 model of a mapped graph. `model` is the one the graph was read from
 * (it names each source); with none, sources are named by their ids.
 */
export function c4FromMapped(graph: MappedGraph, model: Pick<ModelDerived, 'nodes' | 'links'> = EMPTY_MODEL): C4Model {
  const { byUuid } = buildModelIndex(model as ModelDerived);
  const elements: C4Element[] = graph.elements.map((e) => ({
    id: e.id,
    kind: e.kind as C4Kind,
    name: e.name,
    ...(e.description ? { description: e.description } : {}),
    ...(e.technology ? { technology: e.technology } : {}),
    ...(e.shape ? { shape: e.shape as 'datastore' } : {}),
    parentId: e.parentId,
    sources: e.sources.map((id) => sourceOf(id, byUuid.get(id))),
    folded: { ...e.folded },
    ...(e.synthetic ? { synthetic: true } : {}),
  }));
  const byId = new Map(elements.map((e) => [e.id, e]));
  const childrenOf = new Map<string, string[]>();
  for (const element of elements) {
    if (!element.parentId) continue;
    let list = childrenOf.get(element.parentId);
    if (!list) childrenOf.set(element.parentId, (list = []));
    list.push(element.id);
  }
  return {
    systemId: graph.rootId ?? C4_SYSTEM_ID,
    elements,
    byId,
    childrenOf,
    relationships: graph.relationships.map((r) => ({
      id: r.id,
      sourceId: r.sourceId,
      targetId: r.targetId,
      labels: { ...r.labels },
      linkIds: [...r.linkIds],
      derivedBy: [...r.derivedBy],
    })),
    elementOf: new Map(Object.entries(graph.elementOf)),
    anchorsOf: new Map(Object.entries(graph.anchorsOf).map(([id, to]) => [id, [...to]])),
    unplaced: { total: graph.unplaced.total, byType: { ...graph.unplaced.byType } },
    issues: [...graph.issues, ...(graph.sourceIssues ?? [])],
  };
}

/** What is drawn while the mapped graph is on its way: the system alone. */
export const EMPTY_C4_MODEL: C4Model = c4FromMapped({
  mapping: 'c4',
  rootId: C4_SYSTEM_ID,
  elements: [
    { id: C4_SYSTEM_ID, kind: 'system', name: 'Software system', parentId: null, sources: [], folded: {}, synthetic: true },
  ],
  relationships: [],
  elementOf: {},
  anchorsOf: {},
  unplaced: { total: 0, byType: {} },
  unresolvedLinks: [],
  fired: {},
  issues: [],
  specVersion: null,
  sourceIssues: [],
});

/** `id`, then each ancestor up to the system. */
export function c4Ancestors(model: C4Model, id: string): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  let current = model.byId.get(id);
  while (current && !seen.has(current.id)) {
    out.push(current.id);
    seen.add(current.id);
    current = current.parentId ? model.byId.get(current.parentId) : undefined;
  }
  return out;
}

/** True when the model yields nothing to draw beyond the synthetic system. */
export function isEmptyC4(model: C4Model): boolean {
  return model.elements.every((e) => e.synthetic);
}
