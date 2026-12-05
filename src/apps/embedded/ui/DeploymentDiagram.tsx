/**
 * DeploymentDiagram — draws one environment's C4 Deployment diagram on
 * Heimdall's `GraphCanvas layout="compound"`: the environment is the outermost
 * group, a node that holds boxes is a group inside it (a labelled rectangle,
 * its header selectable), and an instance, an empty node or an infrastructure
 * node is a `GraphNodeCard`. Arrows are the canvas's orthogonal routes:
 * `connects` between nodes dashed and without a head (a path has no
 * direction), `uses` between instances with one.
 *
 * As `C4Diagram`, the canvas owns the geometry, pan, zoom, fit, toolbar (zoom,
 * fit, lock, fullscreen) and background click; this file owns what is
 * Deployment's: the cards, the selection and the keyboard. Cards and groups
 * are one Tab stop between them (roving focus): arrow keys move to the nearest
 * card or group header, Enter or Space selects, Escape clears. A group is
 * reached through Heimdall's group strip (`groupTabStopId`, `onGroupKeyDown`,
 * `groupsRef`); the arrows are listed as text for assistive technology (the
 * SVG is decorative).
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
  type GraphGroupsHandle,
  type GraphNodeData,
  type GraphViewport,
  type GraphViewportCause,
  type GraphViewportHandle,
  type GraphViewportSnapshot,
} from '@tinkermonkey/heimdall-ui';
import { C4_EDGE_LABEL_MAX_WIDTH, type C4Box } from '../data/c4/c4Layout';
import { DEPLOYMENT_CARD, deploymentGraph, type DeploymentLayout } from '../data/c4/deploymentLayout';
import { deploymentKindLine, type DeploymentView, type DeploymentViewItem } from '../data/c4/deploymentViews';
import { nearestCard, C4_DWELL_MS } from './C4Diagram';

export interface DeploymentDiagramProps {
  view: DeploymentView;
  layout: DeploymentLayout;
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
/** Height of a group's header strip, for arrow-key distances (the canvas draws it at about this). */
const GROUP_STRIP = 32;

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
  item: DeploymentViewItem;
  selected: boolean;
  tabStop: boolean;
  setRef: (el: HTMLDivElement | null) => void;
  onSelectToggle: () => void;
  onFocus: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}

/** One card: an instance, an empty node or an infrastructure node, at the layout's fixed size. */
function DeploymentCard({ item, selected, tabStop, setRef, onSelectToggle, onFocus, onKeyDown }: CardProps) {
  const inCanvas = useInCanvas();
  const { element } = item;
  if (!inCanvas) return <div style={{ width: DEPLOYMENT_CARD.width, height: DEPLOYMENT_CARD.height }} />;
  const line = deploymentKindLine(element);
  return (
    <div
      className={['c4-card', `c4-card--${element.kind}`, selected ? 'c4-card--selected' : ''].filter(Boolean).join(' ')}
      style={{ width: DEPLOYMENT_CARD.width, height: DEPLOYMENT_CARD.height }}
      data-no-drag
      data-testid="deployment-card"
      data-deployment-id={item.id}
      data-kind={element.kind}
    >
      <GraphNodeCard
        ref={setRef}
        className="c4-card__main"
        title={element.name}
        subtitle={line}
        body={element.description || undefined}
        width={DEPLOYMENT_CARD.width}
        style={{ height: DEPLOYMENT_CARD.height }}
        selected={selected}
        role="button"
        tabIndex={tabStop ? 0 : -1}
        aria-pressed={selected}
        aria-label={`${element.name}, ${line}`}
        onClick={(e) => {
          if (e.detail > 1) return;
          onSelectToggle();
        }}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
      />
      {element.kind === 'infrastructure-node' && (
        <span className="c4-card__icon" aria-hidden="true">
          <Icon name="share" size={13} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}

export function DeploymentDiagram({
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
}: DeploymentDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLDivElement>());
  const cards = useMemo(() => view.items.filter((i) => !i.isGroup), [view.items]);
  const itemOf = useMemo(() => new Map(view.items.map((i) => [i.id, i])), [view.items]);
  const nameOf = useMemo(() => new Map([[view.environment.id, view.environment.name], ...view.items.map((i) => [i.id, i.element.name] as [string, string])]), [view]);
  const arrowOf = useMemo(() => new Map(view.arrows.map((a) => [a.id, a])), [view.arrows]);

  const groupsRef = useRef<GraphGroupsHandle>(null);

  // Roving focus over cards and groups (the environment, nodes holding boxes): the selected one, else the last focused, else the first card.
  const [focusId, setFocusId] = useState<string | null>(null);
  const groupIds = useMemo(() => [view.environment.id, ...view.items.filter((i) => i.isGroup).map((i) => i.id)], [view]);
  const ids = useMemo(() => [...cards.map((c) => c.id), ...groupIds], [cards, groupIds]);
  const tabStop = (selectedId && ids.includes(selectedId) ? selectedId : null) ?? (focusId && ids.includes(focusId) ? focusId : null) ?? ids[0] ?? null;
  const tabStopIsGroup = !!tabStop && groupIds.includes(tabStop);
  useEffect(() => {
    if (focusId && !ids.includes(focusId)) setFocusId(null);
  }, [focusId, ids]);

  /** Where arrow keys look: a card's own box, a group's header strip (its centre sits among its children). */
  const navLayout = useMemo(() => {
    const boxes = new Map<string, C4Box>();
    for (const c of cards) {
      const box = layout.boxes.get(c.id);
      if (box) boxes.set(c.id, box);
    }
    for (const id of groupIds) {
      const g = layout.groups.get(id);
      if (g) boxes.set(id, { x: g.x, y: g.y, width: g.width, height: GROUP_STRIP });
    }
    return { ...layout, boxes };
  }, [layout, cards, groupIds]);

  const focusItem = (id: string) => {
    setFocusId(id);
    if (groupIds.includes(id)) groupsRef.current?.focusGroup(id);
    else cardRefs.current.get(id)?.focus();
  };

  useEffect(() => {
    if (!takeFocus) return;
    if (tabStop && tabStopIsGroup) groupsRef.current?.focusGroup(tabStop);
    else {
      const card = tabStop ? cardRefs.current.get(tabStop) : undefined;
      (card ?? containerRef.current?.querySelector<HTMLElement>('.graph-canvas'))?.focus({ preventScroll: true });
    }
    onFocused?.();
  }, [takeFocus, tabStop, tabStopIsGroup, layout, onFocused]);

  /** The keys a card and a group strip share (arrows, Escape). True when the key was handled. */
  const onItemKey = (e: { key: string; preventDefault: () => void; stopPropagation: () => void }, id: string): boolean => {
    const direction = ARROW_KEYS[e.key];
    if (direction) {
      e.preventDefault();
      e.stopPropagation(); // the canvas pans on arrow keys; a focused item moves focus instead
      const next = nearestCard(navLayout, id, direction);
      if (next) focusItem(next);
      return true;
    }
    if (e.key === 'Escape' && selectedId) {
      e.stopPropagation();
      onSelect(null);
      return true;
    }
    return false;
  };

  const onCardKeyDown = (e: React.KeyboardEvent<HTMLElement>, item: DeploymentViewItem) => {
    if (onItemKey(e, item.id)) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      onSelect(item.id === selectedId ? null : item.id);
    }
  };

  // Enter and Space on a strip are the canvas's own (`onNodeSelect`); arrows and Escape are ours.
  const onGroupKeyDown = (id: string, e: React.KeyboardEvent<SVGElement>) => {
    onItemKey(e, id);
  };

  // The graph the canvas lays out: the view only, never the selection (a selection re-draws, it never re-runs the layout).
  const graph = useMemo(() => deploymentGraph(view), [view]);
  const nodes = useMemo<GraphNodeData[]>(() => graph.nodes, [graph]);
  const edges = useMemo<GraphEdgeData[]>(() => graph.edges, [graph]);

  const touchesSelection = useCallback(
    (sourceId: string, targetId: string) => !!selectedId && (sourceId === selectedId || targetId === selectedId),
    [selectedId],
  );

  const renderEdge = useCallback(
    (edge: GraphEdgeData, geometry: EdgeGeometry) => {
      const arrow = arrowOf.get(edge.id);
      if (!arrow) return null;
      const hot = touchesSelection(arrow.sourceId, arrow.targetId);
      const classes = ['c4-diagram__edge', `deployment-edge--${arrow.relation}`, hot ? 'c4-diagram__edge--hot' : ''].filter(Boolean).join(' ');
      const color = hot ? 'rgb(var(--accent-primary))' : undefined;
      const style = (color ? { '--graph-edge': color, '--graph-edge-strong': color } : {}) as React.CSSProperties;
      return (
        <g className={classes} style={style} data-testid="deployment-edge" data-relation={arrow.relation}>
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
    [arrowOf, touchesSelection],
  );

  const renderNode = useCallback(
    (node: GraphNodeData, selected: boolean) => {
      const item = itemOf.get(node.id);
      // Groups (the environment, nodes holding boxes) are drawn by the canvas.
      if (!item || item.isGroup) return null;
      return (
        <DeploymentCard
          item={item}
          selected={selected}
          tabStop={item.id === tabStop}
          setRef={(el) => {
            if (el) cardRefs.current.set(item.id, el);
            else cardRefs.current.delete(item.id);
          }}
          onSelectToggle={() => onSelect(item.id === selectedId ? null : item.id)}
          onFocus={() => setFocusId(item.id)}
          onKeyDown={(e) => onCardKeyDown(e, item)}
        />
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [itemOf, tabStop, selectedId, onSelect, layout],
  );

  // A click, Enter or Space on a group's header selects it (the canvas calls this for a card too, which handles its own click).
  const onNodeSelect = useCallback(
    (id: string) => {
      if (groupIds.includes(id)) onSelect(id === selectedId ? null : id);
    },
    [groupIds, onSelect, selectedId],
  );

  return (
    <div ref={containerRef} className="c4-diagram deployment-diagram" data-testid="deployment-diagram" data-environment={view.environment.id}>
      <GraphCanvas
        className="c4-diagram__canvas"
        aria-label={`Deployment diagram of the ${view.environment.name} environment. Drag to pan, scroll to zoom.`}
        layout="compound"
        nodes={nodes}
        edges={edges}
        selectedNodeId={selectedId ?? undefined}
        renderNode={renderNode}
        renderEdge={renderEdge}
        onNodeSelect={onNodeSelect}
        groupTabStopId={tabStopIsGroup ? tabStop : null}
        onGroupFocus={(id) => id && setFocusId(id)}
        onGroupKeyDown={onGroupKeyDown}
        groupsRef={groupsRef}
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
      <ul className="heimdall-visually-hidden" aria-label="Arrows on this diagram" data-testid="deployment-arrow-list">
        {view.arrows.map((a) => (
          <li key={a.id}>
            {a.relation === 'connects'
              ? `${nameOf.get(a.sourceId)} connects with ${nameOf.get(a.targetId)}`
              : `${nameOf.get(a.sourceId)} on ${nameOf.get(itemOf.get(a.sourceId)?.parentId ?? '')} ${a.labels.join(', ')} ${nameOf.get(a.targetId)} on ${nameOf.get(itemOf.get(a.targetId)?.parentId ?? '')}`}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DeploymentDiagram;
