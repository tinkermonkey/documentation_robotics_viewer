/**
 * navMapTrigger — what triggers a navigation edge on the Navigation map (#732): the modelled flow step.
 *
 * The map draws where a reader can go (tree edges, view fans, routes); the model's navigation layer says what makes
 * the move happen: a `navigation.flowstep` that `navigates-to` the route the edge arrives at, and the
 * `navigation.navigationtransition` the step `triggers`. This reads exactly that and nothing else. An edge no flow
 * step is modelled for has no trigger, and the map says so rather than inventing one.
 *
 * | Edge       | The route it arrives at                                                                  |
 * | tree/route | the target of each model link the edge was carried from (route `aggregates`/`navigates-to` route) |
 * | fan        | the route(s) bound to the sub-view (route `maps-to` sub-view)                              |
 *
 * A flow step also says which route it happens on (its `route` attribute, the route's slug). A step that happens on a
 * route the edge leaves from is the trigger (`fromHere`); when the model has such a step for the edge, only those are
 * returned, otherwise every step that navigates to the route (the model does not say from where).
 *
 * Pure: no store, no React. Deterministic: steps in sequence order, then by name.
 */

import { buildModelIndex, dottedId, resolveEndpoint, type ModelIndex } from '../modelGraph';
import type { ModelDerived, ModelNode } from '../useModel';
import type { NavMapEdge, NavMapNode } from './navMapGraph';

const FLOW_STEP = 'navigation.flowstep';
const TRANSITION = 'navigation.navigationtransition';
const ROUTE = 'navigation.route';
const SUBVIEW = 'ux.subview';

/** A flow step that triggers a navigation, and the transitions it triggers. */
export interface NavTrigger {
  step: ModelNode;
  transitions: ModelNode[];
  /** The step happens on a route the edge leaves from (else it only says it navigates to the edge's target route). */
  fromHere: boolean;
}

export interface TriggerIndex {
  index: ModelIndex;
  linkById: Map<string, ModelDerived['links'][number]>;
  /** Sub-view id → the routes bound to it. */
  routesOfSubView: Map<string, string[]>;
  /** Route id → the flow steps that navigate to it, in sequence order. */
  stepsOfRoute: Map<string, ModelNode[]>;
  /** Flow step id → the transitions it triggers. */
  transitionsOfStep: Map<string, ModelNode[]>;
  /** Route id → the names a flow step's `route` attribute may call it by (its slug, its lower-case name). */
  keysOfRoute: Map<string, string[]>;
}

function push<K, V>(map: Map<K, V[]>, key: K, value: V): void {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

const bySequence = (a: ModelNode, b: ModelNode): number => {
  const seq = (n: ModelNode) => {
    const v = Number(n.attributes?.sequence);
    return Number.isFinite(v) ? v : Infinity;
  };
  const sa = seq(a);
  const sb = seq(b);
  if (sa !== sb) return sa < sb ? -1 : 1;
  return a.name < b.name ? -1 : a.name > b.name ? 1 : a.id < b.id ? -1 : 1;
};

/** The model's flow steps, their routes and transitions, indexed once per model. */
export function buildTriggerIndex(model: Pick<ModelDerived, 'nodes' | 'links'>): TriggerIndex {
  const index = buildModelIndex(model as ModelDerived);
  const routesOfSubView = new Map<string, string[]>();
  const stepsOfRoute = new Map<string, ModelNode[]>();
  const transitionsOfStep = new Map<string, ModelNode[]>();
  for (const link of model.links) {
    const source = resolveEndpoint(index, link.source);
    const target = resolveEndpoint(index, link.target);
    if (!source || !target) continue;
    if (link.type === 'maps-to' && source.spec_node_id === ROUTE && target.spec_node_id === SUBVIEW) {
      push(routesOfSubView, target.id, source.id);
    } else if (link.type === 'navigates-to' && source.spec_node_id === FLOW_STEP && target.spec_node_id === ROUTE) {
      push(stepsOfRoute, target.id, source);
    } else if (link.type === 'triggers' && source.spec_node_id === FLOW_STEP && target.spec_node_id === TRANSITION) {
      push(transitionsOfStep, source.id, target);
    }
  }
  const keysOfRoute = new Map<string, string[]>();
  for (const node of model.nodes) {
    if (node.spec_node_id !== ROUTE) continue;
    keysOfRoute.set(node.id, [dottedId(node).split('.').pop() ?? '', node.name.toLowerCase()].filter(Boolean));
  }
  for (const steps of stepsOfRoute.values()) steps.sort(bySequence);
  for (const transitions of transitionsOfStep.values())
    transitions.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  return {
    index,
    linkById: new Map(model.links.map((l) => [l.id, l])),
    routesOfSubView,
    stepsOfRoute,
    transitionsOfStep,
    keysOfRoute,
  };
}

/** The routes an edge leaves from and arrives at, as model element ids (sorted, unique). */
function routesOfEdge(
  trigger: TriggerIndex,
  edge: Pick<NavMapEdge, 'role' | 'linkIds'>,
  source: Pick<NavMapNode, 'routeIds'>,
  target: Pick<NavMapNode, 'modelId'>,
): { from: string[]; to: string[] } {
  const from = new Set<string>();
  const to = new Set<string>();
  if (edge.role === 'fan') {
    for (const r of source.routeIds ?? []) from.add(r);
    for (const r of trigger.routesOfSubView.get(target.modelId) ?? []) to.add(r);
  } else {
    for (const id of edge.linkIds) {
      const link = trigger.linkById.get(id);
      if (!link) continue;
      const a = resolveEndpoint(trigger.index, link.source);
      const b = resolveEndpoint(trigger.index, link.target);
      if (a?.spec_node_id === ROUTE) from.add(a.id);
      if (b?.spec_node_id === ROUTE) to.add(b.id);
    }
  }
  return { from: [...from].sort(), to: [...to].sort() };
}

/**
 * The flow steps that trigger `edge`, in sequence order. Every step that navigates to a route the edge arrives at is
 * a candidate; when some of them happen on a route the edge leaves from, only those are the trigger. Empty when the
 * model has no flow step for it.
 */
export function triggersOfEdge(
  trigger: TriggerIndex,
  edge: Pick<NavMapEdge, 'role' | 'linkIds'>,
  source: Pick<NavMapNode, 'routeIds'>,
  target: Pick<NavMapNode, 'modelId'>,
): NavTrigger[] {
  const { from, to } = routesOfEdge(trigger, edge, source, target);
  const leaves = new Set(from.flatMap((r) => trigger.keysOfRoute.get(r) ?? []));
  const seen = new Set<string>();
  const out: NavTrigger[] = [];
  for (const route of to) {
    for (const step of trigger.stepsOfRoute.get(route) ?? []) {
      if (seen.has(step.id)) continue;
      seen.add(step.id);
      const on = step.attributes?.route;
      out.push({
        step,
        transitions: trigger.transitionsOfStep.get(step.id) ?? [],
        fromHere: typeof on === 'string' && leaves.has(on),
      });
    }
  }
  out.sort((a, b) => bySequence(a.step, b.step));
  return out.some((t) => t.fromHere) ? out.filter((t) => t.fromHere) : out;
}
