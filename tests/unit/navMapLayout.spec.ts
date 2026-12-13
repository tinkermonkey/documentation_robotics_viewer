/**
 * navMapLayout.spec.ts — the Navigation map's layout engine (#732): `NavMapLayout`, a subclass of Heimdall's
 * `OrthogonalLayout`, over the viewer's own modelled navigation (tests/fixtures/viewer-navigation.json) drawn the way
 * `NavMapCanvas` draws it (`navMapCanvasGraph`, the card and pill sizes it measures).
 *
 * Checked on the engine's own result, with no DOM: the classification the engine is given, the page tree (a parent
 * above its children), the fan (a page's sub-views to its right, wrapped after `NAV_MAP_VIEW_WRAP` cells), no two
 * nodes overlapping, no route through a node it does not join, a flat row for a model with no route hierarchy, and the
 * same drawing whatever order the model arrives in.
 */
import { describe, it, expect } from 'vitest';
import type { GraphEngineEdge, GraphEngineNode } from '@tinkermonkey/heimdall-ui';
import { buildNavMapGraph, type NavMapGraph } from '@/apps/embedded/data/navMap/navMapGraph';
import { navMapCanvasGraph } from '@/apps/embedded/data/navMap/navMapCanvasGraph';
import {
  NAV_MAP_VIEW_WRAP,
  NavMapLayout,
  isNavMapPageNode,
  isNavMapRouteEdge,
  isNavMapStructuralEdge,
  navMapLayout,
} from '@/apps/embedded/data/navMap/navMapLayout';
import { PAGE_CARD, SUBVIEW_PILL } from '@/apps/embedded/ui/NavMapCanvas';
import type { ModelLink, ModelNode } from '@/apps/embedded/data/useModel';
import viewerNavigation from '../fixtures/viewer-navigation.json';

interface Placed {
  engineNodes: GraphEngineNode[];
  engineEdges: GraphEngineEdge[];
  positions: Map<string, { x: number; y: number }>;
  routes: Array<Array<{ x: number; y: number }>>;
}

/** What GraphCanvas hands the engine: the canvas's nodes with measured sizes, the edges with source and target. */
function place(graph: NavMapGraph, collapsed: ReadonlySet<string> = new Set()): Placed {
  const data = navMapCanvasGraph(graph, collapsed);
  const engineNodes = data.nodes.map(
    (n) =>
      ({
        ...n,
        x: NaN,
        y: NaN,
        ...(n.kind === 'page' ? PAGE_CARD : SUBVIEW_PILL),
      }) as GraphEngineNode,
  );
  const engineEdges = data.edges.map((e) => ({ ...e, source: e.sourceId, target: e.targetId }) as GraphEngineEdge);
  const result = navMapLayout.layout(engineNodes, engineEdges);
  return { engineNodes, engineEdges, positions: result.positions, routes: result.routes };
}

const rectOf = (p: Placed, id: string) => {
  const n = p.engineNodes.find((x) => x.id === id)!;
  const c = p.positions.get(id)!;
  return { id, left: c.x - n.width / 2, right: c.x + n.width / 2, top: c.y - n.height / 2, bottom: c.y + n.height / 2 };
};

const model = viewerNavigation as unknown as { nodes: ModelNode[]; links: ModelLink[] };
const graph = buildNavMapGraph(model);
const labelOf = (g: NavMapGraph, id: string) => g.nodes.find((n) => n.id === id)!.label;

describe('NavMapLayout: what it tells the engine', () => {
  it('a page is a node of kind page; tree and fan edges are structural; a route is a route', () => {
    expect(isNavMapPageNode({ kind: 'page' })).toBe(true);
    expect(isNavMapPageNode({ kind: 'sub-view' })).toBe(false);
    expect(isNavMapPageNode({})).toBe(false);
    const edge = (role: string) => ({ id: 'e', sourceId: 'a', targetId: 'b', role });
    expect(isNavMapStructuralEdge(edge('tree'))).toBe(true);
    expect(isNavMapStructuralEdge(edge('fan'))).toBe(true);
    expect(isNavMapStructuralEdge(edge('route'))).toBe(false);
    expect(isNavMapRouteEdge(edge('route'))).toBe(true);
    expect(isNavMapRouteEdge(edge('tree'))).toBe(false);
  });

  it('is one engine with the design\'s fan wrap, and an own instance reads the same classification', () => {
    expect(NAV_MAP_VIEW_WRAP).toBe(4);
    const own = new NavMapLayout();
    const placed = place(graph);
    const a = own.layout(placed.engineNodes, placed.engineEdges);
    expect([...a.positions]).toEqual([...placed.positions]);
  });
});

describe('NavMapLayout: the viewer\'s own navigation', () => {
  const placed = place(graph);
  const pageOf = (label: string) => graph.nodes.find((n) => n.kind === 'page' && n.label === label)!;

  it('places every drawn node and routes every drawn edge', () => {
    expect(placed.positions.size).toBe(placed.engineNodes.length);
    expect(placed.engineNodes).toHaveLength(6 + 30);
    expect(placed.routes).toHaveLength(placed.engineEdges.length);
    expect(placed.routes.every((r) => r.length >= 2)).toBe(true);
  });

  it('puts a parent page above its children', () => {
    const shell = placed.positions.get(pageOf('Checkout Shell View').id)!;
    for (const child of ['Model View', 'Schema View', 'Changesets View', 'Architecture View']) {
      expect(placed.positions.get(pageOf(child).id)!.y).toBeGreaterThan(shell.y);
    }
  });

  it('fans a page\'s sub-views to its right, wrapped after the fan wrap onto extra lines of its row band', () => {
    for (const page of graph.nodes.filter((n) => n.kind === 'page')) {
      const views = graph.nodes.filter((n) => n.pageId === page.id);
      if (views.length === 0) continue;
      const at = placed.positions.get(page.id)!;
      const cells = views.map((v) => placed.positions.get(v.id)!);
      for (const c of cells) expect(c.x).toBeGreaterThan(at.x + PAGE_CARD.width / 2);
      expect(new Set(cells.map((c) => Math.round(c.x))).size).toBeLessThanOrEqual(NAV_MAP_VIEW_WRAP);
      expect(new Set(cells.map((c) => Math.round(c.y))).size).toBe(Math.ceil(views.length / NAV_MAP_VIEW_WRAP));
      // The first line is the page's own row.
      expect(Math.min(...cells.map((c) => c.y))).toBeGreaterThanOrEqual(at.y - PAGE_CARD.height);
    }
    // Architecture View holds 11 views: three lines.
    const arch = graph.nodes.filter((n) => n.pageId === pageOf('Architecture View').id);
    expect(arch).toHaveLength(11);
  });

  it('never overlaps two nodes', () => {
    const rects = placed.engineNodes.map((n) => rectOf(placed, n.id));
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i];
        const b = rects[j];
        const apart = a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
        expect(apart, `${a.id} overlaps ${b.id}`).toBe(true);
      }
    }
  });

  it('never runs a route through a node it does not join', () => {
    const rects = placed.engineNodes.map((n) => rectOf(placed, n.id));
    placed.engineEdges.forEach((edge, i) => {
      const route = placed.routes[i];
      for (let s = 0; s + 1 < route.length; s++) {
        const [p, q] = [route[s], route[s + 1]];
        for (const r of rects) {
          if (r.id === edge.sourceId || r.id === edge.targetId) continue;
          const inside =
            Math.max(p.x, q.x) > r.left && Math.min(p.x, q.x) < r.right && Math.max(p.y, q.y) > r.top && Math.min(p.y, q.y) < r.bottom;
          expect(inside, `${edge.id} runs through ${r.id}`).toBe(false);
        }
      }
    });
  });

  it('lays out the seven route edges beside the tree', () => {
    const routes = placed.engineEdges.filter((e) => (e as unknown as { role: string }).role === 'route');
    expect(routes).toHaveLength(7);
    for (const r of routes) {
      expect(placed.positions.has(r.sourceId) && placed.positions.has(r.targetId)).toBe(true);
    }
  });

  it('draws the same whatever order the model arrives in', () => {
    const shuffled = buildNavMapGraph({ nodes: [...model.nodes].reverse(), links: [...model.links].reverse() });
    const again = place(shuffled);
    expect([...again.positions].sort()).toEqual([...placed.positions].sort());
  });

  it('collapsing a page takes its sub-views out and leaves the other pages where the layout puts them', () => {
    const arch = pageOf('Architecture View');
    const collapsed = place(graph, new Set([arch.id]));
    expect(collapsed.engineNodes).toHaveLength(36 - 11);
    expect(collapsed.engineNodes.some((n) => n.id === arch.id)).toBe(true);
    // A route to one of its sub-views is drawn to the page, none to itself.
    for (const e of collapsed.engineEdges) expect(e.sourceId).not.toBe(e.targetId);
    expect(labelOf(graph, arch.id)).toBe('Architecture View');
  });
});

describe('NavMapLayout: thin data stays thin', () => {
  it('a model with no route hierarchy is a flat row of pages', () => {
    const n = (id: string, spec: string, type: string, layer: string) =>
      ({ id, spec_node_id: spec, type, layer_id: layer, name: id, attributes: {} }) as ModelNode;
    const nodes = ['a', 'b', 'c'].flatMap((x) => [n(`v${x}`, 'ux.view', 'view', 'ux'), n(`r${x}`, 'navigation.route', 'route', 'navigation')]);
    const links = ['a', 'b', 'c'].map((x) => ({ id: `m${x}`, source: `r${x}`, target: `v${x}`, type: 'maps-to' }) as ModelLink);
    const flat = buildNavMapGraph({ nodes, links });
    expect(flat.summary.degenerate).toEqual(['no-route-hierarchy', 'no-navigation-links']);
    const placed = place(flat);
    const ys = new Set([...placed.positions.values()].map((p) => Math.round(p.y)));
    expect(ys.size).toBe(1);
  });
});
