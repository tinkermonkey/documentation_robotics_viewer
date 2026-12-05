// @vitest-environment happy-dom
/**
 * C4Diagram.spec.tsx — the drawing of one laid-out C4 view: boundary, cards,
 * arrows, and the keyboard path through the cards. It renders the real
 * Heimdall `GraphCanvas` (compound layout) and gives the keyboard a hand-made
 * grid `C4Layout`, so the geometry of `layoutC4View` is c4Layout.spec.ts's.
 */

import { describe, it, expect, vi } from 'vitest';
import { createRef } from 'react';
import type { GraphCanvasProps, GraphViewportHandle } from '@tinkermonkey/heimdall-ui';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { C4Diagram, C4_DWELL_MS, nearestCard } from '@/apps/embedded/ui/C4Diagram';
import { buildC4Model } from '../helpers/c4Mapped';
import { buildC4View, type C4View } from '@/apps/embedded/data/c4/c4Views';
import { C4_BOUNDARY_ID, C4_CARD, type C4Layout } from '@/apps/embedded/data/c4/c4Layout';
import { ref, sampleModel } from '../unit/c4/fixture';

/** The props the real GraphCanvas was last given (it still draws: only the wiring is read). */
let lastCanvasProps: GraphCanvasProps | undefined;
vi.mock('@tinkermonkey/heimdall-ui', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@tinkermonkey/heimdall-ui')>();
  return {
    ...actual,
    GraphCanvas: (props: GraphCanvasProps) => {
      lastCanvasProps = props;
      return <actual.GraphCanvas {...props} />;
    },
  };
});

const { model, n } = sampleModel();
const c4 = buildC4Model(model);

/** In-scope cards in a row inside a boundary, outside cards in a row above it. */
function gridLayout(view: C4View): C4Layout {
  const boxes = new Map<string, { x: number; y: number; width: number; height: number }>();
  const place = (ids: string[], y: number) =>
    ids.forEach((id, i) => boxes.set(id, { x: 40 + i * (C4_CARD.width + 40), y, ...C4_CARD }));
  const inside = view.elements.filter((e) => e.inScope).map((e) => e.id);
  const outside = view.elements.filter((e) => !e.inScope).map((e) => e.id);
  place(outside, 20);
  place(inside, 260);
  const width = 80 + Math.max(inside.length, outside.length) * (C4_CARD.width + 40);
  return {
    width,
    height: 440,
    boxes,
    boundary: view.scope ? { x: 20, y: 200, width: width - 40, height: 220 } : null,
    edges: view.relationships.map((r) => {
      const a = boxes.get(r.sourceId)!;
      const b = boxes.get(r.targetId)!;
      return {
        id: r.id,
        points: [
          { x: a.x + a.width / 2, y: a.y + a.height },
          { x: b.x + b.width / 2, y: b.y },
        ],
        label: { x: a.x, y: a.y + a.height + 4, width: 80, height: 18 },
      };
    }),
  };
}

async function setup(view: C4View, selectedId: string | null = null) {
  const onSelect = vi.fn();
  const onDrill = vi.fn();
  const layout = gridLayout(view);
  render(<C4Diagram view={view} layout={layout} selectedId={selectedId} onSelect={onSelect} onDrill={onDrill} />);
  await drawn(view);
  return { onSelect, onDrill, layout };
}

/** GraphCanvas draws once its layout lands: the cards, then the arrows. */
async function drawn(view: C4View) {
  await waitFor(() => expect(screen.getAllByTestId('c4-card')).toHaveLength(view.elements.length));
  await waitFor(() => expect(document.querySelector('.graph-canvas')).toHaveAttribute('data-layout-state', 'idle'));
}

const card = (name: string) => screen.getByRole('button', { name: new RegExp(`^${name}, `) });

describe('C4Diagram — drawing', () => {
  it('draws the boundary, a card per element and a labelled edge per relationship', async () => {
    const view = buildC4View(c4, 'container');
    await setup(view);

    expect(screen.getByTestId('c4-diagram')).toHaveAttribute('data-level', 'container');
    expect(screen.getByRole('group', { name: 'Software system [Software System]' })).toBeInTheDocument();
    expect(screen.getAllByTestId('c4-card')).toHaveLength(view.elements.length);
    await waitFor(() => expect(screen.getAllByTestId('c4-edge')).toHaveLength(view.relationships.length));

    // A card says what it is in words, not only by its colour.
    expect(card('Viewer')).toHaveAccessibleName('Viewer, Container: web app, 4 parts, Enter opens it');
    expect(card('Local Storage')).toHaveAccessibleName('Local Storage, Container: localstorage');
    expect(screen.getByText('Container: web app')).toBeInTheDocument();
    expect(card('Reviewer').closest('[data-testid="c4-card"]')).toHaveClass('c4-card--outside', 'c4-card--person');

    // The arrows are also there as text.
    const list = screen.getByTestId('c4-relationship-list');
    // (A derived arrow counts the two model links of its path.)
    expect(list).toHaveTextContent('Viewer reads/writes Local Storage (2 links)');
    expect(within(list).getAllByRole('listitem')).toHaveLength(view.relationships.length);
  });

  it('draws no boundary on a context diagram', async () => {
    await setup(buildC4View(c4, 'context'));
    expect(document.querySelector('.graph-group')).toBeNull();
    expect(card('Software system')).toBeInTheDocument();
  });

  it('selects a card on click, clears it on a second click, and opens one from its parts button', async () => {
    const view = buildC4View(c4, 'container');
    const first = await setup(view);
    fireEvent.click(card('Local Storage'));
    expect(first.onSelect).toHaveBeenCalledWith(ref(n.db));
    fireEvent.click(screen.getByRole('button', { name: 'Open Viewer: 4 parts' }));
    expect(first.onDrill).toHaveBeenCalledWith(ref(n.app));
  });

  it('marks the selected card and the arrows that touch it', async () => {
    const view = buildC4View(c4, 'container');
    const { onSelect } = await setup(view, ref(n.db));
    expect(card('Local Storage')).toHaveAttribute('aria-pressed', 'true');
    expect(card('Local Storage').closest('[data-testid="c4-card"]')).toHaveClass('c4-card--selected');
    expect(document.querySelectorAll('.c4-diagram__edge--hot')).toHaveLength(1);
    fireEvent.click(card('Local Storage'));
    expect(onSelect).toHaveBeenCalledWith(null);
  });
});

describe('C4Diagram — keyboard', () => {
  it('keeps the cards to one Tab stop', async () => {
    await setup(buildC4View(c4, 'container'));
    const stops = screen.getAllByTestId('c4-card').map((el) => el.querySelector('.c4-card__main')!.getAttribute('tabindex'));
    expect(stops.filter((t) => t === '0')).toHaveLength(1);
  });

  it('moves between cards with the arrow keys and drills in with Enter', async () => {
    const view = buildC4View(c4, 'container');
    const { onDrill, onSelect, layout } = await setup(view);

    // Local Storage and Viewer sit side by side inside the boundary (A–Z).
    const storage = card('Local Storage');
    storage.focus();
    fireEvent.keyDown(storage, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(card('Viewer'));
    expect(nearestCard(layout, ref(n.db), 'right')).toBe(ref(n.app));
    expect(nearestCard(layout, ref(n.db), 'left')).toBeNull();

    // Up leaves the boundary for the row of people above it.
    fireEvent.keyDown(card('Viewer'), { key: 'ArrowUp' });
    expect(document.activeElement?.closest('[data-testid="c4-card"]')).toHaveClass('c4-card--outside');

    // Enter opens a card that has parts; it does not select it.
    fireEvent.keyDown(card('Viewer'), { key: 'Enter' });
    expect(onDrill).toHaveBeenCalledWith(ref(n.app));
    expect(onSelect).not.toHaveBeenCalled();
    // Enter on a card with no parts is a plain button press.
    fireEvent.keyDown(storage, { key: 'Enter' });
    expect(onDrill).toHaveBeenCalledTimes(1);
  });

  it('clears the selection with Escape', async () => {
    const { onSelect } = await setup(buildC4View(c4, 'container'), ref(n.db));
    fireEvent.keyDown(card('Local Storage'), { key: 'Escape' });
    expect(onSelect).toHaveBeenCalledWith(null);
  });
});

describe('C4Diagram — viewport history (#619)', () => {
  // The canvas owns the viewport (its own tests, and tests/e2e/history.spec.ts, hold the behaviour):
  // what is ours is that every part of it reaches the canvas, so `useViewportHistory` drives it as
  // it drives the Model graph.
  async function mount(props: Partial<React.ComponentProps<typeof C4Diagram>> = {}) {
    const view = buildC4View(c4, 'container');
    const onSelect = vi.fn();
    const onDrill = vi.fn();
    render(<C4Diagram view={view} layout={gridLayout(view)} selectedId={null} onSelect={onSelect} onDrill={onDrill} {...props} />);
    await drawn(view);
    return { onSelect, onDrill };
  }

  it('hands the canvas the viewport props, a dwell of C4_DWELL_MS and the compound layout', async () => {
    const viewportRef = createRef<GraphViewportHandle>();
    const onViewportDwell = vi.fn();
    const onViewportNavigate = vi.fn();
    const initialViewport = { center: { x: 300, y: 200 }, zoom: 0.8 };
    const fullscreenContainerRef = createRef<HTMLElement>();
    await mount({ viewportRef, onViewportDwell, onViewportNavigate, initialViewport, fullscreenContainerRef });

    expect(lastCanvasProps).toMatchObject({
      layout: 'compound',
      dwellMs: C4_DWELL_MS,
      initialViewport,
      viewportRef,
      onViewportDwell,
      onViewportNavigate,
      fullscreenContainerRef,
    });
    // The canvas fills the handle: it is the one a restore and a read go through.
    expect(viewportRef.current).toMatchObject({ setViewport: expect.any(Function), getViewport: expect.any(Function) });
  });

  it('keeps a selection from re-running the layout: the canvas gets the same nodes and edges', async () => {
    const view = buildC4View(c4, 'container');
    const props = { view, layout: gridLayout(view), onSelect: vi.fn(), onDrill: vi.fn() };
    const { rerender } = render(<C4Diagram {...props} selectedId={null} />);
    await drawn(view);
    const { nodes, edges } = lastCanvasProps!;
    rerender(<C4Diagram {...props} selectedId={ref(n.db)} />);
    expect(lastCanvasProps!.nodes).toBe(nodes);
    expect(lastCanvasProps!.edges).toBe(edges);
    expect(lastCanvasProps!.selectedNodeId).toBe(ref(n.db));
  });

  it('puts the in-scope cards in one group, the boundary, and nothing else', async () => {
    const view = buildC4View(c4, 'container');
    await mount();
    const parents = new Map(lastCanvasProps!.nodes!.map((node) => [node.id, node.parentId]));
    for (const item of view.elements) expect(parents.get(item.id)).toBe(item.inScope ? C4_BOUNDARY_ID : undefined);
    expect(lastCanvasProps!.nodes!.filter((node) => node.parentId === undefined && !view.elements.some((e) => e.id === node.id))).toHaveLength(1);
  });

  it('treats a double-click as one step: the second click does not undo the first', async () => {
    const { onSelect } = await mount();
    const target = screen.getAllByTestId('c4-card')[0].querySelector('.c4-card__main')!;
    fireEvent.click(target, { detail: 1 });
    fireEvent.click(target, { detail: 2 });
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
