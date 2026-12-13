/**
 * navMapCanvasGraph.spec.ts and navMapTrigger — the Navigation map's canvas data (#732): `buildNavMapGraph`'s graph
 * as `GraphCanvas` draws it (orphans set aside, one page collapsed at a time, routes re-targeted to the page), and
 * what the modelled flow steps say triggers an edge. Over the viewer's own modelled navigation and small hand-built
 * models.
 */
import { describe, it, expect } from 'vitest';
import { buildNavMapGraph } from '@/apps/embedded/data/navMap/navMapGraph';
import { navMapCanvasGraph, ROUTE_DASH } from '@/apps/embedded/data/navMap/navMapCanvasGraph';
import { buildTriggerIndex, triggersOfEdge } from '@/apps/embedded/data/navMap/navMapTrigger';
import type { ModelLink, ModelNode } from '@/apps/embedded/data/useModel';
import viewerNavigation from '../fixtures/viewer-navigation.json';
import flow from '../fixtures/viewer-navigation-flow.json';

const model = viewerNavigation as unknown as { nodes: ModelNode[]; links: ModelLink[] };
const graph = buildNavMapGraph(model);
const page = (label: string) => graph.nodes.find((n) => n.kind === 'page' && n.label === label)!;

describe('navMapCanvasGraph', () => {
  const all = navMapCanvasGraph(graph, new Set());

  it('draws the pages and their sub-views, and sets the orphans aside', () => {
    expect(all.nodes.filter((n) => n.kind === 'page')).toHaveLength(6);
    expect(all.nodes.filter((n) => n.kind === 'sub-view')).toHaveLength(30);
    expect(all.orphans).toHaveLength(4);
    expect(all.nodes.some((n) => all.orphans.some((o) => o.id === n.id))).toBe(false);
    expect(all.pageIds.size).toBe(6);
  });

  it('carries every tree, fan and route edge, routes dashed', () => {
    const byRole = (r: string) => all.edges.filter((e) => e.role === r);
    expect(byRole('tree')).toHaveLength(4);
    expect(byRole('fan')).toHaveLength(30);
    expect(byRole('route')).toHaveLength(7);
    for (const e of byRole('route')) expect(e.strokeDash).toEqual(ROUTE_DASH);
    for (const e of [...byRole('tree'), ...byRole('fan')]) expect(e.strokeDash).toBeUndefined();
  });

  it('counts the views of each page', () => {
    expect(all.viewCount.get(page('Architecture View').id)).toBe(11);
  });

  it('collapsing a page hides its sub-views but not its child pages, and keeps its routes on the page', () => {
    const arch = page('Architecture View');
    const some = navMapCanvasGraph(graph, new Set([arch.id]));
    expect(some.nodes).toHaveLength(36 - 11);
    expect(some.nodes.filter((n) => n.kind === 'page')).toHaveLength(6);
    expect(some.edges.filter((e) => e.role === 'route')).toHaveLength(7);
    const shell = page('Checkout Shell View');
    const collapseShell = navMapCanvasGraph(graph, new Set([shell.id]));
    expect(collapseShell.nodes.filter((n) => n.kind === 'page')).toHaveLength(6);
    // Every edge still joins two drawn nodes, and none joins a node to itself.
    for (const g of [some, collapseShell]) {
      const ids = new Set(g.nodes.map((n) => n.id));
      for (const e of g.edges) {
        expect(ids.has(e.sourceId) && ids.has(e.targetId)).toBe(true);
        expect(e.sourceId).not.toBe(e.targetId);
      }
    }
  });

  it('labels a route edge with what the caller says triggers it', () => {
    const labelled = navMapCanvasGraph(graph, new Set(), (id) => (id.includes('>') ? 'a step' : undefined));
    expect(labelled.edges.filter((e) => e.role === 'route').every((e) => e.label === 'a step')).toBe(true);
    expect(labelled.edges.filter((e) => e.role !== 'route').every((e) => e.label === undefined)).toBe(true);
  });

  it('is the same drawing every time', () => {
    expect(navMapCanvasGraph(graph, new Set())).toEqual(all);
  });
});

describe('navMapTrigger', () => {
  const trigger = buildTriggerIndex({
    nodes: [...model.nodes, ...(flow.nodes as unknown as ModelNode[])],
    links: [...model.links, ...(flow.links as unknown as ModelLink[])],
  } as never);
  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  const routeEdge = (from: string, to: string) =>
    graph.edges.find((e) => e.role === 'route' && byId.get(e.source)!.label === from && byId.get(e.target)!.label === to)!;
  const triggers = (e: (typeof graph.edges)[number]) => triggersOfEdge(trigger, e, byId.get(e.source)!, byId.get(e.target)!);

  it('names the flow steps that navigate to the route a navigation route arrives at', () => {
    const e = routeEdge('Checkout Picker View', 'Checkout Shell View');
    const t = triggers(e);
    expect(t.length).toBeGreaterThan(1);
    expect(t.map((x) => x.step.name)).toContain('Architecture Entry Step');
    // In sequence order.
    const seq = t.map((x) => Number(x.step.attributes?.sequence ?? Infinity));
    expect([...seq].sort((a, b) => a - b)).toEqual(seq);
  });

  it('a one-step navigation has that one step', () => {
    const t = triggers(routeEdge('Checkout Shell View', 'Checkout Picker View'));
    expect(t.map((x) => x.step.name)).toEqual(['Picker Entry Step']);
  });

  it('says nothing for a navigation no flow step is modelled for', () => {
    expect(triggers(routeEdge('Architecture View', 'Changesets View'))).toEqual([]);
    expect(triggers(routeEdge('Model View', 'Schema View'))).toEqual([]);
  });

  it('keeps only the steps that happen on the route the edge leaves from, when there are some', () => {
    const synth = (stepsOn: string[]) => {
      const n = (id: string, spec: string, extra: Partial<ModelNode> = {}) =>
        ({ id, spec_node_id: spec, type: spec.split('.')[1], layer_id: spec.split('.')[0], name: id, attributes: {}, ...extra }) as ModelNode;
      const nodes = [
        n('navigation.route.r-a', 'navigation.route', { name: 'R A' }),
        n('navigation.route.r-b', 'navigation.route', { name: 'R B' }),
        ...stepsOn.map((on, i) => n(`s${i}`, 'navigation.flowstep', { name: `Step ${i}`, attributes: { route: on, sequence: i } })),
      ];
      const links = stepsOn.map(
        (_, i) => ({ id: `l${i}`, source: `s${i}`, target: 'navigation.route.r-b', type: 'navigates-to' }) as ModelLink,
      );
      links.push({ id: 'nav', source: 'navigation.route.r-a', target: 'navigation.route.r-b', type: 'navigates-to' } as ModelLink);
      return { index: buildTriggerIndex({ nodes, links } as never), link: 'nav' };
    };
    const edge = { role: 'route' as const, linkIds: ['nav'] };
    const from = { routeIds: ['navigation.route.r-a'] };
    const to = { modelId: 'x' };
    const mixed = synth(['r-a', 'r-b', 'r-a']);
    const m = triggersOfEdge(mixed.index, edge as never, from as never, to as never);
    expect(m.map((x) => x.step.name)).toEqual(['Step 0', 'Step 2']);
    expect(m.every((x) => x.fromHere)).toBe(true);
    const none = synth(['r-b', 'r-b']);
    const n = triggersOfEdge(none.index, edge as never, from as never, to as never);
    expect(n.map((x) => x.step.name)).toEqual(['Step 0', 'Step 1']);
    expect(n.some((x) => x.fromHere)).toBe(false);
  });
});
