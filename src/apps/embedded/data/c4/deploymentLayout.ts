/**
 * deploymentLayout — where the boxes and arrows of one Deployment diagram go.
 *
 * As `c4Layout.ts`: the diagram is a Heimdall `GraphCanvas layout="compound"`.
 * The environment is the outermost group, a node holding boxes is a group
 * inside it, instances and empty nodes are cards of a fixed size.
 * `deploymentGraph` is the canvas's nodes and edges; `layoutDeploymentView`
 * runs the engine the canvas runs, Heimdall's `compoundLayout`, over it, so the
 * geometry (boxes, groups, routes) is known without the canvas on screen: the
 * keyboard's "nearest card" and the export read it.
 */

import {
  compoundLayout,
  edgeLabelSize,
  findClearLabelPosition,
  type GraphEdgeData,
  type GraphNodeData,
} from '@tinkermonkey/heimdall-ui';
import type { C4Box, C4EdgeRoute, C4Layout } from './c4Layout';
import { C4_EDGE_LABEL_MAX_WIDTH } from './c4Layout';
import { deploymentTitle, type DeploymentView } from './deploymentViews';

/** The size every card (an instance, an empty node, an infrastructure node) is laid out at. */
export const DEPLOYMENT_CARD = { width: 232, height: 104 } as const;

/** Room kept around the laid-out diagram. */
const LAYOUT_PAD = 24;

/** The canvas's own estimate of an open group's title strip. */
const groupMinWidth = (title: string): number => Math.ceil(title.length * 8.5) + 24;

export interface DeploymentLayout extends C4Layout {
  /** Every group (the environment, and each node holding boxes), by id. */
  groups: Map<string, C4Box>;
}

/** The text an arrow is labelled with: `uses`, `connects`. */
const arrowLabel = (labels: readonly string[]): string => labels.slice(0, 2).join(', ') + (labels.length > 2 ? ', …' : '');

/** The graph `GraphCanvas layout="compound"` draws for `view`. */
export function deploymentGraph(view: DeploymentView): { nodes: GraphNodeData[]; edges: GraphEdgeData[] } {
  const nodes: GraphNodeData[] = [{ id: view.environment.id, label: deploymentTitle(view.environment), kind: view.environment.kind }];
  for (const item of view.items) {
    nodes.push({
      id: item.id,
      label: item.isGroup ? deploymentTitle(item.element) : item.element.name,
      kind: item.element.kind,
      parentId: item.parentId,
    });
  }
  const edges: GraphEdgeData[] = view.arrows.map((a) => ({
    id: a.id,
    sourceId: a.sourceId,
    targetId: a.targetId,
    label: arrowLabel(a.labels) || undefined,
  }));
  return { nodes, edges };
}

/** `view` laid out by the engine `GraphCanvas layout="compound"` runs. Pure and synchronous. */
export function layoutDeploymentView(view: DeploymentView): DeploymentLayout {
  const { nodes, edges } = deploymentGraph(view);
  const isGroup = new Set([view.environment.id, ...view.items.filter((i) => i.isGroup).map((i) => i.id)]);
  const out = compoundLayout(
    nodes.map((n) => ({
      id: n.id,
      parentId: n.parentId,
      width: isGroup.has(n.id) ? groupMinWidth(n.label) : DEPLOYMENT_CARD.width,
      height: isGroup.has(n.id) ? 0 : DEPLOYMENT_CARD.height,
    })),
    edges.map((e) => ({ source: e.sourceId, target: e.targetId })),
    { direction: 'down' },
  );

  const half = { w: DEPLOYMENT_CARD.width / 2, h: DEPLOYMENT_CARD.height / 2 };
  const rects = [...out.positions.values()].map((p) => ({ x: p.x - half.w, y: p.y - half.h }));
  const groupRects = [...out.groups.values()].map((g) => ({ id: g.id, x: g.x - g.width / 2, y: g.y - g.height / 2, width: g.width, height: g.height }));
  const points = out.routes.flat();
  const xs = [...rects.map((r) => r.x), ...groupRects.map((g) => g.x), ...points.map((p) => p.x)];
  const ys = [...rects.map((r) => r.y), ...groupRects.map((g) => g.y), ...points.map((p) => p.y)];
  const dx = LAYOUT_PAD - Math.min(...xs);
  const dy = LAYOUT_PAD - Math.min(...ys);

  const boxes = new Map<string, C4Box>();
  for (const [id, p] of out.positions) {
    boxes.set(id, { x: p.x - half.w + dx, y: p.y - half.h + dy, width: DEPLOYMENT_CARD.width, height: DEPLOYMENT_CARD.height });
  }
  const groups = new Map<string, C4Box>();
  for (const g of groupRects) groups.set(g.id, { x: g.x + dx, y: g.y + dy, width: g.width, height: g.height });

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

  const extent = [...boxes.values(), ...groups.values(), ...routes.flatMap((r) => (r.label ? [r.label] : []))];
  const farX = Math.max(...extent.map((b) => b.x + b.width), ...routes.flatMap((r) => r.points.map((p) => p.x)));
  const farY = Math.max(...extent.map((b) => b.y + b.height), ...routes.flatMap((r) => r.points.map((p) => p.y)));
  return { width: farX + LAYOUT_PAD, height: farY + LAYOUT_PAD, boxes, boundary: groups.get(view.environment.id) ?? null, edges: routes, groups };
}
