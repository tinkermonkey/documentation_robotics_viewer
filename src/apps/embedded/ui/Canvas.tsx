/**
 * Canvas — the center pane for the Model and Schema views.
 *
 * Heimdall `PageHeader` (eyebrow = colored layer swatch + ALL-CAPS label, title,
 * id `Chip`, right meta) over either a `GraphCanvas` (mode 'graph') or the
 * `PageView` record scaffold (mode 'page'), toggled by a `SegmentedControl` in
 * the header's action slot (design/node_pages README section 3).
 *
 *   Model view  — eyebrow `INSTANCE MODEL · {standard}`, title = layer label,
 *                 meta = `{n} elements`; nodes/edges are layer instances.
 *   Schema view — eyebrow `META-MODEL · {standard}`, title = `{layer} schema`,
 *                 meta = `{n} node types · {m} within-layer relationships`; nodes are
 *                 node-types, edges are intra-layer relationship schemas.
 *
 * In page mode, the header's eyebrow/title/idChip/meta/swatch are overridden
 * by the active `PageData` (layer / spec node / model node), matching the
 * design's `pg ? override : default` header logic.
 *
 * First load (#636): until the read a view draws from has answered (the model
 * for Model, the spec for Schema, both for a page), the header shows no count
 * and the body says "Loading…" (`LoadStatus`) instead of "no elements in this
 * layer"; a failed first read says so, as the shell's one alert for it. The
 * area isn't `aria-busy`: the status line inside it must be spoken. A refetch
 * keeps what is drawn.
 *
 * The `GraphCanvas` is keyed by
 * `${view}:${layerId}:${graphLayout}:${nodeMarginPreset}:${nodeDisplay}`
 * so switching layer/view/layout/margin/display remounts it — Heimdall auto-centers
 * ONCE per mount and won't re-center on prop change, so the remount is what
 * recenters the new layer's graph (and what makes toggling Model↔Schema for one
 * layer swap instances for node-types). layout/nodeMargin/nodeDisplay are in the
 * key because they change the layout's footprint (a card is much larger than a
 * pill); showClusterBoundaries/showAllRelations don't, so they stay out of it.
 *
 * Model view nodes render as cards by default (`nodeDisplay: 'card'`): a
 * `renderNode` override (`renderCardNode` below) renders `ModelCardNode` fed by a
 * `CardData` side-channel map — `data/modelGraph.ts`'s `nodesWithCardData` —
 * keyed by node id, since `renderNode`'s own signature only carries
 * `GraphNodeData`. Cards show the node's type plus intra-layer connection count
 * and up to 5 enumerated inter-layer connections (a literal "…" overflow
 * indicator beyond that); the full untruncated list is one click away via the
 * existing Inspector, whose `relationshipsForElement` was never capped. Schema
 * view node-types have no `CardData` and always render as a pill regardless of
 * the `nodeDisplay` preference (that control is hidden outside Model view —
 * see `GraphControls` below), same as Model view in pill mode: both go through
 * `renderPillNode` (below) rather than leaving `renderNode` `undefined`, so
 * hovering a node's `kind` label — the node TYPE itself, in Schema view —
 * always shows the same `NodeTypeBadge` tooltip card mode wires, unqualified
 * by presentation mode or view (the BA requirement this closes gaps in).
 *
 * Graph settings are split by how often they're used. `GraphHeaderControls`
 * sits in the page header (graph mode only): Layout (Clustered / Organic /
 * Orthogonal), Relations (structural/all, see data/predicates.ts) and
 * Inter-layer (Model only). `GraphControls`, a gear flyout floating over the
 * graph (top-left), holds the rest: Display (card/pill, Model only), Node
 * margin, and Boundaries (Clustered only). The built-in `GraphToolbar`
 * (zoom/lock/fullscreen) is pinned `toolbarPosition="bottom-left"`
 * — not bottom-right, which collided with Inspector's `DetailDrawer` floating
 * over the graph's right edge whenever a node was selected — forced into a
 * vertical stack via `.graph-toolbar--bottom-left` in domain-and-nav.css
 * (Heimdall only stacks vertically for left-center/right-center natively).
 *
 * `Inspector` (the selection detail drawer, see Inspector.tsx) renders as a
 * sibling of `GraphCanvas`/`CanvasEmptyState` inside the same graph-mode
 * `position: relative` wrapper — that's the ancestor its Heimdall `DetailDrawer`
 * overlays the right edge of, so it must live here (not in AppShell) to overlay
 * only the graph area, not the whole app row. Page mode has no Inspector — the
 * page-view scaffold carries the same data at greater depth already.
 *
 * `GraphCanvas`'s `onBackgroundClick` calls `clearGraphSelection(layerId)` (a
 * click on empty canvas is "return to the layer-level selection"): it sets
 * `selectedId: null, focus: 'layer'` as `selectLayer` does, which clears the
 * Inspector's `open` (`!!metadata`) so the drawer auto-hides again, and records
 * it as a graph move so Back brings the selection back (#619).
 *
 * `centerOnSelect` (heimdall-ui 0.7.0) pans the viewport to the selected node when
 * the selection comes from somewhere else — a NavTree click, a relationship or
 * cross-layer link, a deep link — since that node may be off-screen. It is OFF
 * for a click on a node in the graph itself: the node is already in view, and
 * re-centering on every click jerks the graph around under the pointer. See
 * `canvasClick` below. `fullscreenContainerRef={canvasAreaRef}` points the built-in
 * toolbar's Fullscreen button at the graph-mode relative wrapper below (not
 * `GraphCanvas`'s own root) so `GraphControls` and `Inspector` — both its siblings,
 * outside what the native Fullscreen API would otherwise render — stay visible while
 * fullscreen.
 *
 * Model-view-only edge interaction (edges only carry model edge metadata there):
 * `useEdgeInteraction` wraps click-to-select, a native `GraphCanvas` prop pair
 * (`edgeSelectionProps` bag = `selectedEdgeId`/`onEdgeSelect`: accent-color
 * `.selected` + keyboard/aria) — `Canvas.tsx` never touches
 * `uiStore.selectedEdgeId`/`selectEdge` directly, only through the hook, so if
 * Heimdall's edge-selection surface changes again, only the hook changes.
 * There's deliberately no hover half of that hook (see its own doc comment) —
 * hover doesn't touch `uiStore.highlightedEdgeId`/`edges`' `variant: 'hot'` at
 * all; that field is reserved for the rare, deliberate highlight
 * `navigateToElementWithEdge` sets on cross-navigation, not a per-pointer-move
 * preview (wiring hover into it was a real perf bug — see PR #537's follow-up
 * fix — since it re-triggers `GraphCanvas`'s force-layout effect on every
 * pointer pass over an edge). The predicate hover tooltip is separate: a
 * `TooltipCard` (same card + placement as the layer/element pills) anchored
 * to the hovered edge's label, driven by `onEdgeHover` through a local 3s
 * dwell timer — see `edgeTooltipContent` below.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  PageHeader,
  GraphCanvas,
  SegmentedControl,
  Icon,
  type GraphNodeData,
  type GraphNodeHierarchyMeta,
  type GraphEdgeData,
} from '@tinkermonkey/heimdall-ui';
import { useUiStore, type GraphLayout, type ModelView, type NodeMarginPreset, type NodeDisplay } from './uiStore';
import { layerColor, layerLabel, layerStandard } from './domain';
import { PageView, usePageData } from './PageView';
import { Inspector } from './Inspector';
import { useChatAnchor } from './chatAnchor';
import { ModelCardNode } from './ModelCardNode';
import { PillNode } from './PillNode';
import { PredicateTooltipContent, PREDICATE_TOOLTIP_DELAY_MS } from './PredicateTooltip';
import { useHoverDwell } from './useHoverDwell';
import { TooltipCard } from './RichTooltip';
import { edgeTooltipAnchorRect } from './edgeTooltipAnchor';
import { useEdgeInteraction } from './useEdgeInteraction';
import { useViewportHistory } from './useViewportHistory';
import { graphCanvasKey } from './graphViewport';
import { TypeLanesView } from './TypeLanesView';
import { HIVE_MIN_TYPES, TypeHiveView } from './TypeHiveView';
import { TraceView } from './TraceView';
import { useModel } from '../data/useModel';
import { useSpec } from '../data/useSpec';
import { buildModelLayeredIndex } from '../data/reach';
import { combineLoadStates, loadStateOf } from '../data/loadState';
import { LoadStatus } from './LoadStatus';
import {
  buildModelIndex,
  nodesWithCardData,
  edgesForLayer as modelEdgesForLayer,
  nodesForLayer as modelNodesForLayer,
  edgeMetadata,
  interLayerNodesAndEdges,
  filterStructuralInterLayer,
  type CardData,
} from '../data/modelGraph';
import {
  nodeTypesForLayer,
  edgesForLayer as specEdgesForLayer,
  intraRelCount,
  shortName,
} from '../data/specGraph';
import { isStructuralEdge } from '../data/predicates';

const MODE_OPTIONS = [
  { value: 'graph', label: 'graph' },
  { value: 'page', label: 'page' },
];

/** The Model view's View control (#594). "type" is a DR node type; the UI
 *  never calls these groups layers. */
const MODEL_VIEW_OPTIONS: { value: ModelView | 'trace'; label: string }[] = [
  { value: 'graph', label: 'Graph' },
  { value: 'type-lanes', label: 'Lanes by type' },
  { value: 'type-hive', label: 'Hive by type' },
  // The selected element's trace across layers (#648); `uiStore.traceId`, not a persisted ModelView.
  { value: 'trace', label: 'Trace' },
];

/** Hive by type needs HIVE_MIN_TYPES node types; a layer with fewer shows lanes. */
function effectiveModelView(modelView: ModelView, typeCount: number): ModelView {
  return modelView === 'type-hive' && typeCount < HIVE_MIN_TYPES ? 'type-lanes' : modelView;
}

/** Distinct node types among a layer's elements. */
function useLayerTypeCount(layerId: string | null): number {
  const { derived: model } = useModel();
  return useMemo(
    () => (layerId ? new Set((model.nodesByLayer[layerId] ?? []).map((n) => n.type)).size : 0),
    [model, layerId],
  );
}

const LAYOUT_OPTIONS = [
  { value: 'force-clustered', label: 'Clustered' },
  { value: 'organic', label: 'Organic' },
  { value: 'orthogonal', label: 'Orthogonal' },
];

/** Layouts that draw a boundary per group — the Boundaries control is hidden
 *  for the rest, where it would have no effect. */
const LAYOUTS_WITH_BOUNDARIES: ReadonlySet<GraphLayout> = new Set(['force-clustered']);

const ON_OFF_OPTIONS = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
];

const MARGIN_OPTIONS = [
  { value: 'tight', label: 'Tight' },
  { value: 'default', label: 'Default' },
  { value: 'wide', label: 'Wide' },
];

const RELATIONS_OPTIONS = [
  { value: 'structural', label: 'Structural' },
  { value: 'all', label: 'All' },
];

const DISPLAY_OPTIONS = [
  { value: 'card', label: 'Card' },
  { value: 'pill', label: 'Pill' },
];

/** nodeMargin px for the 'wide' preset — undefined ('default') leaves each
 *  engine's own default in place; 'tight' goes to 0. */
const WIDE_NODE_MARGIN = 120;

function nodeMarginFor(preset: NodeMarginPreset): number | undefined {
  if (preset === 'tight') return 0;
  if (preset === 'wide') return WIDE_NODE_MARGIN;
  return undefined;
}

/** Graph controls in the page header, left of the graph/page toggle: the
 *  settings people change most (Layout, Relations, Inter-layer), so they're
 *  always visible instead of behind the settings flyout. Graph mode only —
 *  they'd have no effect on the page view. */
function GraphHeaderControls() {
  const graphLayout = useUiStore((s) => s.graphLayout);
  const setGraphLayout = useUiStore((s) => s.setGraphLayout);
  const showAllRelations = useUiStore((s) => s.showAllRelations);
  const toggleShowAllRelations = useUiStore((s) => s.toggleShowAllRelations);
  const showInterLayerNodes = useUiStore((s) => s.showInterLayerNodes);
  const toggleShowInterLayerNodes = useUiStore((s) => s.toggleShowInterLayerNodes);
  const view = useUiStore((s) => s.view);
  const layerId = useUiStore((s) => s.layerId);
  const modelView = useUiStore((s) => s.modelView);
  const setModelView = useUiStore((s) => s.setModelView);
  const traceId = useUiStore((s) => s.traceId);
  const selectedId = useUiStore((s) => s.selectedId);
  const openTrace = useUiStore((s) => s.openTrace);
  const typeCount = useLayerTypeCount(view === 'model' ? layerId : null);
  const tracing = view === 'model' && !!traceId;
  const shownView = view === 'model' ? (tracing ? 'trace' : effectiveModelView(modelView, typeCount)) : 'graph';

  return (
    <div
      style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px 16px' }}
      data-testid="graph-header-controls"
    >
      {view === 'model' && (
        <GraphControl label="View" testId="model-view-control" inline>
          <SegmentedControl
            value={shownView}
            onChange={(v) => {
              if (v !== 'trace') setModelView(v as ModelView);
              else if (selectedId && layerId && !tracing) openTrace(selectedId, layerId);
            }}
            options={MODEL_VIEW_OPTIONS.map((o) =>
              (o.value === 'type-hive' && typeCount < HIVE_MIN_TYPES) ||
              // A trace is of an element: select one first.
              (o.value === 'trace' && !tracing && !selectedId)
                ? { ...o, disabled: true }
                : o,
            )}
            aria-label="View"
          />
        </GraphControl>
      )}
      {/* Layout places the mixed graph; the by-type views lay themselves out. */}
      {shownView === 'graph' && (
        <GraphControl label="Layout" testId="graph-layout-control" inline>
          <SegmentedControl
            value={graphLayout}
            onChange={(v) => setGraphLayout(v as GraphLayout)}
            options={LAYOUT_OPTIONS}
          />
        </GraphControl>
      )}
      {!tracing && (
      <GraphControl label="Relations" testId="graph-relations-control" inline>
        <SegmentedControl
          value={showAllRelations ? 'all' : 'structural'}
          onChange={(v) => {
            if ((v === 'all') !== showAllRelations) toggleShowAllRelations();
          }}
          options={RELATIONS_OPTIONS}
        />
      </GraphControl>
      )}
      {/* Foreign (other-layer) nodes only exist on the Model's mixed graph. */}
      {view === 'model' && shownView === 'graph' && (
        <GraphControl label="Inter-layer" testId="graph-inter-layer-control" inline>
          <SegmentedControl
            value={showInterLayerNodes ? 'on' : 'off'}
            onChange={(v) => {
              if ((v === 'on') !== showInterLayerNodes) toggleShowInterLayerNodes();
            }}
            options={ON_OFF_OPTIONS}
          />
        </GraphControl>
      )}
    </div>
  );
}

/** How long the flyout stays open after the pointer leaves it, so a slightly
 *  diagonal move from the gear to the panel doesn't close it. */
const FLYOUT_CLOSE_DELAY_MS = 200;

/** The less-used display settings (Display, Boundaries, Node margin) in a
 *  flyout floating over the graph (top-left), collapsed to a single
 *  transparent icon button (same `.graph-toolbar__btn` look as the built-in
 *  GraphToolbar) so it doesn't sit as a permanent block over the graph.
 *  Hovering or focusing it expands a translucent/blurred panel, same visual
 *  language as the Inspector's `DetailDrawer`.
 *
 *  Hover area: the gear and the panel sit in ONE pointer-events box, with the
 *  space between them as padding inside it. They used to be separate boxes
 *  with a 6px margin of pointer-events: none between them, so moving the
 *  pointer slowly from the gear down to the panel crossed the gap, counted as
 *  leaving, and closed the panel before it could be reached. Leaving also
 *  waits FLYOUT_CLOSE_DELAY_MS, cancelled by coming back.
 *
 *  Collapse checks `relatedTarget` (shared by onMouseLeave and onBlur): only
 *  moving to somewhere outside the whole flyout counts, not moving between
 *  two controls inside it. The toggle also has onClick for touch, where
 *  there's no hover; it OPENS rather than toggles, since on desktop a click is
 *  always preceded by the hover that already opened it. Escape closes it and
 *  returns focus to the toggle. */
function GraphControls() {
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Escape closes the panel, then refocuses the toggle for a11y — but
  // that .focus() call itself bubbles a focus event back up to this same
  // wrapper's onFocus, which would otherwise immediately re-expand the
  // panel it was just told to close. Set right before the refocus call,
  // consumed (and cleared) by the very next onFocus it causes.
  const suppressNextFocusExpandRef = useRef(false);
  const graphLayout = useUiStore((s) => s.graphLayout);
  const showClusterBoundaries = useUiStore((s) => s.showClusterBoundaries);
  const toggleClusterBoundaries = useUiStore((s) => s.toggleClusterBoundaries);
  const nodeMarginPreset = useUiStore((s) => s.nodeMarginPreset);
  const setNodeMarginPreset = useUiStore((s) => s.setNodeMarginPreset);
  const nodeDisplay = useUiStore((s) => s.nodeDisplay);
  const setNodeDisplay = useUiStore((s) => s.setNodeDisplay);
  const view = useUiStore((s) => s.view);

  const cancelClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  };
  const open = () => {
    cancelClose();
    setExpanded(true);
  };
  const closeNow = () => {
    cancelClose();
    setExpanded(false);
  };
  useEffect(() => cancelClose, []);

  const collapseIfLeavingFlyout = (
    e: React.MouseEvent<HTMLDivElement> | React.FocusEvent<HTMLDivElement>,
  ) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    if (e.type === 'blur') {
      closeNow();
      return;
    }
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      setExpanded(false);
    }, FLYOUT_CLOSE_DELAY_MS);
  };

  return (
    // Spans the graph area (minus the 14px inset) so the panel's max-width
    // tracks the canvas, not a hardcoded px cap. pointer-events: none lets
    // the empty part pass clicks through to the graph; the flyout box opts back in.
    <div
      style={{ position: 'absolute', top: 14, left: 14, right: 14, zIndex: 1, pointerEvents: 'none' }}
      data-testid="graph-controls"
    >
      <div
        onMouseEnter={open}
        onMouseLeave={collapseIfLeavingFlyout}
        onFocus={() => {
          if (suppressNextFocusExpandRef.current) {
            suppressNextFocusExpandRef.current = false;
            return;
          }
          open();
        }}
        onBlur={collapseIfLeavingFlyout}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            closeNow();
            suppressNextFocusExpandRef.current = true;
            toggleRef.current?.focus();
          }
        }}
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          maxWidth: '100%',
          pointerEvents: 'auto',
        }}
        data-testid="graph-controls-flyout"
      >
        <button
          ref={toggleRef}
          type="button"
          className="graph-toolbar__btn"
          aria-label="Graph display options"
          aria-expanded={expanded}
          aria-controls="graph-controls-panel"
          data-testid="graph-controls-toggle"
          onClick={open}
          style={{ background: 'transparent' }}
        >
          <Icon name="settings" size={16} />
        </button>
        {expanded && (
          // paddingTop (not marginTop) so the space below the gear is part
          // of the hover box. See the component doc.
          <div style={{ paddingTop: 6, maxWidth: '100%', boxSizing: 'border-box' }}>
            <div
              id="graph-controls-panel"
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto auto',
                justifyContent: 'start',
                columnGap: 14,
                rowGap: 8,
                width: 'fit-content',
                maxWidth: '100%',
                boxSizing: 'border-box',
                padding: '10px 14px',
                background: 'rgb(var(--canvas-card) / 0.5)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgb(var(--canvas-border))',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-md)',
              }}
              data-testid="graph-controls-panel"
            >
              {/* Card presentation only applies to Model graph nodes (see
                  data/modelGraph.ts's nodesWithCardData) — the Schema view's
                  node-type graph always uses the pill, so the control has no
                  effect there and is hidden rather than shown inert. */}
              {view === 'model' && (
                <GraphControl label="Display" testId="graph-display-control">
                  <SegmentedControl
                    value={nodeDisplay}
                    onChange={(v) => setNodeDisplay(v as NodeDisplay)}
                    options={DISPLAY_OPTIONS}
                  />
                </GraphControl>
              )}
              <GraphControl label="Node margin" testId="graph-margin-control">
                <SegmentedControl
                  value={nodeMarginPreset}
                  onChange={(v) => setNodeMarginPreset(v as NodeMarginPreset)}
                  options={MARGIN_OPTIONS}
                />
              </GraphControl>
              {LAYOUTS_WITH_BOUNDARIES.has(graphLayout) && (
                <GraphControl label="Boundaries" testId="graph-boundaries-control">
                  <SegmentedControl
                    value={showClusterBoundaries ? 'on' : 'off'}
                    onChange={(v) => {
                      if ((v === 'on') !== showClusterBoundaries) toggleClusterBoundaries();
                    }}
                    options={ON_OFF_OPTIONS}
                  />
                </GraphControl>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function GraphControl({
  label,
  testId,
  inline = false,
  children,
}: {
  label: string;
  testId: string;
  /** Label beside the control (header bar) instead of above it (flyout). */
  inline?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: inline ? 'row' : 'column',
        alignItems: inline ? 'center' : 'flex-start',
        gap: inline ? 8 : 6,
      }}
      data-testid={testId}
    >
      <span
        style={{
          fontFamily: "'JetBrains Mono',monospace",
          fontSize: 10,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: 'rgb(var(--canvas-fg-3))',
        }}
      >
        {label}
      </span>
      {children}
    </div>
  );
}

const canvasMessageStyle: React.CSSProperties = {
  flex: 1,
  height: '100%',
  display: 'grid',
  placeItems: 'center',
  color: 'rgb(var(--canvas-fg-3))',
  fontFamily: "'JetBrains Mono',monospace",
  fontSize: 12,
};

/** Empty state shown when no layer is selected. */
function CanvasEmptyState({ message }: { message: string }) {
  return (
    <div style={canvasMessageStyle} data-testid="canvas-empty">
      {message}
    </div>
  );
}

export function Canvas() {
  const view = useUiStore((s) => s.view);
  const layerId = useUiStore((s) => s.layerId);
  const selectedId = useUiStore((s) => s.selectedId);
  const highlightedEdgeId = useUiStore((s) => s.highlightedEdgeId);
  const selectGraphNode = useUiStore((s) => s.selectGraphNode);
  // A background click clears the selection as a graph move (pushed, #619).
  const clearGraphSelection = useUiStore((s) => s.clearGraphSelection);
  const navigateToElement = useUiStore((s) => s.navigateToElement);
  const navSeq = useUiStore((s) => s.navSeq);
  const mode = useUiStore((s) => s.mode);
  const setMode = useUiStore((s) => s.setMode);
  const graphLayout = useUiStore((s) => s.graphLayout);
  const showClusterBoundaries = useUiStore((s) => s.showClusterBoundaries);
  const showAllRelations = useUiStore((s) => s.showAllRelations);
  const nodeMarginPreset = useUiStore((s) => s.nodeMarginPreset);
  const nodeDisplay = useUiStore((s) => s.nodeDisplay);
  const showInterLayerNodes = useUiStore((s) => s.showInterLayerNodes);
  const pg = usePageData();
  const isPage = mode === 'page';
  const nodeMargin = nodeMarginFor(nodeMarginPreset);

  // Fullscreen target for GraphCanvas's built-in toolbar button (heimdall-ui 0.7.0's
  // fullscreenContainerRef): must be an ancestor of GraphCanvas's own root that ALSO contains
  // GraphControls and Inspector, since GraphCanvas doesn't accept children and the native
  // Fullscreen API only renders the fullscreened element's own subtree — without this, both
  // siblings would vanish the instant Fullscreen was used. The graph-mode relative wrapper below
  // is exactly that ancestor (it wraps all three), so this ref is attached there.
  const canvasAreaRef = useRef<HTMLDivElement>(null);
  // The floating DrBot panel sits at this area's top-right, below the header.
  useChatAnchor(canvasAreaRef);

  // Viewport history (?vp=) — see useViewportHistory. The key is also
  // GraphCanvas's React key, so a viewport only ever applies to the canvas
  // it was recorded on.

  // The node last selected by clicking it in the graph, with the navSeq at the
  // time. While that click is still the current selection, centerOnSelect is
  // off so the graph doesn't jump. Any navigation bumps navSeq and any other
  // selection changes selectedId, either of which turns centering back on for
  // that new selection. Set in the same event as the store update, so both
  // land in one render: GraphCanvas never sees the click with centering on.
  // Every on-canvas select path goes through selectFromCanvas — GraphCanvas's
  // own onNodeSelect and the card/pill nodes' onSelect, which handle the click
  // themselves.
  const [canvasClick, setCanvasClick] = useState<{ id: string; navSeq: number } | null>(null);
  const centerOnSelect = !(canvasClick && canvasClick.id === selectedId && canvasClick.navSeq === navSeq);
  const selectFromCanvas = useCallback(
    (id: string) => {
      // Read navSeq live so this callback (a renderNode dependency) stays stable.
      setCanvasClick({ id, navSeq: useUiStore.getState().navSeq });
      selectGraphNode(id);
    },
    [selectGraphNode],
  );

  const modelQuery = useModel();
  const specQuery = useSpec();
  const model = modelQuery.derived;
  const { derived: spec, raw: specRaw } = specQuery;
  const isSpec = view === 'spec';
  // What each mode draws from (#636): the graph, its view's own read; a page, both.
  const modelState = loadStateOf(modelQuery);
  const specState = loadStateOf(specQuery);
  const graphState = isSpec ? specState : modelState;
  const pageState = combineLoadStates(modelState, specState);

  const index = useMemo(() => buildModelIndex(model), [model]);

  // Model view only: Graph, Lanes by type or Hive by type (#594).
  const modelView = useUiStore((s) => s.modelView);
  const typeCount = useLayerTypeCount(!isSpec ? layerId : null);
  const shownView: ModelView = isSpec ? 'graph' : effectiveModelView(modelView, typeCount);
  // The trace of an element across layers (#648) replaces the layer's graph, whichever View is chosen.
  const traceId = useUiStore((s) => s.traceId);
  const selectTraceNode = useUiStore((s) => s.selectTraceNode);
  const tracing = !isSpec && !!traceId;
  const layered = useMemo(() => (tracing ? buildModelLayeredIndex(model, index) : null), [tracing, model, index]);
  const selectFromTrace = useCallback(
    (id: string, nodeLayerId: string) => {
      setCanvasClick({ id, navSeq: useUiStore.getState().navSeq });
      selectTraceNode(id, nodeLayerId);
    },
    [selectTraceNode],
  );
  const byType = !tracing && shownView !== 'graph';
  // The by-type views draw only the layer's own elements and their links (the
  // Relations control still applies), never inter-layer neighbours.
  const typeNodes = useMemo(
    () => (byType && layerId ? modelNodesForLayer(model, layerId) : []),
    [byType, model, layerId],
  );
  const typeEdges = useMemo(() => {
    if (!byType || !layerId) return [];
    const all = modelEdgesForLayer(model, layerId, index);
    return showAllRelations ? all : all.filter(isStructuralEdge);
  }, [byType, model, layerId, index, showAllRelations]);

  const canvasKey = graphCanvasKey({
    view,
    layerId,
    graphLayout,
    nodeMarginPreset,
    nodeDisplay,
    showInterLayerNodes,
    modelView: shownView,
  });
  const viewportHistoryProps = useViewportHistory(canvasKey);

  // Compute inter-layer data once upstream when enabled in Model view.
  // Returns foreignNodes, crossEdges, and foreignNodeIds (for render/click dispatch).
  // This single computation is reused by both nodes and edges memos below,
  // eliminating the duplicate O(links) scan that was running twice per render.
  const interLayerData = useMemo(() => {
    if (!layerId || isSpec || !showInterLayerNodes) {
      return { foreignNodes: [], crossEdges: [], foreignNodeIds: new Set<string>() };
    }

    // Foreign nodes are left for the layout engine to place under every layout.
    // We used to pin them on a perimeter ring under 'force-clustered', but since
    // heimdall-ui 0.9.0 spaces clusters by their real size, the estimated ring cut
    // through the clusters (most layers had nearly every bubble pair overlapping).
    let result = interLayerNodesAndEdges(model, layerId, index);

    // Filter orphan foreign nodes when structural-only view is active
    if (!showAllRelations) {
      result = filterStructuralInterLayer(result, model, layerId, index);
    }

    return result;
  }, [layerId, isSpec, showInterLayerNodes, model, index, showAllRelations]);

  // Model view nodes carry a CardData side-channel (intra/inter-layer connection
  // counts, see data/modelGraph.ts's nodesWithCardData) that ModelCardNode reads
  // via renderNode below; Schema view node-types have no such data and always
  // render as the default pill.
  // When showInterLayerNodes is on, merge foreign nodes alongside native nodes.
  const { nodes, cardData } = useMemo((): {
    nodes: GraphNodeData[];
    cardData: Map<string, CardData>;
  } => {
    if (!layerId) return { nodes: [], cardData: new Map() };
    if (isSpec) return { nodes: nodeTypesForLayer(specRaw, layerId), cardData: new Map() };

    const { nodes: nativeNodes, cardData: cardDataMap } = nodesWithCardData(model, layerId, index);
    const allNodes = [...nativeNodes, ...interLayerData.foreignNodes];
    return { nodes: allNodes, cardData: cardDataMap };
  }, [isSpec, specRaw, model, layerId, index, interLayerData.foreignNodes]);

  const renderCardNode = useCallback(
    (node: GraphNodeData, selected: boolean, hierarchy?: GraphNodeHierarchyMeta) => {
      // Foreign nodes always render as `drv-foreign-node` pills, regardless of
      // nodeDisplay setting — provides clear visual subordination.
      const isForeignNode = interLayerData.foreignNodeIds.has(node.id);
      if (isForeignNode) {
        const handleForeignNodeClick = () => navigateToElement(node.id, node.domainColor ?? '');

        return (
          <div
            className="drv-foreign-node"
            data-testid={`foreign-node-wrapper-${node.id}`}
          >
            <PillNode
              id={node.id}
              label={node.label}
              kind={node.kind}
              domainColor={node.domainColor}
              selected={selected}
              onSelect={handleForeignNodeClick}
              spec={specRaw}
              typeId={undefined}
              hasChildren={hierarchy?.hasChildren}
              collapsed={hierarchy?.collapsed}
              hiddenDescendantCount={hierarchy?.hiddenDescendantCount}
              onToggleCollapse={hierarchy?.onToggleCollapse}
            />
          </div>
        );
      }

      return (
        <ModelCardNode
          id={node.id}
          label={node.label}
          kind={node.kind}
          domainColor={node.domainColor}
          selected={selected}
          onSelect={selectFromCanvas}
          cardData={cardData.get(node.id)}
          spec={specRaw}
          hasChildren={hierarchy?.hasChildren}
          collapsed={hierarchy?.collapsed}
          hiddenDescendantCount={hierarchy?.hiddenDescendantCount}
          onToggleCollapse={hierarchy?.onToggleCollapse}
        />
      );
    },
    [selectFromCanvas, navigateToElement, cardData, specRaw, interLayerData.foreignNodeIds],
  );

  // Pill-mode render (Model pill display + always in Schema view, see the
  // module doc comment) — wires the same NodeTypeBadge hover tooltip
  // renderCardNode wires for card mode. Schema-view nodes ARE node types, so
  // their tooltip lookup uses the node's own id (already `<slug>.<short>`)
  // rather than `kind` (the generic 'spec node' label nodeTypesForLayer sets).
  // Foreign nodes (inter-layer) render as `drv-foreign-node` and navigate to their
  // home layer on click rather than selecting within the current layer.
  const renderPillNode = useCallback(
    (node: GraphNodeData, selected: boolean, hierarchy?: GraphNodeHierarchyMeta) => {
      const isForeignNode = interLayerData.foreignNodeIds.has(node.id);
      const handleForeignNodeClick = isForeignNode
        ? () => navigateToElement(node.id, node.domainColor ?? '')
        : undefined;
      const handleNodeClick = handleForeignNodeClick || selectFromCanvas;

      const content = (
        <PillNode
          id={node.id}
          label={node.label}
          kind={node.kind}
          domainColor={node.domainColor}
          selected={selected}
          onSelect={handleNodeClick}
          spec={specRaw}
          typeId={isSpec ? shortName(node.domainColor ?? '', node.id) : undefined}
          hasChildren={hierarchy?.hasChildren}
          collapsed={hierarchy?.collapsed}
          hiddenDescendantCount={hierarchy?.hiddenDescendantCount}
          onToggleCollapse={hierarchy?.onToggleCollapse}
        />
      );

      if (!isForeignNode) return content;

      return (
        <div
          className="drv-foreign-node"
          data-testid={`foreign-node-wrapper-${node.id}`}
        >
          {content}
        </div>
      );
    },
    [selectFromCanvas, navigateToElement, specRaw, isSpec, interLayerData.foreignNodeIds],
  );

  // Model-only click-to-select — see useEdgeInteraction's doc comment for
  // why there's no hover half here. Spread directly onto GraphCanvas below.
  const { selectedEdgeId, edgeSelectionProps } = useEdgeInteraction();

  const edges = useMemo((): GraphEdgeData[] => {
    if (!layerId) return [];
    if (isSpec) return specEdgesForLayer(specRaw, layerId);

    const intraLayerEdges = modelEdgesForLayer(model, layerId, index);
    const allEdges = [...intraLayerEdges, ...interLayerData.crossEdges];

    return allEdges.map((edge) =>
      edge.id === selectedEdgeId || edge.id === highlightedEdgeId
        ? { ...edge, variant: 'hot' }
        : edge,
    );
  }, [isSpec, specRaw, model, layerId, index, selectedEdgeId, highlightedEdgeId, interLayerData.crossEdges]);

  // Predicate explanation for a hovered graph edge (Model view only — edges
  // only carry model edge metadata there). Rendered by us, not through
  // GraphCanvas's edgeTooltip prop: heimdall pins that tooltip above the edge
  // midpoint, which is exactly where the predicate label sits, so it covered
  // the thing it explains. Instead it's the same TooltipCard the layer/element
  // pills use (RichTooltip), anchored to the edge's label and placed on a side
  // with room (see ui/edgeTooltipAnchor.ts). `track` follows the label if the
  // canvas pans or zooms while it's open; `passThrough` keeps it from getting
  // between the pointer and the graph.
  //
  // Held back until the pointer has rested on the edge for
  // PREDICATE_TOOLTIP_DELAY_MS: an edge is also a click target (select it).
  // GraphCanvas's onEdgeHover feeds a local timer (useHoverDwell) — never the
  // store or the `edges` memo, which would re-run the layout.
  //
  // KNOWN A11Y GAP (#538): this only opens on pointer hover, so the
  // predicate-definition prose isn't reachable from the keyboard here. The
  // edge's own aria-label ("{predicate}: {source} to {target}") still carries
  // the predicate and endpoints, and the EdgeInspector (open on click/Enter)
  // shows the same PredicateTooltip, which does open on focus.
  const { dwelledId: dwelledEdgeId, onHover: onEdgeHover } = useHoverDwell(PREDICATE_TOOLTIP_DELAY_MS);
  const edgeTooltipContent = useMemo(() => {
    if (isSpec || !dwelledEdgeId) return null;
    const meta = edgeMetadata(model, dwelledEdgeId, index, specRaw);
    if (!meta) return null;
    return (
      <PredicateTooltipContent
        predicate={meta.predicate}
        sourceTypeLabel={meta.sourceNode.type}
        destinationTypeLabel={meta.targetNode.type}
        data-testid="edge-predicate-tooltip"
      />
    );
  }, [isSpec, dwelledEdgeId, model, index, specRaw]);

  const slug = layerId ?? '';
  const standard = spec.byLayer[slug]?.standard || layerStandard(slug);

  const eyebrowText = isSpec
    ? `META-MODEL${standard ? ` · ${standard}` : ''}`
    : `INSTANCE MODEL${standard ? ` · ${standard}` : ''}`;

  const title = layerId
    ? isSpec
      ? `${layerLabel(slug)} schema`
      : layerLabel(slug)
    : isSpec
      ? 'Schema'
      : 'Model';

  const metaText = useMemo(() => {
    if (!layerId) return '';
    // No count until it's real: an ellipsis while loading, nothing if the read failed.
    if (graphState !== 'ready') return graphState === 'loading' ? '…' : '';
    if (isSpec) {
      const typeCount = spec.byLayer[slug]?.typeCount ?? 0;
      const relCount = intraRelCount(specRaw, slug);
      // The graph draws only the within-layer relationship schemas; say so
      // (the layer page counts all of them, #561).
      return `${typeCount} node types · ${relCount} within-layer relationships`;
    }
    return `${model.countsByLayer[slug] ?? 0} elements`;
  }, [isSpec, layerId, slug, spec, specRaw, model, graphState]);

  const emptyMessage = isSpec
    ? 'select a layer to view its schema'
    : 'select a layer to view its instance model';
  const noContentMessage = isSpec
    ? 'no node types in this layer'
    : 'no elements in this layer';

  // Page mode overrides the header with the active record's own eyebrow /
  // title / id chip / meta / swatch color (design's `pg ? override : default`).
  // A page built before its reads answered would count nothing as a fact.
  const shownPg = isPage && pageState === 'ready' ? pg : null;
  const headerColor = shownPg ? shownPg.color : layerColor(slug);
  const headerEyebrow = shownPg ? shownPg.eyebrow : eyebrowText;
  const headerTitle = shownPg ? shownPg.title : title;
  const headerIdChip = shownPg ? shownPg.idChip : (layerId ?? view);
  const headerMeta = shownPg ? shownPg.meta : metaText;

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
        background: 'rgb(var(--canvas-bg))',
        borderTopLeftRadius: 8,
        overflow: 'hidden',
      }}
      data-testid="canvas"
    >
      <PageHeader
        className="canvas-header"
        style={{ flex: 'none', padding: '16px 22px 14px' }}
        eyebrow={
          <>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 3,
                flex: 'none',
                background: headerColor,
                display: 'inline-block',
              }}
            />
            <span>{headerEyebrow}</span>
          </>
        }
        title={headerTitle}
        idChip={headerIdChip}
        actions={
          <>
            <span
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: 11,
                color: 'rgb(var(--canvas-fg-3))',
                marginRight: 8,
              }}
              data-testid="canvas-meta"
            >
              {headerMeta}
            </span>
            {!isPage && layerId && <GraphHeaderControls />}
            <SegmentedControl
              value={mode}
              onChange={(v) => setMode(v as 'graph' | 'page')}
              options={MODE_OPTIONS}
              data-testid="canvas-mode-toggle"
            />
          </>
        }
      />

      <div
        ref={canvasAreaRef}
        style={{ flex: 1, position: 'relative', minHeight: 0 }}
      >
        {isPage ? (
          !layerId ? (
            <CanvasEmptyState message={emptyMessage} />
          ) : pageState !== 'ready' ? (
            <LoadStatus
              state={pageState}
              error={modelState === 'error' ? 'The model could not be loaded.' : 'The spec could not be loaded.'}
              style={canvasMessageStyle}
              data-testid="canvas-load-status"
            />
          ) : !pg ? (
            <CanvasEmptyState message="select a node to view its page" />
          ) : (
            <PageView pg={pg} />
          )
        ) : (
          <>
            {!layerId ? (
              <CanvasEmptyState message={emptyMessage} />
            ) : graphState !== 'ready' ? (
              <LoadStatus
                state={graphState}
                error={isSpec ? 'The spec could not be loaded.' : 'The model could not be loaded.'}
                style={canvasMessageStyle}
                data-testid="canvas-load-status"
              />
            ) : nodes.length === 0 ? (
              <CanvasEmptyState message={noContentMessage} />
            ) : (
              <>
                {tracing && layered && traceId ? (
                  <TraceView
                    layered={layered}
                    traceId={traceId}
                    selectedId={selectedId}
                    centerOnSelect={centerOnSelect}
                    onSelect={selectFromTrace}
                    onBackgroundClick={() => clearGraphSelection(layerId)}
                    fullscreenContainerRef={canvasAreaRef}
                  />
                ) : shownView === 'type-lanes' ? (
                  <TypeLanesView
                    layerId={layerId}
                    nodes={typeNodes}
                    edges={typeEdges}
                    spec={spec.byLayer[layerId]}
                    selectedId={selectedId}
                    centerOnSelect={centerOnSelect}
                    onSelect={selectFromCanvas}
                    onBackgroundClick={() => clearGraphSelection(layerId)}
                    fullscreenContainerRef={canvasAreaRef}
                    viewportProps={viewportHistoryProps}
                    canvasKey={canvasKey}
                  />
                ) : shownView === 'type-hive' ? (
                  <TypeHiveView
                    layerId={layerId}
                    nodes={typeNodes}
                    edges={typeEdges}
                    spec={spec.byLayer[layerId]}
                    selectedId={selectedId}
                    onSelect={selectFromCanvas}
                    onClear={() => clearGraphSelection(layerId)}
                  />
                ) : (
                <GraphCanvas
                  key={canvasKey}
                  nodes={nodes}
                  edges={edges}
                  selectedNodeId={selectedId ?? undefined}
                  onNodeSelect={(id) => {
                    if (interLayerData.foreignNodeIds.has(id)) {
                      const target = index.byUuid.get(id);
                      if (target) navigateToElement(target.id, target.layer_id);
                    } else {
                      selectFromCanvas(id);
                    }
                  }}
                  {...(!isSpec ? edgeSelectionProps : {})}
                  onEdgeHover={!isSpec ? onEdgeHover : undefined}
                  onBackgroundClick={() => clearGraphSelection(layerId)}
                  renderNode={!isSpec && nodeDisplay === 'card' ? renderCardNode : renderPillNode}
                  centerOnSelect={centerOnSelect}
                  {...viewportHistoryProps}
                  fullscreenContainerRef={canvasAreaRef}
                  layout={graphLayout}
                  nodeMargin={nodeMargin}
                  showClusterBoundaries={showClusterBoundaries}
                  isStructuralEdge={isStructuralEdge}
                  showAllRelations={showAllRelations}
                  toolbarPosition="bottom-left"
                  fitView
                  fitPadding={40}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                  }}
                />
                )}
                {/* Floats over the graph itself (top-left) — same card
                    language as the built-in bottom-left GraphToolbar. Its
                    settings only apply to the mixed graph. */}
                {!byType && !tracing && <GraphControls />}
                {dwelledEdgeId && edgeTooltipContent && (
                  <TooltipCard
                    key={dwelledEdgeId}
                    getAnchorRect={() => edgeTooltipAnchorRect(canvasAreaRef.current, dwelledEdgeId)}
                    content={edgeTooltipContent}
                    track
                    passThrough
                    data-testid="edge-predicate-tooltip-card"
                  />
                )}
              </>
            )}
            {/* Floats over this relative wrapper's right edge (Heimdall
                DetailDrawer) — auto-hides when nothing's selected, same
                whether the graph or an empty state is showing underneath. */}
            <Inspector />
          </>
        )}
      </div>
    </div>
  );
}

export default Canvas;
