/**
 * navMapGraph — the DR model as the Navigation map's graph (#735, part of #732).
 *
 * A pure function from the model's UX and Navigation layers to what the map draws: pages, the page tree,
 * sub-view instances, navigation routes, the nodes that sit "Not in tree" and the counts the summary strip
 * states. Design: `design/ux-navigation-map/README.md`, "From the DR model to the map".
 *
 * | Map thing        | DR source                                                                          |
 * | page             | `ux.view` bound to a route (`navigation.route` `maps-to` `ux.view`)                |
 * | page tree        | route `aggregates` route, carried to the bound views (parent route's views → child's) |
 * | sub-view         | `ux.subview` composed by a page (`ux.view` `composes`): one node per parent page   |
 * | navigation route | route `navigates-to` route, carried to the bound views                             |
 *
 * Never inferred: a link counts only in the direction the spec gives it, between the types it names, and what
 * the model does not state is not drawn as if it did. A view with no route stays a node of its own ("Not in
 * tree"); a route with no bound view carries nothing; a page whose parent route has no bound view is a root.
 * A model with no bindings, no route hierarchy or no navigation links says so in `summary.degenerate`.
 *
 * Deterministic: the same model gives the same graph in the same order, whatever order its nodes and links
 * arrive in. Pure: no store, no React, no Heimdall. Nodes and edges are shaped for a NavMapLayout (a subclass of
 * Heimdall's OrthogonalLayout): a page is `kind: 'page'`, containment edges (tree and fan) are `structural`,
 * route edges are `navigationRoute`.
 */

import { buildModelIndex, resolveEndpoint } from '../modelGraph';
import type { ModelDerived, ModelNode } from '../useModel';

/** `page`: a view bound to a route. `sub-view`: a sub-view instance (or an orphan sub-view). `view`: a view with no route. */
export type NavMapNodeKind = 'page' | 'sub-view' | 'view';

/** What an edge is: `tree` (page → child page), `fan` (page → its sub-view instance), `route` (a navigation route). */
export type NavMapEdgeRole = 'tree' | 'fan' | 'route';

export interface NavMapNode {
  /**
   * A page or an unbound view: the model element's id. A sub-view instance: `<sub-view id>@<page id>`. An orphan
   * sub-view (no page composes it): the sub-view's id.
   */
  id: string;
  /** The layout's classification: pages are `kind: 'page'`. */
  kind: NavMapNodeKind;
  label: string;
  description?: string;
  /** The model element this node stands for (a sub-view instance shares it with its siblings). */
  modelId: string;
  /** A page: the ids of the routes bound to it (sorted). */
  routeIds?: string[];
  /** A sub-view instance: the page that composes it. */
  pageId?: string;
  /** A page with no parent page. */
  root?: boolean;
  /** Not in the tree: an unbound view, or a sub-view no page composes. Drawn in the "Not in tree" block. */
  orphan?: boolean;
  /** A sub-view instance whose sub-view is composed by more than one page. */
  shared?: boolean;
}

/** An edge in the shape the layout takes: `structural` is containment, `navigationRoute` is a route. */
export interface NavMapEdge {
  id: string;
  source: string;
  target: string;
  role: NavMapEdgeRole;
  /** Containment (tree and fan): shapes the layout. */
  structural?: true;
  /** A navigation route: routed after every other edge. */
  navigationRoute?: true;
  /** The model links this edge was carried from (route `aggregates` / `navigates-to` route, `composes`), sorted. */
  linkIds: string[];
}

/** Why a model reads as degenerate; the summary names each one that holds. */
export type NavMapDegenerate =
  /** No view is bound to a route: there are no pages. */
  | 'no-page-bindings'
  /** Pages, but no route `aggregates` route link joins two of them: a flat row of roots. */
  | 'no-route-hierarchy'
  /** No route `navigates-to` route link joins two pages or sub-views. */
  | 'no-navigation-links';

export interface NavMapSummary {
  /** Views bound to a route. */
  pages: number;
  /** Pages with no parent page. */
  roots: number;
  /** Sub-view elements in the model (each counted once, whatever its instances). */
  subViews: number;
  /** Sub-view nodes drawn under pages: one per (sub-view, parent page). */
  instances: number;
  /** Nodes in "Not in tree": `orphanViews + orphanSubViews`. */
  orphans: number;
  /** Views with no route. */
  orphanViews: number;
  /** Sub-views no page composes. */
  orphanSubViews: number;
  /** Sub-views composed by more than one page. */
  shared: number;
  /** Navigation routes drawn. */
  routes: number;
  degenerate: NavMapDegenerate[];
}

export interface NavMapGraph {
  /** Pages, then sub-view instances, then unbound views and orphan sub-views; each group in id order. */
  nodes: NavMapNode[];
  /** Tree, fan, then route edges; each group in id order. */
  edges: NavMapEdge[];
  summary: NavMapSummary;
}

const VIEW = 'ux.view';
const SUBVIEW = 'ux.subview';
const ROUTE = 'navigation.route';

const byString = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

export function instanceId(subViewId: string, pageId: string): string {
  return `${subViewId}@${pageId}`;
}

type Resolved = { source: ModelNode; target: ModelNode; id: string };

/** A model's links of one predicate between two spec node types, endpoints resolved, in the direction given. */
function linksOf(
  model: Pick<ModelDerived, 'nodes' | 'links'>,
  index: ReturnType<typeof buildModelIndex>,
  predicate: string,
  sourceType: string,
  targetType: string,
): Resolved[] {
  const out: Resolved[] = [];
  for (const link of model.links) {
    if (link.type !== predicate) continue;
    const source = resolveEndpoint(index, link.source);
    const target = resolveEndpoint(index, link.target);
    if (!source || !target) continue;
    if (source.spec_node_id !== sourceType || target.spec_node_id !== targetType) continue;
    out.push({ source, target, id: link.id });
  }
  return out;
}

/**
 * The pair, one node from each group, that sits nearest: same page first, then fewest tree steps, then first by
 * id. A group of one (a page) is its own answer; the instances of a shared sub-view are the choice this makes.
 */
function nearestPair(
  from: string[],
  to: string[],
  rank: (a: string, b: string) => number,
): [string, string] {
  let best: [string, string] = [from[0], to[0]];
  let bestRank = Infinity;
  for (const s of from) {
    for (const t of to) {
      const r = rank(s, t);
      if (r < bestRank) {
        best = [s, t];
        bestRank = r;
      }
    }
  }
  return best;
}

function addTo<K, V>(map: Map<K, V[]>, key: K, value: V): void {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

function uniqueSorted(values: Iterable<string>): string[] {
  return [...new Set(values)].sort(byString);
}

/** Steps between two pages along the page tree, ignoring direction; Infinity when no path joins them. */
function treeDistances(from: string, neighbours: Map<string, string[]>): Map<string, number> {
  const dist = new Map<string, number>([[from, 0]]);
  const queue = [from];
  for (let i = 0; i < queue.length; i++) {
    const at = queue[i];
    for (const next of neighbours.get(at) ?? []) {
      if (dist.has(next)) continue;
      dist.set(next, dist.get(at)! + 1);
      queue.push(next);
    }
  }
  return dist;
}

/**
 * The navigation map's graph for a model. The model is read, never changed.
 */
export function buildNavMapGraph(model: Pick<ModelDerived, 'nodes' | 'links'>): NavMapGraph {
  const index = buildModelIndex(model as ModelDerived);
  const views = model.nodes.filter((n) => n.spec_node_id === VIEW);
  const subViews = model.nodes.filter((n) => n.spec_node_id === SUBVIEW);

  // Pages: a view some route maps to. A route may map several views, a view may have several routes.
  const routesOfView = new Map<string, string[]>();
  const viewsOfRoute = new Map<string, string[]>();
  const routeTargets = new Map<string, string[]>(); // route → bound ux.subview ids (a route that opens a sub-view)
  for (const { source: route, target: view } of linksOf(model, index, 'maps-to', ROUTE, VIEW)) {
    addTo(routesOfView, view.id, route.id);
    addTo(viewsOfRoute, route.id, view.id);
  }
  for (const { source: route, target: sub } of linksOf(model, index, 'maps-to', ROUTE, SUBVIEW)) {
    addTo(routeTargets, route.id, sub.id);
  }
  const pageViews = views.filter((v) => routesOfView.has(v.id)).sort((a, b) => byString(a.id, b.id));
  const pageIds = new Set(pageViews.map((v) => v.id));

  // The page tree: parent route's views → child route's views. Self-links carry nothing.
  const treeLinks = new Map<string, Set<string>>(); // "parent>child" → link ids
  const parents = new Map<string, Set<string>>(); // page → parent pages
  const neighbours = new Map<string, string[]>();
  for (const { source: parentRoute, target: childRoute, id } of linksOf(model, index, 'aggregates', ROUTE, ROUTE)) {
    for (const parent of viewsOfRoute.get(parentRoute.id) ?? []) {
      for (const child of viewsOfRoute.get(childRoute.id) ?? []) {
        if (parent === child) continue;
        const key = `${parent}>${child}`;
        if (!treeLinks.has(key)) {
          treeLinks.set(key, new Set());
          addTo(neighbours, parent, child);
          addTo(neighbours, child, parent);
          if (!parents.has(child)) parents.set(child, new Set());
          parents.get(child)!.add(parent);
        }
        treeLinks.get(key)!.add(id);
      }
    }
  }
  for (const list of neighbours.values()) list.sort(byString);

  // Sub-view instances: one per (sub-view, page that composes it). A sub-view composed only by views with no
  // route, or by nothing, is an orphan.
  const pagesOfSubView = new Map<string, Set<string>>();
  const composeLinks = new Map<string, Set<string>>(); // instance id → link ids
  for (const { source: view, target: sub, id } of linksOf(model, index, 'composes', VIEW, SUBVIEW)) {
    if (!pageIds.has(view.id)) continue;
    if (!pagesOfSubView.has(sub.id)) pagesOfSubView.set(sub.id, new Set());
    pagesOfSubView.get(sub.id)!.add(view.id);
    const key = instanceId(sub.id, view.id);
    if (!composeLinks.has(key)) composeLinks.set(key, new Set());
    composeLinks.get(key)!.add(id);
  }

  const pageNodes: NavMapNode[] = pageViews.map((v) => {
    const node: NavMapNode = {
      id: v.id,
      kind: 'page',
      label: v.name,
      modelId: v.id,
      routeIds: uniqueSorted(routesOfView.get(v.id) ?? []),
    };
    if (v.description) node.description = v.description;
    if (!parents.has(v.id)) node.root = true;
    return node;
  });

  const instanceNodes: NavMapNode[] = [];
  const orphanSubViewNodes: NavMapNode[] = [];
  const instancesOfSubView = new Map<string, string[]>();
  for (const sub of [...subViews].sort((a, b) => byString(a.id, b.id))) {
    const owners = [...(pagesOfSubView.get(sub.id) ?? [])].sort(byString);
    const base = (): NavMapNode => ({ id: sub.id, kind: 'sub-view', label: sub.name, modelId: sub.id });
    if (owners.length === 0) {
      const node = { ...base(), orphan: true as const };
      if (sub.description) node.description = sub.description;
      orphanSubViewNodes.push(node);
      continue;
    }
    for (const page of owners) {
      const node: NavMapNode = { ...base(), id: instanceId(sub.id, page), pageId: page };
      if (sub.description) node.description = sub.description;
      if (owners.length > 1) node.shared = true;
      instanceNodes.push(node);
      addTo(instancesOfSubView, sub.id, node.id);
    }
  }
  instanceNodes.sort((a, b) => byString(a.pageId! + a.id, b.pageId! + b.id));

  const orphanViewNodes: NavMapNode[] = views
    .filter((v) => !pageIds.has(v.id))
    .sort((a, b) => byString(a.id, b.id))
    .map((v) => {
      const node: NavMapNode = { id: v.id, kind: 'view', label: v.name, modelId: v.id, orphan: true };
      if (v.description) node.description = v.description;
      return node;
    });

  // Navigation routes: route navigates-to route, carried to what each route is bound to. An endpoint that is
  // a sub-view attaches to its instance in the nearest page to the other end: same page, then fewest tree
  // steps, then first by id.
  const pageOfNode = new Map<string, string>();
  for (const p of pageNodes) pageOfNode.set(p.id, p.id);
  for (const i of instanceNodes) pageOfNode.set(i.id, i.pageId!);
  // What a route is bound to, as groups of nodes: a page is a group of one, a sub-view is the group of its instances.
  const groupsOf = (route: string): string[][] => [
    ...(viewsOfRoute.get(route) ?? []).map((v) => [v]),
    ...(routeTargets.get(route) ?? []).map((s) => [...(instancesOfSubView.get(s) ?? [s])].sort(byString)),
  ];
  const distanceCache = new Map<string, Map<string, number>>();
  const distance = (a: string, b: string): number => {
    if (a === b) return 0;
    let from = distanceCache.get(a);
    if (!from) distanceCache.set(a, (from = treeDistances(a, neighbours)));
    return from.get(b) ?? Infinity;
  };
  const rank = (a: string, b: string): number => {
    const pa = pageOfNode.get(a);
    const pb = pageOfNode.get(b);
    // Orphan sub-views belong to no page: never nearer than a page that is.
    if (pa === undefined || pb === undefined) return Infinity;
    return pa === pb ? -1 : distance(pa, pb);
  };
  const routeLinks = new Map<string, Set<string>>();
  for (const { source: from, target: to, id } of linksOf(model, index, 'navigates-to', ROUTE, ROUTE)) {
    for (const fromGroup of groupsOf(from.id)) {
      for (const toGroup of groupsOf(to.id)) {
        const [s, t] = nearestPair(fromGroup, toGroup, rank);
        if (s === t) continue;
        const key = `${s}>${t}`;
        if (!routeLinks.has(key)) routeLinks.set(key, new Set());
        routeLinks.get(key)!.add(id);
      }
    }
  }

  const edges: NavMapEdge[] = [];
  for (const [key, links] of [...treeLinks].sort((a, b) => byString(a[0], b[0]))) {
    const [source, target] = key.split('>');
    edges.push({ id: `tree:${key}`, source, target, role: 'tree', structural: true, linkIds: uniqueSorted(links) });
  }
  for (const i of instanceNodes) {
    edges.push({
      id: `fan:${i.pageId}>${i.id}`,
      source: i.pageId!,
      target: i.id,
      role: 'fan',
      structural: true,
      linkIds: uniqueSorted(composeLinks.get(i.id) ?? []),
    });
  }
  edges.sort((a, b) => byString(a.id, b.id));
  const routeEdges: NavMapEdge[] = [...routeLinks]
    .map(([key, links]): NavMapEdge => {
      const [source, target] = key.split('>');
      return { id: `route:${key}`, source, target, role: 'route', navigationRoute: true, linkIds: uniqueSorted(links) };
    })
    .sort((a, b) => byString(a.id, b.id));

  const treeCount = treeLinks.size;
  const degenerate: NavMapDegenerate[] = [];
  if (pageNodes.length === 0) degenerate.push('no-page-bindings');
  else if (treeCount === 0) degenerate.push('no-route-hierarchy');
  if (routeEdges.length === 0) degenerate.push('no-navigation-links');

  const summary: NavMapSummary = {
    pages: pageNodes.length,
    roots: pageNodes.filter((p) => p.root).length,
    subViews: subViews.length,
    instances: instanceNodes.length,
    orphans: orphanViewNodes.length + orphanSubViewNodes.length,
    orphanViews: orphanViewNodes.length,
    orphanSubViews: orphanSubViewNodes.length,
    shared: [...pagesOfSubView.values()].filter((pages) => pages.size > 1).length,
    routes: routeEdges.length,
    degenerate,
  };

  return {
    nodes: [...pageNodes, ...instanceNodes, ...orphanViewNodes, ...orphanSubViewNodes],
    edges: [...edges, ...routeEdges],
    summary,
  };
}
