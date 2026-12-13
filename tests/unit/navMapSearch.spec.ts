/**
 * navMapSearch.spec.ts and navMapSummary — Find on the Navigation map and the summary strip's words (#736), over the
 * viewer's own modelled navigation (tests/fixtures/viewer-navigation.json).
 */
import { describe, it, expect } from 'vitest';
import { buildNavMapGraph } from '@/apps/embedded/data/navMap/navMapGraph';
import { navMapSearch, NO_NAV_MAP_SEARCH } from '@/apps/embedded/data/navMap/navMapSearch';
import { degenerateNotes, summaryChips } from '@/apps/embedded/data/navMap/navMapSummary';
import type { ModelLink, ModelNode } from '@/apps/embedded/data/useModel';
import viewerNavigation from '../fixtures/viewer-navigation.json';

const model = viewerNavigation as unknown as { nodes: ModelNode[]; links: ModelLink[] };
const graph = buildNavMapGraph(model);
const nameOf = (id: string) => graph.nodes.find((n) => n.id === id)!.label;

describe('navMapSearch', () => {
  it('searches nothing for a blank query', () => {
    expect(navMapSearch(graph, '')).toBe(NO_NAV_MAP_SEARCH);
    expect(navMapSearch(graph, '   ').active).toBe(false);
  });

  it('finds a sub-view by name and says which page holds it, with the ranges to mark', () => {
    const r = navMapSearch(graph, 'heat map');
    expect(r.active).toBe(true);
    const names = [...r.matches.keys()].map(nameOf);
    expect(names).toContain('Coverage Heat Map');
    for (const id of r.expand) expect(nameOf(id)).toBe('Architecture View');
    expect(r.expand.size).toBe(1);
    const [id] = [...r.matches.keys()];
    expect(r.matches.get(id)!.length).toBeGreaterThan(0);
  });

  it('matches case-insensitively and by word start, as the topbar search does', () => {
    const lower = navMapSearch(graph, 'inbox');
    const upper = navMapSearch(graph, 'INBOX');
    expect([...lower.matches.keys()]).toEqual([...upper.matches.keys()]);
    expect([...lower.matches.keys()].map(nameOf)).toContain('Changeset Inbox');
  });

  it('matches a page itself without expanding anything for it', () => {
    const r = navMapSearch(graph, 'Schema View');
    expect([...r.matches.keys()].map(nameOf)).toContain('Schema View');
    expect(r.expand.has(graph.nodes.find((n) => n.label === 'Schema View' && n.kind === 'page')!.id)).toBe(false);
  });

  it('matches a node that is not in the tree, which has no page to expand', () => {
    const r = navMapSearch(graph, 'Topbar Search');
    const orphan = graph.nodes.find((n) => n.orphan && n.label === 'Topbar Search')!;
    expect(r.matches.has(orphan.id)).toBe(true);
    expect(r.expand.size).toBe(0);
  });

  it('marks every instance of a shared sub-view and expands each page that holds one', () => {
    const shared = graph.nodes.filter((n) => n.shared);
    expect(shared.length).toBeGreaterThan(1);
    const r = navMapSearch(graph, shared[0].label);
    const hits = shared.filter((n) => n.label === shared[0].label);
    for (const h of hits) {
      expect(r.matches.has(h.id)).toBe(true);
      expect(r.expand.has(h.pageId!)).toBe(true);
    }
  });

  it('finds nothing for a name that is not there', () => {
    const r = navMapSearch(graph, 'zzzzqx');
    expect(r.active).toBe(true);
    expect(r.matches.size).toBe(0);
    expect(r.expand.size).toBe(0);
  });
});

describe('navMapSummary', () => {
  it('states the counts the graph counted, in the strip order', () => {
    const chips = summaryChips(graph.summary);
    expect(chips.map((c) => c.key)).toEqual(['pages', 'roots', 'sub-views', 'orphans', 'shared', 'routes']);
    expect(chips.map((c) => c.count)).toEqual([
      graph.summary.pages,
      graph.summary.roots,
      graph.summary.subViews,
      graph.summary.orphans,
      graph.summary.shared,
      graph.summary.routes,
    ]);
  });

  it('says one, not "1 pages"', () => {
    const chips = summaryChips({ ...graph.summary, pages: 1, roots: 1, routes: 1 });
    expect(chips.find((c) => c.key === 'pages')!.label).toBe('page');
    expect(chips.find((c) => c.key === 'roots')!.label).toBe('root');
    expect(chips.find((c) => c.key === 'routes')!.label).toBe('route');
  });

  it('says nothing is wrong about a model that has a hierarchy and routes', () => {
    expect(graph.summary.degenerate).toEqual([]);
    expect(degenerateNotes(graph.summary)).toEqual([]);
  });

  it('reads a model with no route hierarchy as the flat row it is', () => {
    const flat = { ...graph.summary, pages: 3, roots: 3, degenerate: ['no-route-hierarchy' as const] };
    const [note] = degenerateNotes(flat);
    expect(note).toMatch(/No route aggregates another/);
    expect(note).toMatch(/3 pages are a flat row of roots/);
  });

  it('names each reason the model is thin, in the order they matter', () => {
    const notes = degenerateNotes({ ...graph.summary, pages: 0, degenerate: ['no-page-bindings', 'no-navigation-links'] });
    expect(notes).toHaveLength(2);
    expect(notes[0]).toMatch(/No view is bound to a route/);
    expect(notes[1]).toMatch(/No route navigates to another/);
  });

  it('on the real builder: a model with routes bound to views but no aggregation is degenerate', () => {
    const view = (id: string, name: string): ModelNode =>
      ({ id, spec_node_id: 'ux.view', type: 'view', layer_id: 'ux', name, description: '', attributes: {} }) as unknown as ModelNode;
    const route = (id: string, name: string): ModelNode =>
      ({ id, spec_node_id: 'navigation.route', type: 'route', layer_id: 'navigation', name, description: '', attributes: {} }) as unknown as ModelNode;
    const link = (id: string, source: string, target: string, type: string): ModelLink =>
      ({ id, source, target, type }) as unknown as ModelLink;
    const flat = buildNavMapGraph({
      nodes: [view('v1', 'One'), view('v2', 'Two'), route('r1', 'R1'), route('r2', 'R2')],
      links: [link('l1', 'r1', 'v1', 'maps-to'), link('l2', 'r2', 'v2', 'maps-to')],
    });
    expect(flat.summary.pages).toBe(2);
    expect(flat.summary.roots).toBe(2);
    expect(flat.summary.degenerate).toContain('no-route-hierarchy');
    expect(degenerateNotes(flat.summary).join(' ')).toMatch(/flat row of roots/);
  });
});
