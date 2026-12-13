/**
 * dynamicLayout — where the cards and numbered arrows of one Dynamic diagram go.
 *
 * The participants stand in a row, left to right in the order the scenario
 * names them, each a Container-diagram card (`C4_CARD`). Under the row run
 * the interactions, one lane each, in step order from the top: an arrow leaves
 * the bottom of its source, runs along its lane and rises into the bottom of
 * its target. Lanes are what keep two steps on one pair apart (two arrows, never
 * one drawn over the other) and read as a sequence: a later step is lower.
 *
 * Arrows leave and arrive at their own ports along a card's bottom edge, ordered
 * so the nearer lanes nest inside the deeper ones: no arrow crosses another
 * arrow's vertical when a pair is a plain pair. Pure geometry; the canvas draws
 * its nodes at these positions (`layout="manual"`) and the arrows along these
 * routes, and the keyboard's "nearest card" reads the same boxes.
 */

import { edgeLabelSize, type GraphEdgeData, type GraphNodeData } from '@tinkermonkey/heimdall-ui';
import { C4_CARD, type C4Box, type C4EdgeRoute, type C4Layout, type C4Point } from './c4Layout';
import { dynamicArrowLabel, type DynamicView } from './dynamicViews';

export const DYNAMIC_CARD = C4_CARD;
/** Room kept around the laid-out diagram. */
const LAYOUT_PAD = 24;
/** Gap between two cards in the row. */
export const DYNAMIC_COLUMN_GAP = 120;
/** From the bottom of the cards to the first lane. */
const FIRST_LANE_GAP = 40;
/** Between two lanes: room for a label of two lines. */
export const DYNAMIC_LANE_PITCH = 52;
/** Most a port is moved from the next one along a card's bottom edge. */
const PORT_SPACING = 18;
/** An arrow label wraps to this outer width. */
export const DYNAMIC_EDGE_LABEL_MAX_WIDTH = 232;

/**
 * The canvas fits the view to its nodes, and the lanes (the arrows) lie below them: an invisible, click-through
 * node as wide as the diagram and as low as its last lane keeps them in the fit.
 */
export const DYNAMIC_EXTENT_ID = '__dynamic_extent__';

export interface DynamicLayout extends C4Layout {
  /** Lane (0 for the first step) of each arrow, by arrow id. */
  lanes: Map<string, number>;
}

type Slot = 'out-left' | 'in-from-left' | 'in-from-right' | 'out-right';
const SLOT_ORDER: Record<Slot, number> = { 'out-left': 0, 'in-from-left': 1, 'in-from-right': 2, 'out-right': 3 };

/** The canvas's nodes (the cards, and the extent) and edges for `view`, positioned by `layoutDynamicView` (a node's x and y are its centre). */
export function dynamicGraph(view: DynamicView, layout: DynamicLayout): { nodes: GraphNodeData[]; edges: GraphEdgeData[] } {
  const nodes: GraphNodeData[] = view.participants.map((p) => {
    const box = layout.boxes.get(p.id);
    return {
      id: p.id,
      label: p.element.name,
      kind: p.element.kind,
      x: box ? box.x + box.width / 2 : 0,
      y: box ? box.y + box.height / 2 : 0,
    };
  });
  nodes.push({ id: DYNAMIC_EXTENT_ID, label: '', kind: 'extent', x: layout.width / 2, y: layout.height - LAYOUT_PAD });
  const edges: GraphEdgeData[] = view.arrows.map((a) => ({ id: a.id, sourceId: a.sourceId, targetId: a.targetId, label: dynamicArrowLabel(a) }));
  return { nodes, edges };
}

/** `view` laid out. Pure and synchronous. */
export function layoutDynamicView(view: DynamicView): DynamicLayout {
  const lanes = new Map(view.arrows.map((a, i) => [a.id, i]));
  const boxes = new Map<string, C4Box>();
  view.participants.forEach((p, i) => {
    boxes.set(p.id, {
      x: LAYOUT_PAD + i * (DYNAMIC_CARD.width + DYNAMIC_COLUMN_GAP),
      y: LAYOUT_PAD,
      width: DYNAMIC_CARD.width,
      height: DYNAMIC_CARD.height,
    });
  });
  const column = new Map(view.participants.map((p, i) => [p.id, i]));
  const bottom = LAYOUT_PAD + DYNAMIC_CARD.height;

  // Ports: every arrow end on a card's bottom edge, ordered left to right by slot, then by lane so lanes nest.
  type Port = { arrowId: string; end: 'source' | 'target'; slot: Slot; lane: number };
  const portsOf = new Map<string, Port[]>();
  const addPort = (cardId: string, port: Port) => {
    const list = portsOf.get(cardId) ?? [];
    list.push(port);
    portsOf.set(cardId, list);
  };
  for (const a of view.arrows) {
    const lane = lanes.get(a.id)!;
    const goesRight = (column.get(a.targetId) ?? 0) >= (column.get(a.sourceId) ?? 0);
    addPort(a.sourceId, { arrowId: a.id, end: 'source', slot: goesRight ? 'out-right' : 'out-left', lane });
    addPort(a.targetId, { arrowId: a.id, end: 'target', slot: goesRight ? 'in-from-left' : 'in-from-right', lane });
  }
  const portX = new Map<string, number>();
  for (const [cardId, ports] of portsOf) {
    const box = boxes.get(cardId);
    if (!box) continue;
    ports.sort((p, q) => {
      if (p.slot !== q.slot) return SLOT_ORDER[p.slot] - SLOT_ORDER[q.slot];
      // The nearer lane is innermost: for arrows going right and arrivals from the right it is rightmost, otherwise leftmost.
      const rightmostFirst = p.slot === 'out-right' || p.slot === 'in-from-right';
      return rightmostFirst ? q.lane - p.lane : p.lane - q.lane;
    });
    const spacing = ports.length > 1 ? Math.min(PORT_SPACING, (box.width - 48) / (ports.length - 1)) : 0;
    const start = box.x + box.width / 2 - (spacing * (ports.length - 1)) / 2;
    ports.forEach((port, i) => portX.set(`${port.arrowId}:${port.end}`, start + i * spacing));
  }

  const edges: C4EdgeRoute[] = [];
  let lowest = bottom;
  for (const a of view.arrows) {
    const xs = portX.get(`${a.id}:source`);
    const xt = portX.get(`${a.id}:target`);
    if (xs === undefined || xt === undefined) continue;
    const y = bottom + FIRST_LANE_GAP + lanes.get(a.id)! * DYNAMIC_LANE_PITCH;
    const points: C4Point[] = [
      { x: xs, y: bottom },
      { x: xs, y },
      { x: xt, y },
      { x: xt, y: bottom },
    ];
    const size = edgeLabelSize(dynamicArrowLabel(a), DYNAMIC_EDGE_LABEL_MAX_WIDTH);
    const label: C4Box = { x: (xs + xt) / 2 - size.width / 2, y: y - size.height / 2, ...size };
    edges.push({ id: a.id, points, label });
    lowest = Math.max(lowest, label.y + label.height, y);
  }

  const right = [...boxes.values()].map((b) => b.x + b.width);
  const labelRight = edges.map((e) => (e.label ? e.label.x + e.label.width : 0));
  const labelLeft = edges.map((e) => (e.label ? e.label.x : Infinity));
  // A label wider than the pair it joins can reach past the row: make room, and keep it on the page.
  const shift = Math.max(0, LAYOUT_PAD - Math.min(LAYOUT_PAD, ...labelLeft));
  if (shift > 0) {
    for (const b of boxes.values()) b.x += shift;
    for (const e of edges) {
      for (const p of e.points) p.x += shift;
      if (e.label) e.label.x += shift;
    }
  }
  return {
    width: Math.max(0, ...right, ...labelRight) + shift + LAYOUT_PAD,
    height: lowest + LAYOUT_PAD,
    boxes,
    boundary: null,
    edges,
    lanes,
  };
}

/** An SVG path through `points`, square-cornered (what the canvas draws between the ports and along the lane). */
export function routePath(points: readonly C4Point[]): string {
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
}
