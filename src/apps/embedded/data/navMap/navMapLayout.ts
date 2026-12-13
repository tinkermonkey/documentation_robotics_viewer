/**
 * navMapLayout — the Navigation map's layout engine (#732): a subclass of Heimdall's `OrthogonalLayout`.
 *
 * Heimdall's orthogonal layout already defines what a navigation map is made of: a page is an anchor that takes a
 * grid cell and forms the layered tree, its non-page structural children fan to its right on the same row, structural
 * edges are the tree, and navigation routes are routed last, around everything else. Nothing is renamed or
 * generalised here. The subclass only says which of OUR nodes and edges are which (`buildNavMapGraph` classifies
 * them: a page is `kind: 'page'`, tree and fan edges are `structural`, route edges are `navigationRoute`) and sets
 * the numbers (a long view fan wraps after `NAV_MAP_VIEW_WRAP` cells). Design:
 * `design/ux-navigation-map/README.md`, "What the viewer owns".
 *
 * The same three classifiers are what `GraphCanvas` is told (`isStructuralEdge`, `labelOnlyInFocus`, the reveal rule),
 * so they live at module scope and are exported: the canvas and the engine must agree, and a new function identity
 * would lay the graph out again. Pure: no React, no store.
 *
 * Heimdall's grid sets the spacing. The design's fixed 40 px gap between a page and its views is the grid's
 * cell pitch here, and the cyan route style is the canvas's edge styling (`NavMapCanvas`), not an engine option.
 */

import {
  OrthogonalLayout,
  type GraphEdgeData,
  type GraphEngineEdge,
  type GraphEngineNode,
  type GraphNodeData,
  type OrthogonalLayoutOptions,
} from '@tinkermonkey/heimdall-ui';
import type { NavMapEdgeRole } from './navMapGraph';

/** A page's view fan wraps after this many cells onto extra lines of its row band (design: `viewWrap: 4`). */
export const NAV_MAP_VIEW_WRAP = 4;

/** What `NavMapCanvas` hands the canvas as a node: `kind` is `'page'` for a page, `'sub-view'` for a sub-view instance. */
export type NavMapCanvasNode = GraphNodeData;

/** What `NavMapCanvas` hands the canvas as an edge: Heimdall's edge plus the role `buildNavMapGraph` gave it. */
export type NavMapCanvasEdge = GraphEdgeData & { role: NavMapEdgeRole };

/** A page: a view bound to a route, the anchor of the layered tree. Everything else fans to its page's right. */
export const isNavMapPageNode = (node: Pick<GraphNodeData, 'kind'>): boolean => node.kind === 'page';

/** Containment: the page tree and a page's view fan. Shapes the layout; always drawn. */
export const isNavMapStructuralEdge = (edge: GraphEdgeData): boolean => {
  const role = (edge as Partial<NavMapCanvasEdge>).role;
  return role === 'tree' || role === 'fan';
};

/** A navigation route: routed after every other edge, drawn only on demand. */
export const isNavMapRouteEdge = (edge: GraphEdgeData): boolean => (edge as Partial<NavMapCanvasEdge>).role === 'route';

export class NavMapLayout extends OrthogonalLayout<GraphEngineNode, GraphEngineEdge> {
  protected defaultOptions(): OrthogonalLayoutOptions {
    return { viewWrap: NAV_MAP_VIEW_WRAP };
  }

  protected isPageNode(node: GraphEngineNode): boolean {
    return isNavMapPageNode(node);
  }

  protected isStructural(edge: GraphEngineEdge): boolean {
    return isNavMapStructuralEdge(edge);
  }

  protected isNavigationRoute(edge: GraphEngineEdge): boolean {
    return isNavMapRouteEdge(edge);
  }
}

/** The one engine instance: it is pure and holds no state, and a new instance would lay the graph out again. */
export const navMapLayout = new NavMapLayout();
