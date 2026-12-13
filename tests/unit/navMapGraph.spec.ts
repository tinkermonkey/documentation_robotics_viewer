/**
 * navMapGraph.spec.ts — the DR model as the Navigation map's graph (#735): pages (views bound to a route), the page
 * tree (route aggregates route, carried to the views), sub-view instances (one per parent page, routes attach to the
 * nearest), navigation routes, orphans and the summary. Over the viewer's own modelled navigation
 * (tests/fixtures/viewer-navigation.json, the UX and Navigation elements of this repo's DR model), and over small
 * hand-built models: shared sub-views, thin and degenerate input.
 */
import { describe, it, expect } from 'vitest';
import { buildNavMapGraph, instanceId, type NavMapGraph } from '@/apps/embedded/data/navMap/navMapGraph';
import type { ModelLink, ModelNode } from '@/apps/embedded/data/useModel';
import viewerNavigation from '../fixtures/viewer-navigation.json';
import modelFixture from '../fixtures/model.json';

const kinds = { view: ['ux', 'view'], sub: ['ux', 'subview'], route: ['navigation', 'route'] } as const;
const n = (id: string, kind: keyof typeof kinds): ModelNode => {
  const [layer_id, type] = kinds[kind];
  return { id, spec_node_id: `${layer_id}.${type}`, type, layer_id, name: id.toUpperCase(), attributes: {} } as ModelNode;
};
let linkSeq = 0;
const l = (source: string, type: string, target: string): ModelLink =>
  ({ id: `l${++linkSeq}`, source, target, type }) as ModelLink;

/** A model from short forms: views `v:`, sub-views `s:`, routes `r:`. */
function model(nodes: string[], links: Array<[string, string, string]>) {
  const k = { v: 'view', s: 'sub', r: 'route' } as const;
  return {
    nodes: nodes.map((id) => n(id, k[id[0] as keyof typeof k])),
    links: links.map(([a, p, b]) => l(a, p, b)),
  };
}

const ids = (g: NavMapGraph, pick: (x: NavMapGraph['nodes'][number]) => boolean = () => true) =>
  g.nodes.filter(pick).map((x) => x.id);
const edgeIds = (g: NavMapGraph, role: string) => g.edges.filter((e) => e.role === role).map((e) => `${e.source}>${e.target}`);

describe('navMapGraph: the viewer\'s own modelled navigation', () => {
  const g = buildNavMapGraph(viewerNavigation as never);
  const byLabel = (label: string) => g.nodes.find((x) => x.label === label && x.kind !== 'sub-view')!;

  it('finds the pages, roots and the views not in the tree', () => {
    expect(g.summary).toEqual({
      pages: 6, roots: 2, subViews: 27, instances: 30, orphans: 4, orphanViews: 4, orphanSubViews: 0, shared: 3, routes: 7,
      degenerate: [],
    });
    expect(g.nodes.filter((x) => x.root).map((x) => x.label).sort()).toEqual(['Checkout Picker View', 'Checkout Shell View']);
    expect(g.nodes.filter((x) => x.kind === 'view').map((x) => x.label).sort()).toEqual(
      ['Apply Review', 'DrBot Chat Drawer', 'Inspector Drawer', 'Topbar Search'].sort(),
    );
  });

  it('puts the section pages under the checkout shell page', () => {
    const shell = byLabel('Checkout Shell View');
    const label = (id: string) => g.nodes.find((x) => x.id === id)!.label;
    const children = g.edges.filter((e) => e.role === 'tree' && e.source === shell.id).map((e) => label(e.target));
    expect(children.sort()).toEqual(['Architecture View', 'Changesets View', 'Model View', 'Schema View']);
  });

  it('draws no orphan sub-view and carries each sub-view to the pages that compose it', () => {
    expect(g.summary.orphanSubViews).toBe(0);
    for (const i of g.nodes.filter((x) => x.kind === 'sub-view')) {
      expect(i.id).toBe(instanceId(i.modelId, i.pageId!));
    }
    expect(g.summary.shared).toBe(3);
  });

  it('carries route navigates-to route onto the pages', () => {
    const modelPage = byLabel('Model View');
    const schemaPage = byLabel('Schema View');
    expect(edgeIds(g, 'route')).toContain(`${modelPage.id}>${schemaPage.id}`);
    expect(g.summary.degenerate).toEqual([]);
  });

  it('is the same graph whatever order the model arrives in', () => {
    const shuffled = { nodes: [...viewerNavigation.nodes].reverse(), links: [...viewerNavigation.links].reverse() };
    expect(buildNavMapGraph(shuffled as never)).toEqual(g);
  });

  it('every edge joins two nodes of the graph, tree and fan edges are structural, routes are navigationRoute', () => {
    const have = new Set(ids(g));
    for (const e of g.edges) {
      expect(have.has(e.source) && have.has(e.target)).toBe(true);
      expect(e.source).not.toBe(e.target);
      if (e.role === 'route') {
        expect(e.navigationRoute).toBe(true);
        expect(e.structural).toBeUndefined();
      } else {
        expect(e.structural).toBe(true);
        expect(e.navigationRoute).toBeUndefined();
      }
    }
    expect(g.nodes.filter((x) => x.kind === 'page').every((x) => x.routeIds!.length > 0)).toBe(true);
  });
});

describe('navMapGraph: the old captured model', () => {
  it('reads it without inventing: routes it has no bindings for stay unbound', () => {
    const g = buildNavMapGraph(modelFixture as never);
    expect(g.summary.pages + g.summary.orphanViews).toBe(
      (modelFixture.nodes as ModelNode[]).filter((x) => x.spec_node_id === 'ux.view').length,
    );
    expect(g.summary.subViews).toBe((modelFixture.nodes as ModelNode[]).filter((x) => x.spec_node_id === 'ux.subview').length);
  });
});

describe('navMapGraph: pages and the tree', () => {
  it('a view bound to a route is a page; the tree follows route aggregates route', () => {
    const g = buildNavMapGraph(
      model(
        ['v:home', 'v:list', 'v:item', 'r:root', 'r:list', 'r:item'],
        [['r:root', 'maps-to', 'v:home'], ['r:list', 'maps-to', 'v:list'], ['r:item', 'maps-to', 'v:item'],
         ['r:root', 'aggregates', 'r:list'], ['r:list', 'aggregates', 'r:item']],
      ),
    );
    expect(edgeIds(g, 'tree')).toEqual(['v:home>v:list', 'v:list>v:item']);
    expect(g.nodes.filter((x) => x.root).map((x) => x.id)).toEqual(['v:home']);
    expect(g.summary).toMatchObject({ pages: 3, roots: 1, orphans: 0, routes: 0 });
    expect(g.summary.degenerate).toEqual(['no-navigation-links']);
  });

  it('a page whose parent route has no bound view is a root; nothing is inferred through it', () => {
    const g = buildNavMapGraph(
      model(['v:a', 'v:b', 'r:top', 'r:a', 'r:b'],
        [['r:a', 'maps-to', 'v:a'], ['r:b', 'maps-to', 'v:b'], ['r:top', 'aggregates', 'r:a'], ['r:a', 'aggregates', 'r:b']]),
    );
    expect(edgeIds(g, 'tree')).toEqual(['v:a>v:b']);
    expect(g.summary.roots).toBe(1);
  });

  it('a route bound to two views carries the tree to both', () => {
    const g = buildNavMapGraph(
      model(['v:a', 'v:b', 'v:c', 'r:p', 'r:c'],
        [['r:p', 'maps-to', 'v:a'], ['r:c', 'maps-to', 'v:b'], ['r:c', 'maps-to', 'v:c'], ['r:p', 'aggregates', 'r:c']]),
    );
    expect(edgeIds(g, 'tree')).toEqual(['v:a>v:b', 'v:a>v:c']);
  });

  it('reads links only in the direction and between the types the spec gives', () => {
    const g = buildNavMapGraph(
      model(['v:a', 'v:b', 'r:a', 'r:b'],
        [['v:a', 'maps-to', 'r:a'], ['r:b', 'maps-to', 'v:b'], ['r:b', 'aggregates', 'r:a'], ['v:a', 'aggregates', 'v:b']]),
    );
    expect(ids(g, (x) => x.kind === 'page')).toEqual(['v:b']);
    expect(g.edges).toEqual([]);
  });

  it('a cycle or a self link does not hang and draws no self edge', () => {
    const g = buildNavMapGraph(
      model(['v:a', 'v:b', 'r:a', 'r:b'],
        [['r:a', 'maps-to', 'v:a'], ['r:b', 'maps-to', 'v:b'], ['r:a', 'aggregates', 'r:b'], ['r:b', 'aggregates', 'r:a'],
         ['r:a', 'aggregates', 'r:a'], ['r:a', 'navigates-to', 'r:a']]),
    );
    expect(edgeIds(g, 'tree')).toEqual(['v:a>v:b', 'v:b>v:a']);
    expect(g.summary.roots).toBe(0);
    expect(g.summary.routes).toBe(0);
  });

  it('a link to an element the model does not have is skipped', () => {
    const g = buildNavMapGraph(model(['v:a', 'r:a'], [['r:a', 'maps-to', 'v:a'], ['r:a', 'aggregates', 'r:gone']]));
    expect(g.summary.pages).toBe(1);
    expect(g.edges).toEqual([]);
  });
});

describe('navMapGraph: sub-view instances', () => {
  const base = (extra: Array<[string, string, string]> = []) =>
    model(['v:a', 'v:b', 'v:u', 's:x', 's:y', 's:z', 'r:a', 'r:b'],
      [['r:a', 'maps-to', 'v:a'], ['r:b', 'maps-to', 'v:b'], ['r:a', 'aggregates', 'r:b'],
       ['v:a', 'composes', 's:x'], ['v:b', 'composes', 's:x'], ['v:a', 'composes', 's:y'], ['v:u', 'composes', 's:z'], ...extra]);

  it('one node per parent page, named subview@page, fanned from the page', () => {
    const g = buildNavMapGraph(base());
    expect(ids(g, (x) => x.kind === 'sub-view' && !x.orphan)).toEqual(['s:x@v:a', 's:y@v:a', 's:x@v:b']);
    expect(edgeIds(g, 'fan')).toEqual(['v:a>s:x@v:a', 'v:a>s:y@v:a', 'v:b>s:x@v:b']);
    expect(g.nodes.filter((x) => x.shared).map((x) => x.id)).toEqual(['s:x@v:a', 's:x@v:b']);
    expect(g.summary).toMatchObject({ pages: 2, subViews: 3, instances: 3, shared: 1, orphanSubViews: 1, orphanViews: 1, orphans: 2 });
  });

  it('a sub-view composed only by a view with no route is an orphan, with no edge', () => {
    const g = buildNavMapGraph(base());
    const z = g.nodes.find((x) => x.id === 's:z')!;
    expect(z).toMatchObject({ kind: 'sub-view', orphan: true });
    expect(g.edges.some((e) => e.target === 's:z' || e.source === 's:z')).toBe(false);
    expect(g.nodes.find((x) => x.id === 'v:u')).toMatchObject({ kind: 'view', orphan: true });
  });

  it('a route that opens a shared sub-view attaches to the instance in the nearest page: same page first', () => {
    // r:go (bound to v:b) navigates to r:open, which maps to s:x (shared by v:a and v:b)
    const g = buildNavMapGraph(withRoute(base(), 'r:open', 's:x', 'r:b'));
    expect(edgeIds(g, 'route')).toEqual(['v:b>s:x@v:b']);
  });

  it('then fewest tree steps, then first by id', () => {
    // pages a (root) > b > c and a > d; sub-view x composed by c and d; the route comes from page b.
    const m = model(
      ['v:a', 'v:b', 'v:c', 'v:d', 's:x', 'r:a', 'r:b', 'r:c', 'r:d', 'r:open'],
      [['r:a', 'maps-to', 'v:a'], ['r:b', 'maps-to', 'v:b'], ['r:c', 'maps-to', 'v:c'], ['r:d', 'maps-to', 'v:d'],
       ['r:a', 'aggregates', 'r:b'], ['r:b', 'aggregates', 'r:c'], ['r:a', 'aggregates', 'r:d'],
       ['v:c', 'composes', 's:x'], ['v:d', 'composes', 's:x'], ['r:open', 'maps-to', 's:x'], ['r:b', 'navigates-to', 'r:open']],
    );
    // b is 1 step from c, 2 from d
    expect(edgeIds(buildNavMapGraph(m), 'route')).toEqual(['v:b>s:x@v:c']);
    // from page a: d is 1 step, c is 2
    const fromA = { ...m, links: [...m.links.filter((x) => x.source !== 'r:b' || x.type !== 'navigates-to'), l('r:a', 'navigates-to', 'r:open')] };
    expect(edgeIds(buildNavMapGraph(fromA), 'route')).toEqual(['v:a>s:x@v:d']);
    // a tie (a page 1 step from both): first by id
    const tie = model(
      ['v:a', 'v:b', 'v:c', 's:x', 'r:a', 'r:b', 'r:c', 'r:open'],
      [['r:a', 'maps-to', 'v:a'], ['r:b', 'maps-to', 'v:b'], ['r:c', 'maps-to', 'v:c'], ['r:a', 'aggregates', 'r:b'], ['r:a', 'aggregates', 'r:c'],
       ['v:b', 'composes', 's:x'], ['v:c', 'composes', 's:x'], ['r:open', 'maps-to', 's:x'], ['r:a', 'navigates-to', 'r:open']],
    );
    expect(edgeIds(buildNavMapGraph(tie), 'route')).toEqual(['v:a>s:x@v:b']);
  });
});

function withRoute(m: ReturnType<typeof model>, route: string, sub: string, from: string) {
  return {
    nodes: [...m.nodes, n(route, 'route')],
    links: [...m.links, l(route, 'maps-to', sub), l(from, 'navigates-to', route)],
  };
}

describe('navMapGraph: navigation routes', () => {
  it('carries route navigates-to route onto the bound views, merged per pair with the links behind it', () => {
    const m = model(['v:a', 'v:b', 'r:a', 'r:a2', 'r:b'],
      [['r:a', 'maps-to', 'v:a'], ['r:a2', 'maps-to', 'v:a'], ['r:b', 'maps-to', 'v:b'],
       ['r:a', 'navigates-to', 'r:b'], ['r:a2', 'navigates-to', 'r:b']]);
    const g = buildNavMapGraph(m);
    expect(g.edges).toHaveLength(1);
    expect(g.edges[0]).toMatchObject({ id: 'route:v:a>v:b', role: 'route', navigationRoute: true });
    expect(g.edges[0].linkIds).toHaveLength(2);
    expect(g.summary.routes).toBe(1);
    expect(g.summary.degenerate).toContain('no-route-hierarchy');
  });

  it('a route to an unbound route draws nothing', () => {
    const g = buildNavMapGraph(model(['v:a', 'r:a', 'r:x'], [['r:a', 'maps-to', 'v:a'], ['r:a', 'navigates-to', 'r:x']]));
    expect(g.summary.routes).toBe(0);
  });
});

describe('navMapGraph: degenerate input stays visibly degenerate', () => {
  it('an empty model', () => {
    const g = buildNavMapGraph({ nodes: [], links: [] });
    expect(g.nodes).toEqual([]);
    expect(g.edges).toEqual([]);
    expect(g.summary).toEqual({
      pages: 0, roots: 0, subViews: 0, instances: 0, orphans: 0, orphanViews: 0, orphanSubViews: 0, shared: 0, routes: 0,
      degenerate: ['no-page-bindings', 'no-navigation-links'],
    });
  });

  it('views and no routes: every view is not in the tree, nothing is made a page', () => {
    const g = buildNavMapGraph(model(['v:a', 'v:b', 's:x'], [['v:a', 'composes', 's:x']]));
    expect(g.nodes.filter((x) => x.kind === 'page')).toEqual([]);
    expect(g.summary).toMatchObject({ pages: 0, roots: 0, orphanViews: 2, orphanSubViews: 1, orphans: 3 });
    expect(g.edges).toEqual([]);
    expect(g.summary.degenerate).toEqual(['no-page-bindings', 'no-navigation-links']);
  });

  it('bound pages with no route hierarchy are a flat row of roots', () => {
    const g = buildNavMapGraph(model(['v:a', 'v:b', 'r:a', 'r:b'], [['r:a', 'maps-to', 'v:a'], ['r:b', 'maps-to', 'v:b']]));
    expect(g.summary).toMatchObject({ pages: 2, roots: 2 });
    expect(g.summary.degenerate).toEqual(['no-route-hierarchy', 'no-navigation-links']);
  });
});
