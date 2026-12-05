/**
 * deploymentModel — a DR model read as a C4 Deployment model: environments,
 * the deployment and infrastructure nodes nested in them, and the container
 * instances running on those nodes, with the arrows between nodes and between
 * instances. Pure: a mapped graph in, `DeploymentModel` out.
 *
 * The reading is the dr CLI's: the `c4-deployment` spec mapping (rules as data
 * in documentation_robotics' `spec/mappings/c4-deployment`), applied by the
 * CLI's engine. This module only adapts the mapped graph to what the diagram
 * draws, as `c4Model.ts` does for `c4`; the viewer holds no deployment rule.
 *
 * What the answer carries, and what it does not:
 *  - `rootIds`: one synthetic `deployment-environment` per `environment` value
 *    (`rootId` is null), plus `environment:unassigned` for nodes with none.
 *  - nodes nest by `parentId` (an environment, a node, a device, system
 *    software); an instance's parent is its host and `instanceOf` its container.
 *  - a `container` is not drawn: it is what instances are of. One with no
 *    `instanceCount` runs nowhere (`notDeployed`).
 *  - `connects` arrows join nodes (no direction: the source is the lower id);
 *    `uses` arrows join instances.
 *  - a node's `nodeType` and replica count are not in the answer: they stay on
 *    the source element, reachable through `sources`.
 */

import type { ModelDerived } from '../useModel';
import type { MappedGraph } from '../mapping/mappedGraph';
import type { C4Source } from './c4Model';
import { sourceOf } from './c4Model';

export type DeploymentKind =
  | 'deployment-environment'
  | 'deployment-node'
  | 'infrastructure-node'
  | 'container'
  | 'container-instance';

export const UNASSIGNED_ENVIRONMENT_ID = 'environment:unassigned';

export interface DeploymentElement {
  /** The dotted id of its first source; `<container>@<host>` for an instance; `environment:<value>` for an environment. */
  id: string;
  kind: DeploymentKind;
  name: string;
  description?: string;
  /** A node's zone (region, VPC, data centre); software folded onto an instance. */
  technology?: string;
  parentId: string | null;
  sources: C4Source[];
  /** Model elements folded onto it, counted by spec node type id. */
  folded: Record<string, number>;
  /** An instance: the container it is an instance of. */
  instanceOf?: string;
  /** A container: how many instances it has (0 when none). */
  instanceCount: number;
  /** Not a model element: an environment. */
  synthetic?: boolean;
}

export interface DeploymentArrow {
  /** `sourceId>targetId`. */
  id: string;
  sourceId: string;
  targetId: string;
  /** Arrow labels, most common first. */
  labels: string[];
  /** The model links behind it. */
  linkIds: string[];
  /** `connects` joins nodes and has no direction; `uses` runs between instances. */
  relation: 'connects' | 'uses';
}

export interface DeploymentModel {
  /** The environments, in the order the answer gives them with Unassigned last. */
  environments: DeploymentElement[];
  elements: DeploymentElement[];
  byId: Map<string, DeploymentElement>;
  /** Children per parent id, A–Z. */
  childrenOf: Map<string, string[]>;
  arrows: DeploymentArrow[];
  /** Containers no node serves: deployed nowhere. A–Z. */
  notDeployed: DeploymentElement[];
  /** Model element UUID → the element it is. */
  elementOf: Map<string, string>;
  unplaced: { total: number; byType: Record<string, number> };
  /** The engine's and the CLI's own: what the model left open. */
  issues: string[];
}

const EMPTY_MODEL: Pick<ModelDerived, 'nodes' | 'links'> = { nodes: [], links: [] };

const byName = (a: { name: string; id: string }, b: { name: string; id: string }) =>
  a.name.localeCompare(b.name) || a.id.localeCompare(b.id);

/** Label text of an arrow: its labels by how many links carry each. */
function labelsOf(labels: Record<string, number>): string[] {
  return Object.entries(labels)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([label]) => label);
}

/**
 * The deployment model of a mapped graph. `model` is the one the graph was
 * read from (it names each source); with none, sources are named by their ids.
 */
export function deploymentFromMapped(graph: MappedGraph, model: Pick<ModelDerived, 'nodes' | 'links'> = EMPTY_MODEL): DeploymentModel {
  const nodeByUuid = new Map(model.nodes.map((n) => [n.id, n]));
  const elements: DeploymentElement[] = graph.elements.map((e) => ({
    id: e.id,
    kind: e.kind as DeploymentKind,
    name: e.name,
    ...(e.description ? { description: e.description } : {}),
    ...(e.technology ? { technology: e.technology } : {}),
    parentId: e.parentId,
    sources: e.sources.map((id) => sourceOf(id, nodeByUuid.get(id))),
    folded: { ...e.folded },
    ...(e.instanceOf ? { instanceOf: e.instanceOf } : {}),
    instanceCount: e.instanceCount ?? 0,
    ...(e.synthetic ? { synthetic: true as const } : {}),
  }));
  const byId = new Map(elements.map((e) => [e.id, e]));
  const childrenOf = new Map<string, string[]>();
  for (const element of [...elements].sort(byName)) {
    if (!element.parentId) continue;
    let list = childrenOf.get(element.parentId);
    if (!list) childrenOf.set(element.parentId, (list = []));
    list.push(element.id);
  }

  // The environments the answer names (older answers: the ones it holds), Unassigned last.
  const rootIds = graph.rootIds ?? elements.filter((e) => e.kind === 'deployment-environment').map((e) => e.id);
  const environments = rootIds
    .map((id) => byId.get(id))
    .filter((e): e is DeploymentElement => !!e && e.kind === 'deployment-environment')
    .sort((a, b) => Number(a.id === UNASSIGNED_ENVIRONMENT_ID) - Number(b.id === UNASSIGNED_ENVIRONMENT_ID) || byName(a, b));

  const arrows: DeploymentArrow[] = graph.relationships.map((r) => ({
    id: r.id,
    sourceId: r.sourceId,
    targetId: r.targetId,
    labels: labelsOf(r.labels),
    linkIds: [...r.linkIds],
    relation: r.relations.includes('connects') ? 'connects' : 'uses',
  }));

  return {
    environments,
    elements,
    byId,
    childrenOf,
    arrows,
    notDeployed: elements.filter((e) => e.kind === 'container' && e.instanceCount === 0).sort(byName),
    elementOf: new Map(Object.entries(graph.elementOf)),
    unplaced: { total: graph.unplaced.total, byType: { ...graph.unplaced.byType } },
    issues: [...graph.issues, ...(graph.sourceIssues ?? [])],
  };
}

/** What is drawn while the mapped graph is on its way: nothing. */
export const EMPTY_DEPLOYMENT_MODEL: DeploymentModel = deploymentFromMapped({
  mapping: 'c4-deployment',
  rootId: null,
  rootIds: [],
  elements: [],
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

/** True when the model has no environment to draw (no deployment node in it). */
export const isEmptyDeployment = (model: DeploymentModel): boolean => model.environments.length === 0;

/** `id`, then each ancestor up to its environment. */
export function deploymentAncestors(model: DeploymentModel, id: string): string[] {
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
