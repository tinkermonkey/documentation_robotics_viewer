/**
 * navMapCanvasGraph — `buildNavMapGraph`'s graph as what `GraphCanvas` draws (#732): the nodes and edges in the
 * canvas's own shapes, with the per-page expand/collapse applied and the "Not in tree" nodes set aside.
 *
 * - Orphans (a view with no route, a sub-view no page composes) have no edge to the tree, so they are not drawn on the
 *   canvas: `NavMapCanvas` lists them in its own "Not in tree" block.
 * - A collapsed page hides its sub-view instances (one page at a time; its child pages stay). A route to or from a
 *   hidden instance is drawn to the page that holds it, which then stands for its views (the design: "a collapsed page
 *   also shows its sub-views' routes"); a route that would join a page to itself is dropped.
 * - A route edge carries a label only when the model names what triggers it (the first flow step's name); the canvas
 *   draws it only in focus (`labelOnlyInFocus`).
 *
 * Pure and deterministic: the same graph and collapsed set give the same nodes and edges in the same order, so a
 * selection never re-runs the layout and a toggle re-runs it once.
 */

import type { NavMapGraph, NavMapNode } from './navMapGraph';
import type { NavMapCanvasEdge, NavMapCanvasNode } from './navMapLayout';

/** A route's dash pattern (the design: dashed). */
export const ROUTE_DASH: [number, number] = [7, 5];

export interface NavMapCanvasData {
  nodes: NavMapCanvasNode[];
  edges: NavMapCanvasEdge[];
  /** Every node the model has for this graph, drawn or not, by id (cards read their details here). */
  nodeById: Map<string, NavMapNode>;
  /** Ids of the pages (for the route reveal rule). */
  pageIds: Set<string>;
  /** Per page: how many sub-view instances it holds. */
  viewCount: Map<string, number>;
  /** The nodes shown in the "Not in tree" block. */
  orphans: NavMapNode[];
}

export function navMapCanvasGraph(
  graph: NavMapGraph,
  collapsed: ReadonlySet<string>,
  /** The label a route edge carries (what triggers it, when the model says), if any. */
  routeLabel?: (edgeId: string) => string | undefined,
): NavMapCanvasData {
  const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));
  const pageIds = new Set(graph.nodes.filter((n) => n.kind === 'page').map((n) => n.id));
  const viewCount = new Map<string, number>();
  for (const n of graph.nodes) if (n.pageId) viewCount.set(n.pageId, (viewCount.get(n.pageId) ?? 0) + 1);

  const hidden = (n: NavMapNode) => !!n.pageId && collapsed.has(n.pageId);
  const drawn = graph.nodes.filter((n) => !n.orphan && !hidden(n));
  const drawnIds = new Set(drawn.map((n) => n.id));
  const where = (id: string): string | undefined => {
    if (drawnIds.has(id)) return id;
    const n = nodeById.get(id);
    return n && hidden(n) ? n.pageId : undefined;
  };

  const nodes: NavMapCanvasNode[] = drawn.map((n) => ({ id: n.id, label: n.label, kind: n.kind }));

  const edges: NavMapCanvasEdge[] = [];
  for (const e of graph.edges) {
    const s = where(e.source);
    const t = where(e.target);
    if (!s || !t || s === t) continue;
    if (e.role === 'route') {
      const label = routeLabel?.(e.id);
      edges.push({ id: e.id, sourceId: s, targetId: t, role: 'route', strokeDash: ROUTE_DASH, ...(label ? { label } : {}) });
    } else if (drawnIds.has(e.source) && drawnIds.has(e.target)) {
      edges.push({ id: e.id, sourceId: e.source, targetId: e.target, role: e.role });
    }
  }

  return { nodes, edges, nodeById, pageIds, viewCount, orphans: graph.nodes.filter((n) => n.orphan) };
}
