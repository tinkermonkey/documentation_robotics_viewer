/**
 * DynamicDiagram — draws one scenario of the C4 Dynamic diagram on Heimdall's
 * `GraphCanvas`: each participant (a person, a container, an external system)
 * is the Container diagram's card, in a row, and each step is a numbered,
 * labelled arrow that runs along its own lane under the row (`dynamicLayout.ts`:
 * two steps on one pair are two arrows, a later step is lower).
 *
 * The canvas owns pan, zoom, fit, the toolbar (zoom, fit, lock, fullscreen) and
 * background click; this file owns what is Dynamic's: the cards, the arrows'
 * geometry (the canvas is told where each card is, `layout="manual"`, and each
 * arrow is drawn along the route the layout gives), selection and the keyboard.
 * The cards are one Tab stop (roving focus): arrow keys move to the nearest
 * card, Enter or Space selects, Escape clears. Steps are reached by keyboard
 * from the Steps list under the diagram (and from a card's details); the SVG is
 * decorative and the arrows are listed as text too.
 *
 * Viewport history (#619): GraphCanvas's own `onViewportDwell`,
 * `onViewportNavigate`, `initialViewport` and `viewportRef`, passed through.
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
import {
  DYNAMIC_CARD,
  DYNAMIC_EDGE_LABEL_MAX_WIDTH,
  DYNAMIC_EXTENT_ID,
  dynamicGraph,
  routePath,
  type DynamicLayout,
} from '../data/c4/dynamicLayout';
import { dynamicArrowLabel, dynamicKindLine, type DynamicParticipant, type DynamicView } from '../data/c4/dynamicViews';
import { nearestCard, C4_DWELL_MS } from './C4Diagram';

export interface DynamicDiagramProps {
  view: DynamicView;
  layout: DynamicLayout;
  /** A participant's id or a step's id (`step:3`). */
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  /** Move focus to the diagram's tab-stop card once it is drawn, then call `onFocused`. */
  takeFocus?: boolean;
  onFocused?: () => void;
  initialViewport?: GraphViewport;
  viewportRef?: Ref<GraphViewportHandle>;
  onViewportDwell?: (viewport: GraphViewportSnapshot) => void;
  onViewportNavigate?: (viewport: GraphViewportSnapshot, cause: GraphViewportCause) => void;
  fullscreenContainerRef?: React.RefObject<HTMLElement | null>;
}

const MIN_ZOOM = 0.02;
const MAX_ZOOM = 2;
const FIT_PADDING = 32;

const KIND_ICONS: Partial<Record<C4Kind, IconName>> = {
  person: 'user',
  'external-system': 'share',
};

type Direction = 'up' | 'down' | 'left' | 'right';
const ARROW_KEYS: Record<string, Direction> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };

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
  participant: DynamicParticipant;
  selected: boolean;
  tabStop: boolean;
  setRef: (el: HTMLDivElement | null) => void;
  onSelectToggle: () => void;
  onFocus: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}

/** One participant: the Container diagram's card (kind band, name, kind line, description) at the layout's fixed size. */
function DynamicCard({ participant, selected, tabStop, setRef, onSelectToggle, onFocus, onKeyDown }: CardProps) {
  const inCanvas = useInCanvas();
  const { element } = participant;
  if (!inCanvas) return <div style={{ width: DYNAMIC_CARD.width, height: DYNAMIC_CARD.height }} />;
  const line = dynamicKindLine(element);
  const steps = participant.outgoing.length + participant.incoming.length;
  const icon = element.shape === 'datastore' ? 'data' : KIND_ICONS[element.kind];
  return (
    <div
      className={['c4-card', `c4-card--${element.kind}`, element.shape === 'datastore' ? 'c4-card--datastore' : '', selected ? 'c4-card--selected' : '']
        .filter(Boolean)
        .join(' ')}
      style={{ width: DYNAMIC_CARD.width, height: DYNAMIC_CARD.height }}
      data-no-drag
      data-testid="dynamic-card"
      data-c4-id={participant.id}
      data-kind={element.kind}
    >
      <GraphNodeCard
        ref={setRef}
        className="c4-card__main"
        title={element.name}
        subtitle={line}
        body={element.description || undefined}
        width={DYNAMIC_CARD.width}
        style={{ height: DYNAMIC_CARD.height }}
        selected={selected}
        role="button"
        tabIndex={tabStop ? 0 : -1}
        aria-pressed={selected}
        aria-label={`${element.name}, ${line}, ${steps} ${steps === 1 ? 'step' : 'steps'} in this scenario`}
        onClick={(e) => {
          if (e.detail > 1) return;
          onSelectToggle();
        }}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
      />
      {icon && (
        <span className="c4-card__icon" aria-hidden="true">
          <Icon name={icon} size={13} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}

export function DynamicDiagram({
  view,
  layout,
  selectedId,
  onSelect,
  takeFocus,
  onFocused,
  initialViewport,
  viewportRef,
  onViewportDwell,
  onViewportNavigate,
  fullscreenContainerRef,
}: DynamicDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLDivElement>());
  const participantOf = useMemo(() => new Map(view.participants.map((p) => [p.id, p])), [view.participants]);
  const arrowOf = useMemo(() => new Map(view.arrows.map((a) => [a.id, a])), [view.arrows]);
  const nameOf = useCallback((id: string) => participantOf.get(id)?.element.name ?? id, [participantOf]);
  const routeOf = useMemo(() => new Map(layout.edges.map((e) => [e.id, e])), [layout.edges]);

  // Roving focus over the cards: the selected one, else the last focused, else the first.
  const [focusId, setFocusId] = useState<string | null>(null);
  const ids = useMemo(() => view.participants.map((p) => p.id), [view.participants]);
  const tabStop = (selectedId && ids.includes(selectedId) ? selectedId : null) ?? (focusId && ids.includes(focusId) ? focusId : null) ?? ids[0] ?? null;
  useEffect(() => {
    if (focusId && !ids.includes(focusId)) setFocusId(null);
  }, [focusId, ids]);

  useEffect(() => {
    if (!takeFocus) return;
    const card = tabStop ? cardRefs.current.get(tabStop) : undefined;
    (card ?? containerRef.current?.querySelector<HTMLElement>('.graph-canvas'))?.focus({ preventScroll: true });
    onFocused?.();
  }, [takeFocus, tabStop, layout, onFocused]);

  const onCardKeyDown = (e: React.KeyboardEvent<HTMLElement>, id: string) => {
    const direction = ARROW_KEYS[e.key];
    if (direction) {
      e.preventDefault();
      e.stopPropagation(); // the canvas pans on arrow keys; a focused card moves focus instead
      const next = nearestCard(layout, id, direction);
      if (next) {
        setFocusId(next);
        cardRefs.current.get(next)?.focus();
      }
      return;
    }
    if (e.key === 'Escape' && selectedId) {
      e.stopPropagation();
      onSelect(null);
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      onSelect(id === selectedId ? null : id);
    }
  };

  // The graph the canvas places: the view only, never the selection (a selection re-draws, it never re-runs the layout).
  const graph = useMemo(() => dynamicGraph(view, layout), [view, layout]);
  const nodes = useMemo<GraphNodeData[]>(() => graph.nodes, [graph]);
  const edges = useMemo<GraphEdgeData[]>(() => graph.edges, [graph]);

  const selectedArrow = selectedId ? arrowOf.get(selectedId) : undefined;
  const touchesSelection = useCallback(
    (id: string, sourceId: string, targetId: string) => !!selectedId && (id === selectedId || sourceId === selectedId || targetId === selectedId),
    [selectedId],
  );

  const renderEdge = useCallback(
    (edge: GraphEdgeData, geometry: EdgeGeometry) => {
      const arrow = arrowOf.get(edge.id);
      const route = routeOf.get(edge.id);
      if (!arrow || !route) return null;
      const hot = touchesSelection(arrow.id, arrow.sourceId, arrow.targetId);
      const color = hot ? 'rgb(var(--accent-primary))' : undefined;
      const style = (color ? { '--graph-edge': color, '--graph-edge-strong': color } : {}) as React.CSSProperties;
      const mid = route.label ? { x: route.label.x + route.label.width / 2, y: route.label.y + route.label.height / 2 } : geometry.mid;
      return (
        <g
          className={['c4-diagram__edge', 'dynamic-edge', hot ? 'c4-diagram__edge--hot' : ''].filter(Boolean).join(' ')}
          style={style}
          data-testid="dynamic-edge"
          data-sequence={arrow.sequence}
        >
          <GraphEdgeShape
            id={edge.id}
            d={routePath(route.points)}
            mid={mid}
            label={edge.label}
            labelMaxWidth={DYNAMIC_EDGE_LABEL_MAX_WIDTH}
            variant="default"
            onSelect={(id) => onSelect(id === selectedId ? null : id)}
          />
        </g>
      );
    },
    [arrowOf, routeOf, touchesSelection, onSelect, selectedId],
  );

  const renderNode = useCallback(
    (node: GraphNodeData, selected: boolean) => {
      if (node.id === DYNAMIC_EXTENT_ID) {
        return <div style={{ width: Math.max(1, layout.width - 48), height: 1, pointerEvents: 'none' }} aria-hidden="true" data-no-drag data-testid="dynamic-extent" />;
      }
      const participant = participantOf.get(node.id);
      if (!participant) return null;
      return (
        <DynamicCard
          participant={participant}
          selected={selected}
          tabStop={participant.id === tabStop}
          setRef={(el) => {
            if (el) cardRefs.current.set(participant.id, el);
            else cardRefs.current.delete(participant.id);
          }}
          onSelectToggle={() => onSelect(participant.id === selectedId ? null : participant.id)}
          onFocus={() => setFocusId(participant.id)}
          onKeyDown={(e) => onCardKeyDown(e, participant.id)}
        />
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [participantOf, tabStop, selectedId, onSelect, layout],
  );

  return (
    <div ref={containerRef} className="c4-diagram dynamic-diagram" data-testid="dynamic-diagram" data-scenario={view.scenario.id}>
      <GraphCanvas
        className="c4-diagram__canvas"
        aria-label={`Dynamic diagram of ${view.scenario.name}: ${view.arrows.length} numbered steps between ${view.participants.length} participants. Drag to pan, scroll to zoom.`}
        layout="manual"
        nodes={nodes}
        edges={edges}
        selectedNodeId={selectedId && participantOf.has(selectedId) ? selectedId : undefined}
        selectedEdgeId={selectedArrow ? selectedArrow.id : undefined}
        renderNode={renderNode}
        renderEdge={renderEdge}
        edgeLabelMaxWidth={DYNAMIC_EDGE_LABEL_MAX_WIDTH}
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

      {/* The steps, as text: the SVG above is decorative. */}
      <ol className="heimdall-visually-hidden" aria-label="Steps in this scenario" data-testid="dynamic-arrow-list">
        {view.arrows.map((a) => (
          <li key={a.id} value={a.sequence}>
            {`${nameOf(a.sourceId)} to ${nameOf(a.targetId)}: ${a.label || dynamicArrowLabel(a)}`}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default DynamicDiagram;
