/**
 * c4Layout — the geometry of one view, by the engine Heimdall's
 * `GraphCanvas layout="compound"` runs: boxes, the boundary and arrow routes. Geometry is asserted by its properties (inside, outside, no overlap),
 * not by coordinates, so a different engine can pass the same tests.
 */

import { describe, it, expect } from 'vitest';

import { buildC4Model } from '../../helpers/c4Mapped';
import { buildC4View } from '@/apps/embedded/data/c4/c4Views';
import { C4_BOUNDARY_ID, C4_CARD, c4BoundaryTitle, c4EdgeLabel, c4Graph, layoutC4View, type C4Box } from '@/apps/embedded/data/c4/c4Layout';
import { ref, sampleModel } from './fixture';

const { model, n } = sampleModel();
const c4 = buildC4Model(model);

const inside = (inner: C4Box, outer: C4Box) =>
  inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.width <= outer.x + outer.width && inner.y + inner.height <= outer.y + outer.height;
const overlap = (a: C4Box, b: C4Box) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

describe('c4 layout', () => {
  it('places every element inside its boundary, and everything else outside it', () => {
    const view = buildC4View(c4, 'component', ref(n.app));
    const layout = layoutC4View(view);

    expect(layout.boundary).not.toBeNull();
    for (const item of view.elements) {
      const box = layout.boxes.get(item.id)!;
      expect(box).toMatchObject({ width: C4_CARD.width, height: C4_CARD.height });
      if (item.inScope) expect(inside(box, layout.boundary!)).toBe(true);
      else expect(overlap(box, layout.boundary!)).toBe(false);
    }
    const boxes = [...layout.boxes.values()];
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) expect(overlap(boxes[i], boxes[j])).toBe(false);
    }
    expect(inside({ x: 0, y: 0, width: 0, height: 0 }, { x: 0, y: 0, width: layout.width, height: layout.height })).toBe(true);
  });

  it('routes one arrow per relationship, from box edge to box edge, with a label', () => {
    const view = buildC4View(c4, 'container');
    const layout = layoutC4View(view);
    expect(layout.edges.map((e) => e.id).sort()).toEqual(view.relationships.map((r) => r.id).sort());
    for (const edge of layout.edges) {
      expect(edge.points.length).toBeGreaterThanOrEqual(2);
      for (const p of edge.points) {
        expect(Number.isFinite(p.x) && Number.isFinite(p.y)).toBe(true);
        expect(p.x).toBeGreaterThanOrEqual(0);
        expect(p.x).toBeLessThanOrEqual(layout.width);
      }
      expect(edge.label).toBeDefined();
    }
  });

  it('draws a context diagram without a boundary', () => {
    const layout = layoutC4View(buildC4View(c4, 'context'));
    expect(layout.boundary).toBeNull();
    expect(layout.boxes.size).toBe(5);
  });

  it('lays out nothing for an empty view', () => {
    const view = { ...buildC4View(c4, 'context'), elements: [], relationships: [] };
    expect(layoutC4View(view)).toMatchObject({ width: 0, height: 0, boundary: null, edges: [] });
  });

  it('labels an arrow with its predicates and, past one link, a count', () => {
    expect(c4EdgeLabel(['uses'], 1)).toBe('uses');
    expect(c4EdgeLabel(['uses', 'depends-on'], 3)).toBe('uses, depends-on · 3');
    expect(c4EdgeLabel(['a', 'b', 'c'], 5)).toBe('a, b, … · 5');
  });

  it('is the canvas\'s graph: the boundary is a group of the in-scope cards, outside cards and arrows by id', () => {
    const view = buildC4View(c4, 'component', ref(n.app));
    const { nodes, edges } = c4Graph(view);
    const group = nodes.find((node) => node.id === C4_BOUNDARY_ID)!;
    expect(group.label).toBe(c4BoundaryTitle(view.scope!));
    expect(group.label).toBe('Viewer [Container]');
    for (const item of view.elements) {
      expect(nodes.find((node) => node.id === item.id)?.parentId).toBe(item.inScope ? C4_BOUNDARY_ID : undefined);
    }
    expect(edges.map((e) => e.id)).toEqual(view.relationships.map((r) => r.id));
    // A context diagram has no group at all.
    expect(c4Graph(buildC4View(c4, 'context')).nodes.some((node) => node.id === C4_BOUNDARY_ID)).toBe(false);
  });

  it('keeps every label inside the diagram', () => {
    const layout = layoutC4View(buildC4View(c4, 'container'));
    for (const edge of layout.edges) {
      const l = edge.label!;
      expect(l.x).toBeGreaterThanOrEqual(0);
      expect(l.y).toBeGreaterThanOrEqual(0);
      expect(l.x + l.width).toBeLessThanOrEqual(layout.width);
      expect(l.y + l.height).toBeLessThanOrEqual(layout.height);
    }
  });

  it('is pure: the same view lays out the same', () => {
    const view = buildC4View(c4, 'container');
    expect(layoutC4View(view)).toEqual(layoutC4View(view));
  });
});
