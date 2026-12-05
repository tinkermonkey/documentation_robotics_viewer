/**
 * C4Diagram — draws one C4 view on Heimdall's `GraphCanvas layout="compound"`:
 * the scope's boundary is a group (a labelled rectangle around the boxes in
 * scope), each person, system, container or component is a `GraphNodeCard`,
 * and the arrows are the canvas's orthogonal routes with wrapped labels.
 *
 * The canvas owns the geometry, pan, zoom, fit, toolbar (zoom, fit, lock,
 * fullscreen) and background click; this file owns what is C4's: the cards'
 * marks, the arrows' marks, selection, drill-in and the keyboard. `C4Layout`
 * (`data/c4/c4Layout.ts`) is the same geometry computed without the canvas, for
 * the keyboard's "nearest card" and the export.
 *
 * Keyboard: the cards are one Tab stop (roving focus). Arrow keys move to the
 * nearest card in that direction, Enter opens a card that has parts (and
 * selects one that has none), Space selects, Escape clears the selection. The
 * arrows are listed as text for assistive technology; the SVG is decorative.
 *
 * With a changeset overlay (`overlay`), each changed card and arrow carries a
 * mark: the op outline of `opStyles.ts` (a colour AND a line style) plus a
 * text chip with a glyph, and its status in its accessible name and in the
 * arrow list, so a mark never reads by colour alone. Removed boxes and arrows
 * are ghosts (dimmed, dotted, never drillable); a box whose parts changed
 * carries a "3 changes inside" chip; a moved box says where it came from.
 *
 * With a plan comparison (`comparison`) the same slots carry the plan
 * verification's verdict instead (`verdictStyles.ts`): an outline, a glyph
 * and words per card and arrow, and a box with marked parts says what is
 * inside. The two never show at once.
 *
 * Viewport history (#619): GraphCanvas's own `onViewportDwell`,
 * `onViewportNavigate`, `initialViewport` and `viewportRef`, passed through
 * (`useViewportHistory` drives them). Coordinates are world (layout) coordinates.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type Ref } from 'react';
import {
  GraphCanvas,
  GraphEdgeShape,
  GraphNodeCard,
  Icon,
  useGraphCanvas,
  type EdgeGeometry,
  type GraphEdgeData,
  type GraphNodeData,
  type GraphViewport,
  type GraphViewportCause,
  type GraphViewportHandle,
  type GraphViewportSnapshot,
  type IconName,
} from '@tinkermonkey/heimdall-ui';
import type { C4Kind } from '../data/c4/c4Model';
import type { C4View, C4ViewElement } from '../data/c4/c4Views';
import {
  C4_CARD,
  C4_EDGE_LABEL_MAX_WIDTH,
  C4_KIND_LABELS,
  c4EdgeLabel,
  c4Graph,
  c4MarkedEdgeLabel,
  type C4Layout,
} from '../data/c4/c4Layout';
import { cardMark as resolveCardMark, edgeMark as resolveEdgeMark, isGhost as isGhostIn } from './c4DiagramMarks';
import type { C4DiagramComparison, C4DiagramOverlay } from './c4DiagramMarks';

export type { C4DiagramComparison, C4DiagramOverlay } from './c4DiagramMarks';
export { C4_KIND_LABELS };

export interface C4DiagramProps {
  view: C4View;
  /** The view's geometry (`layoutC4View`), for the keyboard's nearest-card move. */
  layout: C4Layout;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  /** Open the diagram of an element that has parts. */
  onDrill: (id: string) => void;
  /**
   * Move focus to the diagram's tab-stop card once it is drawn, then call
   * `onFocused`. Set after a drill-in: the control that opened it is gone, and
   * focus would otherwise fall back to the page.
   */
  takeFocus?: boolean;
  onFocused?: () => void;
  /** A changeset laid over the diagram: marks, ghosts and roll-ups. */
  overlay?: C4DiagramOverlay | null;
  /** A plan compared with what was built: verdict marks and roll-ups (instead of `overlay`). */
  comparison?: C4DiagramComparison | null;
  /** Applied after the first layout instead of the fit. Read once. Reports nothing. */
  initialViewport?: GraphViewport;
  /** Receives `{ setViewport, getViewport }`, as GraphCanvas's `viewportRef`. */
  viewportRef?: Ref<GraphViewportHandle>;
  /** The user's pan or zoom has been still for `C4_DWELL_MS`. */
  onViewportDwell?: (viewport: GraphViewportSnapshot) => void;
  /** The diagram moved itself: its mount fit, the Fit button, or a non-silent `setViewport`. */
  onViewportNavigate?: (viewport: GraphViewportSnapshot, cause: GraphViewportCause) => void;
  /** What the toolbar's Fullscreen puts fullscreen, so the drawer and chrome beside the diagram stay visible. */
  fullscreenContainerRef?: React.RefObject<HTMLElement | null>;
}

/** Stillness after a user pan or zoom before `onViewportDwell`. */
export const C4_DWELL_MS = 1500;

const KIND_ICONS: Partial<Record<C4Kind, IconName>> = {
  person: 'user',
  'external-system': 'share',
};

const MIN_ZOOM = 0.02;
const MAX_ZOOM = 2;
const FIT_PADDING = 32;

/** The line under a card's name: `Container: web app`. */
export function c4KindLine(item: C4ViewElement): string {
  const { kind, technology } = item.element;
  return technology ? `${C4_KIND_LABELS[kind]}: ${technology}` : C4_KIND_LABELS[kind];
}

type Direction = 'up' | 'down' | 'left' | 'right';
const ARROW_KEYS: Record<string, Direction> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
};

/** The card nearest to `fromId` in `direction`, by box centres, or null at the edge. */
export function nearestCard(layout: C4Layout, fromId: string, direction: Direction): string | null {
  const from = layout.boxes.get(fromId);
  if (!from) return null;
  const cx = from.x + from.width / 2;
  const cy = from.y + from.height / 2;
  let best: string | null = null;
  let bestScore = Infinity;
  for (const [id, box] of layout.boxes) {
    if (id === fromId) continue;
    const dx = box.x + box.width / 2 - cx;
    const dy = box.y + box.height / 2 - cy;
    const along = direction === 'left' ? -dx : direction === 'right' ? dx : direction === 'up' ? -dy : dy;
    const across = direction === 'left' || direction === 'right' ? Math.abs(dy) : Math.abs(dx);
    if (along <= 1) continue;
    const score = along + across * 2;
    if (score < bestScore) {
      best = id;
      bestScore = score;
    }
  }
  return best;
}

/** True inside a `GraphCanvas`. The canvas also renders every card once, off screen, to measure it. */
function useInCanvas(): boolean {
  try {
    useGraphCanvas();
    return true;
  } catch {
    return false;
  }
}

interface CardProps {
  item: C4ViewElement;
  selected: boolean;
  ghost: boolean;
  drillable: boolean;
  tabStop: boolean;
  mark: ReturnType<typeof resolveCardMark>;
  comparing: boolean;
  setRef: (el: HTMLDivElement | null) => void;
  onSelectToggle: () => void;
  onDrill: () => void;
  onFocus: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}

/**
 * One box: a Heimdall `GraphNodeCard` (name, kind line, description) at the
 * layout's fixed size, with the marks, the part count and the icon laid over it.
 * Rendered once in the canvas and once off screen to measure: that copy is an
 * empty box of the same size, so the diagram holds each card (and test id) once.
 */
function C4Card({ item, selected, ghost, drillable, tabStop, mark: resolved, comparing, setRef, onSelectToggle, onDrill, onFocus, onKeyDown }: CardProps) {
  const inCanvas = useInCanvas();
  const { element } = item;
  if (!inCanvas) return <div style={{ width: C4_CARD.width, height: C4_CARD.height }} />;

  const icon = element.shape === 'datastore' ? 'data' : KIND_ICONS[element.kind];
  const parts = drillable ? `, ${item.childCount} ${item.childCount === 1 ? 'part' : 'parts'}, Enter opens it` : '';
  const { mark, words, inside, insideMark } = resolved;
  const status = words.length > 0 ? `, ${words.join(', ')}` : '';
  const classes = [
    'c4-card',
    `c4-card--${element.kind}`,
    element.shape === 'datastore' ? 'c4-card--datastore' : '',
    item.inScope ? '' : 'c4-card--outside',
    selected ? 'c4-card--selected' : '',
    ghost ? 'c4-card--ghost' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div
      className={classes}
      style={{ width: C4_CARD.width, height: C4_CARD.height }}
      data-no-drag
      data-testid="c4-card"
      data-c4-id={item.id}
      data-kind={element.kind}
      data-status={mark?.status}
    >
      {mark?.outline && (
        <span className="c4-card__mark" style={{ border: mark.outline }} aria-hidden="true" data-testid="c4-card-mark" />
      )}
      <GraphNodeCard
        ref={setRef}
        className="c4-card__main"
        title={element.name}
        subtitle={c4KindLine(item)}
        body={element.description || undefined}
        width={C4_CARD.width}
        style={{ height: C4_CARD.height }}
        selected={selected}
        role="button"
        tabIndex={tabStop ? 0 : -1}
        aria-pressed={selected}
        aria-label={`${element.name}, ${c4KindLine(item)}${status}${parts}`}
        onClick={(e) => {
          // A double-click's second click would undo its first: the
          // double-click is one step (it opens the box, see onDoubleClick).
          if (e.detail > 1) return;
          onSelectToggle();
        }}
        onDoubleClick={() => drillable && onDrill()}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
      />
      {icon && (
        <span className="c4-card__icon" aria-hidden="true">
          <Icon name={icon} size={13} aria-hidden="true" />
        </span>
      )}
      {mark && (mark.outline || comparing) && (
        <span
          className="c4-card__status"
          style={mark.token ? { borderColor: `rgb(var(${mark.token}))` } : undefined}
          title={words[0]}
          aria-hidden="true"
          data-testid="c4-card-status"
        >
          <span className="c4-card__status-words">
            <span className="c4-card__glyph">{mark.glyph}</span> {mark.chip}
          </span>
          {mark.count && (
            <>
              {' '}
              <span className="c4-card__status-count">· {mark.count}</span>
            </>
          )}
        </span>
      )}
      {inside && (
        <span
          className="c4-card__rollup"
          style={
            insideMark?.token
              ? { borderColor: `rgb(var(${insideMark.token}))`, borderStyle: insideMark.style ?? 'solid' }
              : undefined
          }
          aria-hidden="true"
          data-testid="c4-card-rollup"
        >
          {insideMark?.ops.map((o) => (
            <span key={o.glyph} className="c4-card__rollup-op" data-testid="c4-card-rollup-op">
              <span className="c4-card__rollup-swatch" style={{ background: `rgb(var(${o.token}))` }} />
              {o.glyph}
            </span>
          ))}
          {insideMark?.ops.length ? <span className="c4-card__rollup-sep">·</span> : null}
          {inside}
        </span>
      )}
      {drillable && (
        <button
          type="button"
          className="c4-card__drill"
          tabIndex={-1}
          aria-label={`Open ${element.name}: ${item.childCount} ${item.childCount === 1 ? 'part' : 'parts'}`}
          title={`Open: ${item.childCount} ${item.childCount === 1 ? 'part' : 'parts'}`}
          onClick={onDrill}
          data-testid="c4-card-drill"
        >
          <span aria-hidden="true">{item.childCount}</span>
          <Icon name="chevronRight" size={12} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function C4Diagram({
  view,
  layout,
  selectedId,
  onSelect,
  onDrill,
  takeFocus,
  onFocused,
  overlay: overlayProp,
  comparison,
  initialViewport,
  viewportRef,
  onViewportDwell,
  onViewportNavigate,
  fullscreenContainerRef,
}: C4DiagramProps) {
  const overlay = comparison ? null : overlayProp;
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLDivElement>());

  // Roving focus: the selected card, else the last focused, else the first.
  const [focusId, setFocusId] = useState<string | null>(null);
  const ids = useMemo(() => view.elements.map((e) => e.id), [view.elements]);
  const tabStop = (selectedId && ids.includes(selectedId) ? selectedId : null) ?? (focusId && ids.includes(focusId) ? focusId : null) ?? ids[0] ?? null;
  useEffect(() => {
    if (focusId && !ids.includes(focusId)) setFocusId(null);
  }, [focusId, ids]);

  // After a drill-in, focus the new diagram (its cards are rendered by now).
  useEffect(() => {
    if (!takeFocus) return;
    const card = tabStop ? cardRefs.current.get(tabStop) : undefined;
    (card ?? containerRef.current?.querySelector<HTMLElement>('.graph-canvas'))?.focus({ preventScroll: true });
    onFocused?.();
  }, [takeFocus, tabStop, layout, onFocused]);

  const marks = useMemo(() => ({ overlay, comparison }), [overlay, comparison]);
  const isGhost = (id: string) => isGhostIn(marks, id);
  const canDrill = (item: C4ViewElement) => item.drillable && !isGhost(item.id);

  const onCardKeyDown = (e: React.KeyboardEvent<HTMLElement>, item: C4ViewElement) => {
    const direction = ARROW_KEYS[e.key];
    if (direction) {
      e.preventDefault();
      e.stopPropagation(); // the canvas pans on arrow keys; a focused card moves focus instead
      const next = nearestCard(layout, item.id, direction);
      if (next) {
        setFocusId(next);
        cardRefs.current.get(next)?.focus();
      }
      return;
    }
    if (e.key === 'Enter' && canDrill(item)) {
      e.preventDefault();
      e.stopPropagation();
      onDrill(item.id);
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      onSelect(item.id === selectedId ? null : item.id);
      return;
    }
    if (e.key === 'Escape' && selectedId) {
      e.stopPropagation();
      onSelect(null);
    }
  };

  const nameOf = useMemo(() => new Map(view.elements.map((e) => [e.id, e.element.name])), [view.elements]);
  const relationshipOf = useMemo(() => new Map(view.relationships.map((r) => [r.id, r])), [view.relationships]);
  const itemOf = useMemo(() => new Map(view.elements.map((e) => [e.id, e])), [view.elements]);

  const edgeMark = useCallback((relId: string) => resolveEdgeMark(marks, relId), [marks]);

  // The graph the canvas lays out. It depends on the view and the marks only,
  // never on the selection: a selection re-draws, it never re-runs the layout.
  const nodes = useMemo<GraphNodeData[]>(() => c4Graph(view).nodes, [view]);
  const edges = useMemo<GraphEdgeData[]>(
    () =>
      c4Graph(view).edges.map((edge) => {
        const rel = relationshipOf.get(edge.id);
        const mark = edgeMark(edge.id);
        const text = rel ? c4MarkedEdgeLabel(c4EdgeLabel(rel.labels, rel.count), mark?.glyph, mark?.count) : '';
        return { ...edge, label: text || undefined };
      }),
    [view, relationshipOf, edgeMark],
  );

  const touchesSelection = useCallback(
    (sourceId: string, targetId: string) => !!selectedId && (sourceId === selectedId || targetId === selectedId),
    [selectedId],
  );

  const renderEdge = useCallback(
    (edge: GraphEdgeData, geometry: EdgeGeometry) => {
      const rel = relationshipOf.get(edge.id);
      if (!rel) return null;
      const hot = touchesSelection(rel.sourceId, rel.targetId);
      const mark = edgeMark(rel.id);
      const classes = [
        'c4-diagram__edge',
        hot ? 'c4-diagram__edge--hot' : '',
        mark ? `c4-diagram__edge--${mark.status}` : '',
      ]
        .filter(Boolean)
        .join(' ');
      // The line and its arrowhead read these (Heimdall's `--graph-edge`, `--graph-edge-strong`).
      const color = hot ? 'rgb(var(--accent-primary))' : mark?.token ? `rgb(var(${mark.token}))` : undefined;
      const style = {
        ...(color ? { '--graph-edge': color, '--graph-edge-strong': color } : {}),
        ...(mark?.dash ? { '--c4-edge-dash': mark.dash } : {}),
      } as React.CSSProperties;
      return (
        <g className={classes} style={style} data-testid="c4-edge" data-status={mark?.status}>
          {mark && <title>{`${c4EdgeLabel(rel.labels, rel.count)}: ${mark.words[0]}`}</title>}
          <GraphEdgeShape
            id={edge.id}
            d={geometry.path}
            mid={geometry.labelPos}
            label={edge.label}
            labelMaxWidth={C4_EDGE_LABEL_MAX_WIDTH}
            labelHidden={geometry.labelHidden ? 'no-room' : undefined}
            variant="default"
          />
        </g>
      );
    },
    [relationshipOf, touchesSelection, edgeMark],
  );

  const renderNode = useCallback(
    (node: GraphNodeData, selected: boolean) => {
      const item = itemOf.get(node.id);
      if (!item) return null;
      return (
        <C4Card
          item={item}
          selected={selected}
          ghost={isGhostIn(marks, item.id)}
          drillable={canDrill(item)}
          tabStop={item.id === tabStop}
          mark={resolveCardMark(marks, item.id)}
          comparing={!!comparison}
          setRef={(el) => {
            if (el) cardRefs.current.set(item.id, el);
            else cardRefs.current.delete(item.id);
          }}
          onSelectToggle={() => onSelect(item.id === selectedId ? null : item.id)}
          onDrill={() => onDrill(item.id)}
          onFocus={() => setFocusId(item.id)}
          onKeyDown={(e) => onCardKeyDown(e, item)}
        />
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [itemOf, marks, comparison, tabStop, selectedId, onSelect, onDrill, layout],
  );

  const diagramName =
    view.level === 'context'
      ? 'System context diagram'
      : `${view.level === 'container' ? 'Container' : 'Component'} diagram of ${view.scope?.name ?? 'the system'}`;

  return (
    <div ref={containerRef} className="c4-diagram" data-testid="c4-diagram" data-level={view.level}>
      <GraphCanvas
        className="c4-diagram__canvas"
        aria-label={`${diagramName}. Drag to pan, scroll to zoom.`}
        layout="compound"
        nodes={nodes}
        edges={edges}
        selectedNodeId={selectedId ?? undefined}
        renderNode={renderNode}
        renderEdge={renderEdge}
        edgeLabelMaxWidth={C4_EDGE_LABEL_MAX_WIDTH}
        fitView
        fitPadding={FIT_PADDING}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        onBackgroundClick={() => selectedId && onSelect(null)}
        toolbarPosition="bottom-left"
        fullscreenContainerRef={fullscreenContainerRef}
        dwellMs={C4_DWELL_MS}
        initialViewport={initialViewport}
        viewportRef={viewportRef}
        onViewportDwell={onViewportDwell}
        onViewportNavigate={onViewportNavigate}
      />

      {/* The arrows, as text: the SVG above is decorative. */}
      <ul className="heimdall-visually-hidden" aria-label="Relationships on this diagram" data-testid="c4-relationship-list">
        {view.relationships.map((rel) => {
          const words = edgeMark(rel.id)?.words[0] ?? '';
          return (
            <li key={rel.id}>
              {nameOf.get(rel.sourceId)} {rel.labels.join(', ')} {nameOf.get(rel.targetId)}
              {rel.count > 1 ? ` (${rel.count} links)` : ''}
              {words ? ` — ${words}` : ''}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default C4Diagram;
