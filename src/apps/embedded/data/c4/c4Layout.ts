/**
 * c4Layout — where the boxes and arrows of one C4 view go.
 *
 * The diagram is a Heimdall `GraphCanvas layout="compound"`: the boxes in scope
 * are children of one group (the scope's boundary), the outside elements sit
 * beside it, and arrows are orthogonal routes that cross the boundary where
 * they must. `c4Graph` is that graph (the canvas's nodes and edges), and
 * `layoutC4View` runs the very engine the canvas runs, Heimdall's exported
 * `compoundLayout`, over it with the same card size, so the geometry (boxes,
 * boundary, routes) is known without the canvas being on screen. The export and
 * the keyboard's "nearest card" read it; the canvas draws the diagram.
 *
 * The two agree because every card is drawn at exactly `C4_CARD` and the
 * options are the canvas's own (`direction: 'down'`, the engine's defaults), and
 * the boundary's minimum width is the canvas's own estimate of its title strip.
 * An e2e spec holds them to it.
 */

import {
  compoundLayout,
  edgeLabelSize,
  findClearLabelPosition,
  type GraphEdgeData,
  type GraphNodeData,
} from '@tinkermonkey/heimdall-ui';
import type { C4Kind } from './c4Model';
import type { C4View } from './c4Views';

export interface C4Point {
  x: number;
  y: number;
}

/** A rectangle by its top-left corner. */
export interface C4Box extends C4Point {
  width: number;
  height: number;
}

export interface C4EdgeRoute {
  /** The view relationship's id. */
  id: string;
  /** Polyline from the source box's edge to the target's. */
  points: C4Point[];
  /** Where the label goes (top-left and size), when the arrow has one. */
  label?: C4Box;
}

export interface C4Layout {
  width: number;
  height: number;
  /** View element id → its box. */
  boxes: Map<string, C4Box>;
  /** The scope's boundary rectangle; null on a Context diagram. */
  boundary: C4Box | null;
  edges: C4EdgeRoute[];
}

/** The size every card is laid out at. `C4Diagram` draws them at exactly this size. */
export const C4_CARD = { width: 232, height: 124 } as const;

/** The id of the boundary group in the canvas's graph (the scope is not a view element). */
export const C4_BOUNDARY_ID = '__c4_boundary__';

/** An arrow label wraps to this outer width (`GraphCanvas` `edgeLabelMaxWidth`). */
export const C4_EDGE_LABEL_MAX_WIDTH = 168;

/** Room kept around the laid-out diagram. */
const LAYOUT_PAD = 24;

/** The kind written beside the scope's name in the boundary's title. */
export const C4_KIND_LABELS: Record<C4Kind, string> = {
  person: 'Person',
  system: 'Software System',
  'external-system': 'External System',
  container: 'Container',
  component: 'Component',
};

/** The boundary's title: `Web App [Container]`. */
export function c4BoundaryTitle(scope: NonNullable<C4View['scope']>): string {
  return `${scope.name} [${C4_KIND_LABELS[scope.kind]}]`;
}

/** The text an arrow is labelled with: its labels, and a count past one link. */
export function c4EdgeLabel(labels: readonly string[], count: number): string {
  const text = labels.slice(0, 2).join(', ') + (labels.length > 2 ? ', …' : '');
  return count > 1 ? `${text} · ${count}` : text;
}

/**
 * A marked arrow's label as drawn: its glyph, its labels, then its change
 * count ("+ uses · 4 changes"). Whole: the label wraps to
 * `C4_EDGE_LABEL_MAX_WIDTH`, so nothing is cut.
 */
export function c4MarkedEdgeLabel(base: string, glyph = '', count = ''): string {
  const text = glyph ? `${glyph} ${base}` : base;
  return count ? `${text} · ${count}` : text;
}

/** The estimate `GraphCanvas` makes of an open group's title strip (it never clips: a group grows past it). */
const boundaryMinWidth = (title: string): number => Math.ceil(title.length * 8.5) + 24;

/** The graph `GraphCanvas layout="compound"` draws for `view`: the boundary group, and a node per element. */
export function c4Graph(view: C4View): { nodes: GraphNodeData[]; edges: GraphEdgeData[] } {
  const bounded = view.scope !== null && view.elements.some((e) => e.inScope);
  const nodes: GraphNodeData[] = [];
  if (bounded && view.scope) nodes.push({ id: C4_BOUNDARY_ID, label: c4BoundaryTitle(view.scope) });
  for (const item of view.elements) {
    nodes.push({
      id: item.id,
      label: item.element.name,
      kind: item.element.kind,
      parentId: bounded && item.inScope ? C4_BOUNDARY_ID : undefined,
    });
  }
  const edges: GraphEdgeData[] = view.relationships.map((rel) => ({
    id: rel.id,
    sourceId: rel.sourceId,
    targetId: rel.targetId,
    label: c4EdgeLabel(rel.labels, rel.count) || undefined,
  }));
  return { nodes, edges };
}

/** `view` laid out by the engine `GraphCanvas layout="compound"` runs. Pure and synchronous. */
export function layoutC4View(view: C4View): C4Layout {
  if (view.elements.length === 0) {
    return { width: 0, height: 0, boxes: new Map(), boundary: null, edges: [] };
  }
  const { nodes, edges } = c4Graph(view);
  const out = compoundLayout(
    nodes.map((n) => ({
      id: n.id,
      parentId: n.parentId,
      width: n.id === C4_BOUNDARY_ID ? boundaryMinWidth(n.label) : C4_CARD.width,
      height: n.id === C4_BOUNDARY_ID ? 0 : C4_CARD.height,
    })),
    edges.map((e) => ({ source: e.sourceId, target: e.targetId })),
    { direction: 'down' },
  );

  // Heimdall's rectangles are centred; the layout's are top-left, shifted to leave LAYOUT_PAD around.
  const rects = [...out.positions.values()].map((p) => ({ x: p.x - C4_CARD.width / 2, y: p.y - C4_CARD.height / 2, width: C4_CARD.width, height: C4_CARD.height }));
  const groups = [...out.groups.values()].map((g) => ({ id: g.id, x: g.x - g.width / 2, y: g.y - g.height / 2, width: g.width, height: g.height }));
  const points = out.routes.flat();
  const xs = [...rects.map((r) => r.x), ...groups.map((g) => g.x), ...points.map((p) => p.x)];
  const ys = [...rects.map((r) => r.y), ...groups.map((g) => g.y), ...points.map((p) => p.y)];
  const dx = LAYOUT_PAD - Math.min(...xs);
  const dy = LAYOUT_PAD - Math.min(...ys);

  const boxes = new Map<string, C4Box>();
  for (const [id, p] of out.positions) {
    boxes.set(id, { x: p.x - C4_CARD.width / 2 + dx, y: p.y - C4_CARD.height / 2 + dy, width: C4_CARD.width, height: C4_CARD.height });
  }
  const g = groups.find((r) => r.id === C4_BOUNDARY_ID);
  const boundary = g ? { x: g.x + dx, y: g.y + dy, width: g.width, height: g.height } : null;

  // Labels sit where the canvas's own single-edge rule puts them: clear of the cards.
  const obstacles = [...boxes.values()].map((b) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2, width: b.width, height: b.height }));
  const routes: C4EdgeRoute[] = [];
  edges.forEach((edge, i) => {
    const route = (out.routes[i] ?? []).map((p) => ({ x: p.x + dx, y: p.y + dy }));
    if (route.length < 2) return;
    let label: C4Box | undefined;
    if (edge.label) {
      const size = edgeLabelSize(edge.label, C4_EDGE_LABEL_MAX_WIDTH);
      const at = findClearLabelPosition(route, size, obstacles, 6, true);
      label = { x: at.x - size.width / 2, y: at.y - size.height / 2, ...size };
    }
    routes.push({ id: edge.id, points: route, label });
  });

  const right = [...boxes.values(), ...(boundary ? [boundary] : []), ...routes.flatMap((r) => (r.label ? [r.label] : []))];
  const farX = Math.max(...right.map((b) => b.x + b.width), ...routes.flatMap((r) => r.points.map((p) => p.x)));
  const farY = Math.max(...right.map((b) => b.y + b.height), ...routes.flatMap((r) => r.points.map((p) => p.y)));
  return { width: farX + LAYOUT_PAD, height: farY + LAYOUT_PAD, boxes, boundary, edges: routes };
}
