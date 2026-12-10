/**
 * UI store — drives the static 4-pane shell (view / layer / selection /
 * changeset, canvas dark mode, chat drawer, responsive width, and the nav
 * tree's expanded sections + layers).
 *
 * This is the single source of truth for presentation state. Data state lives
 * in React Query (see `data/`); connection state lives in `connectionStore`.
 *
 * A subset of fields persist to localStorage (see `partialize` below) — the
 * canvas theme, DrBot's open/closed state, panel size and dock state, and the graph
 * layout/display settings (graphLayout/showClusterBoundaries/
 * showAllRelations/nodeMarginPreset/nodeDisplay/showInterLayerNodes/modelView), and the
 * Model inspector's follow depth (inspectorFollow). Navigation state (view/layerId/
 * selectedId/changesetId/mode/focus/expanded*, and the Architecture view's c4Level/
 * c4Scope/c4SelectedId/c4ChangesetId/c4BuiltId) is deliberately NOT persisted
 * here — that's the URL router's job (see router.tsx), so the two mechanisms
 * don't fight over which one is authoritative for "where you are."
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { ScopedViewport } from './graphViewport';
import { FOLLOW_DEPTHS, type FollowDepth } from '../data/followDepth';
import { levelHasScope, type ArchitectureLevel } from '../data/c4/c4Level';
import type { GraphMove, GraphMoveKind } from '../routes/historyPolicy';
import { normalizeGroups } from '../routes/shellParams';
import {
  CHAT_DOCK_DEFAULT_WIDTH,
  CHAT_PANEL_DEFAULT,
  clampDockWidth,
  clampPanelSize,
  type ChatPanelSize,
} from './chatPanelLayout';

/** The Coverage view's tabs (#718, #719): the layer-pair heat map, a pair's element matrix, the spec's rules. */
export type CoverageTab = 'map' | 'matrix' | 'rules';

/** The Trace's drawing (#716): the layer lanes, or the 3D layer stack (a second tier). */
export type TraceMode = 'lanes' | 'stack';
/** What the Coverage heat map counts: link types (used of allowed) or the model's links. */
export type CoverageMetric = 'types' | 'links';

export type ViewKind = 'model' | 'spec' | 'changesets' | 'architecture';
export type CanvasMode = 'graph' | 'page';
export type PageFocus = 'layer' | 'node';
/** The layouts offered in the header's Layout control. heimdall-ui also has
 *  force, galaxy and radial-tree; they were dropped from the picker as less
 *  useful for DR layers, and a persisted one falls back to 'organic'. */
export type GraphLayout = 'force-clustered' | 'organic' | 'orthogonal';
export type NodeMarginPreset = 'tight' | 'default' | 'wide';
export type NodeDisplay = 'card' | 'pill';
/** What the Model view's graph mode draws (#594): the mixed graph (Layout
 *  applies), or the layer's elements grouped by node type as lanes or a hive.
 *  "type" here is a DR node type; Heimdall calls these bands "layers". */
export type ModelView = 'graph' | 'type-lanes' | 'type-hive';
/** The Impact lanes' node labels (heimdall-ui's `LaneNodeLabels`). */
export type ImpactLabels = 'reached' | 'all';
/** What moved a canvas's viewport, as `setGraphViewport` records it (heimdall-ui's
 *  `GraphViewportCause` plus `dwell`, the user's own pan or zoom settling). */
export type ViewportMoveCause =
  | { kind: 'dwell' }
  | { kind: 'center-on-select'; nodeId: string }
  | { kind: 'fit'; reason: string }
  | { kind: 'imperative' };

/** The next graph move after `s`'s last one. */
function nextMove(s: { graphMove: GraphMove | null }, kind: GraphMoveKind, target: string | null): GraphMove {
  return { seq: (s.graphMove?.seq ?? 0) + 1, kind, target, at: Date.now() };
}

interface UiState {
  view: ViewKind;
  layerId: string | null;
  selectedId: string | null;
  /** Selected Model graph edge (a link id), mutually exclusive with `selectedId`
   *  — selecting one always clears the other. Drives the Inspector's
   *  edge branch (source/edge/destination) and round-trips through the URL's
   *  `?edge=` param, same as `selectedId`'s `?node=`. Edges only exist in the
   *  Model view's graph, so nothing else needs to clear this on a Schema
   *  selection beyond the existing view-switch clearing.
   *  Edge ids are volatile — any relationship change permanently removes one.
   *  `Inspector.tsx` detects when this no longer resolves via `edgeMetadata()`
   *  (a WS `model` update dropped the link, or a bookmarked `?edge=` never
   *  matched anything) and calls `clearEdgeSelection()` below, which also
   *  flows through to strip the dead `?edge=` param from the URL via the
   *  normal store → URL sync in `router.tsx`. `router.tsx` additionally
   *  validates a deep-linked `?edge=` against the loaded model before ever
   *  restoring it into this field, so a stale bookmark never round-trips
   *  through a visible (if momentary) selection. */
  selectedEdgeId: string | null;
  /** Edge currently rendered with the `variant: 'hot'` highlight —
   *  driven by hover (see `useEdgeInteraction`), independent of click
   *  selection: hovering a different edge than the selected one previews it
   *  without disturbing `selectedEdgeId`. Not persisted or URL-synced —
   *  purely a transient visual cue. */
  highlightedEdgeId: string | null;
  changesetId: string | null;
  /** Changesets view: the change (sequence number) open in the review
   *  inspector. Cleared with every changeset switch; not persisted. */
  changeSeq: number | null;
  /** Changesets view: the Review list or the Impact lanes. Not persisted. */
  changesetTab: 'changes' | 'impact';
  /** Impact tab: the element whose reach it shows alone (null: every change). Not persisted. */
  impactFocus: string | null;
  /** Impact tab: the lanes' node labels (Reached / All). Not persisted. */
  impactLabels: ImpactLabels;
  /** The lanes or groups opened in the graph shown: the Model by-type lanes'
   *  folded types (`more:<type>`, by type) or the Impact tab's type groups
   *  (`group:<layer>|<type>`, by `<layer>|<type>`). Sorted, no duplicates.
   *  Cleared when the layer, changeset or view changes. The URL's `?open=`. */
  openGroups: string[];
  /** Model view: the element whose trace across layers the canvas draws as
   *  lanes (#648), a model element's UUID; null: the View control's own choice.
   *  Not persisted: the URL's `?trace=`. Cleared by anything that leaves it: a
   *  View choice, another layer, view or element opened from outside the trace. */
  traceId: string | null;
  /** Model view, Trace: how the trace is drawn, Lanes or the 3D Stack (#716). Not
   *  persisted: the URL's `?tab=stack` (absent: Lanes), read only while a trace is open. */
  traceMode: TraceMode;
  /** The last deliberate move in a graph (#619): a selection, focus, expand,
   *  recentre, dwell or fit, written in the same store write as the state it
   *  changes. The router reads a new one (by `seq`) to decide push / replace /
   *  coalesce (routes/historyPolicy.ts). Restores write none. Not persisted. */
  graphMove: GraphMove | null;
  /** Architecture view: which C4 diagram is drawn. Not persisted (the URL's `?level=`). */
  c4Level: ArchitectureLevel;
  /** Architecture view, Component level: the C4 element whose parts are shown
   *  (null: the default container). A C4 element id, see data/c4/c4Model.ts.
   *  Not persisted (the URL's `?scope=`). */
  c4Scope: string | null;
  /** Architecture view: the selected box (a C4 element id). Not persisted. */
  c4SelectedId: string | null;
  /** Architecture view: the changeset laid over the C4 diagrams (null: none).
   *  A staged one reads forward, an applied one reverted. Its own field, never
   *  the Changesets view's `changesetId`. Not persisted (the URL's `?changeset=`
   *  on an Architecture URL). */
  c4ChangesetId: string | null;
  /** Architecture view: the as-built changeset `c4ChangesetId` (a plan) is
   *  compared with (null: no comparison, the plain overlay). Not persisted (the
   *  URL's `?built=`). */
  c4BuiltId: string | null;
  /** Architecture view, Coverage level (#718): the open tab. The layer pair it is about is `c4Scope`
   *  (`pairKey`: `<source>:<target>`, null: none); `rules` is the Rules tab (#719). Not persisted (`?tab=`). */
  coverageTab: CoverageTab;
  /** Architecture view, Coverage level: what the heat map counts. Not persisted (`?metric=links`). */
  coverageMetric: CoverageMetric;
  canvasDark: boolean;
  chatOpen: boolean;
  /** The floating DrBot panel's size (#597), persisted; see chatPanelLayout. */
  chatPanelSize: ChatPanelSize;
  /** DrBot docked as a column instead of floating (opt-in), persisted. */
  chatDocked: boolean;
  chatDockWidth: number;
  /** The docked column folded to its rail tab, persisted. */
  chatDockCollapsed: boolean;
  /** True while the floating panel takes the Inspector drawer's place (a
   *  narrow graph area); the drawer stays closed until DrBot closes. Written
   *  by ChatDrawer, read by Inspector. Not persisted. */
  chatCoversDrawer: boolean;
  /** The Inspector drawer's width (its own left-edge handle resizes it), shared
   *  so the DrBot panel can step left of it. Not persisted. */
  inspectorWidth: number;
  /** Whether the Inspector drawer has something to show (written by Inspector
   *  while mounted). Not persisted. */
  inspectorHasContent: boolean;
  /** Main-panel mode for Model/Schema: the live graph, or the page-view detail scaffold. */
  mode: CanvasMode;
  /** Bumped by every deliberate navigation action (navigateToElement,
   *  navigateToElementWithEdge, navigateToSpecNode). The router uses it to
   *  push a browser history entry for those even when they land in the same
   *  layer, while plain on-canvas selection only replaces the entry. Not
   *  persisted. */
  navSeq: number;
  /** Last settled viewport of the Model/Schema graph, tagged with the canvas
   *  it belongs to (see ui/graphViewport.ts). Written by Canvas when the user
   *  stops panning/zooming or the canvas recentres itself, and by the router
   *  from `?vp=` on a deep link or back/forward. Not persisted: the URL owns it. */
  graphViewport: ScopedViewport | null;
  /** Which record the page view renders when `mode === 'page'` — the active
   *  layer's overview, or the selected node's detail. Set by the same
   *  selection actions that drive `selectedId` (see each action below). */
  focus: PageFocus;
  /** Section ids currently expanded in the nav tree (e.g. 'model'). */
  expandedSections: Set<string>;
  /** Layer keys currently expanded in the nav tree (e.g. 'model:data-model'). */
  expandedLayers: Set<string>;

  /** GraphCanvas layout engine for the Model/Schema graph. Global (not per-layer),
   *  same as canvasDark/mode. Defaults to 'organic' (heimdall-ui 0.9.0): no overlaps,
   *  the fewest edge crossings and the most legible nodes at fit across every DR layer. */
  graphLayout: GraphLayout;
  /** Whether force-clustered draws a boundary circle per top-level group. No
   *  effect under the other layouts. */
  showClusterBoundaries: boolean;
  /** Whether every edge is shown, or only edges GraphCanvas classifies as
   *  structural (see data/predicates.ts). Defaults to true (every edge visible)
   *  to match pre-Heimdall-0.6.0 behavior — 'Structural' is the new opt-in filter. */
  showAllRelations: boolean;
  /** nodeMargin preset for force/force-clustered (galaxy already defaults to the
   *  'tight' behavior). 'default' leaves nodeMargin unset (GraphCanvas's own
   *  per-engine default). */
  nodeMarginPreset: NodeMarginPreset;
  /** Model graph node presentation: 'card' shows type + intra/inter-layer
   *  connection counts (see data/modelGraph.ts's nodesWithCardData), 'pill' is
   *  the original compact GraphNode. Only meaningful in the Model view — the
   *  Schema view's node-type graph always uses the default pill. Defaults to
   *  'card'. */
  nodeDisplay: NodeDisplay;
  /** Whether to show directly-linked foreign (other-layer) nodes on the Model
   *  graph. Defaults to true. Only meaningful in the Model view. */
  showInterLayerNodes: boolean;
  /** Model view only: Graph, Lanes by type or Hive by type. Defaults to
   *  'graph'. Persisted like the layout. */
  modelView: ModelView;
  /** How many layers past the direct links the Model inspector follows the
   *  selection's reach (0 = direct links only). Defaults to 1. */
  inspectorFollow: FollowDepth;

  setView: (view: ViewKind) => void;
  selectLayer: (layerId: string) => void;
  /**
   * Select a node/element by id (always sets `focus: 'node'`). Takes a
   * non-nullable id on purpose — pairing `selectedId: null` with
   * `focus: 'node'` would be an inconsistent state (page-mode's `focus`
   * implies a real node is selected). Use `selectLayer` to clear back to a
   * layer-level selection instead of calling this with `null`.
   */
  selectNode: (selectedId: string) => void;
  /** Select a node clicked in the graph canvas (current layer): a graph move. */
  selectGraphNode: (selectedId: string) => void;
  /** Select an edge clicked in the Model graph: a graph move (`selectEdge` is the restore). */
  selectGraphEdge: (edgeId: string) => void;
  /** Clear the graph's selection back to its layer (a background click): a graph move. */
  clearGraphSelection: (layerId: string) => void;
  /** Select an edge clicked in the Model graph (a link id) — clears any node
   *  selection (mutually exclusive). */
  selectEdge: (edgeId: string) => void;
  /** Edge currently previewed as `variant: 'hot'` via hover; `null` clears it.
   *  See `highlightedEdgeId` above. */
  setHighlightedEdgeId: (edgeId: string | null) => void;
  /** Clears `selectedEdgeId`/`highlightedEdgeId` only, leaving every other
   *  selection field untouched — used when the currently-selected edge no
   *  longer resolves against the loaded model (a WS `model` update removed
   *  the link, or a deep-linked `?edge=` id never existed). Deliberately NOT
   *  `selectLayer`/`selectEdge(null)`: those reset `focus`/`selectedId` too,
   *  which would incorrectly disturb an unrelated node selection made after
   *  the edge went stale. */
  clearEdgeSelection: () => void;
  /**
   * Navigate to an element by id, switching the active layer when it lives in
   * another layer (cross-layer relationship navigation). Stays in the Model
   * view and keeps the nav tree's section/layer expanded.
   */
  navigateToElement: (elementId: string, layerId: string) => void;
  /**
   * Same as `navigateToElement`, but also sets `highlightedEdgeId` and forces
   * `mode: 'graph'` so the arriving GRAPH (not the page-view scaffold, which
   * renders no edges at all) renders the given edge in its `hot` variant
   * (clicking an edge predicate reference navigates to the edge's source
   * node with the edge highlighted) — unlike every other navigation action
   * here, which deliberately leaves `mode` alone
   * ("mode toggle persists across selections"), this one's entire point is
   * showing the graph, so forcing it is the correct exception rather than a
   * violation of that rule. The highlight is transient — every other explicit
   * selection action clears `highlightedEdgeId` back to `null` (see each
   * action below), so it never lingers past the next click.
   */
  navigateToElementWithEdge: (elementId: string, layerId: string, edgeId: string) => void;
  /**
   * Navigate to a spec node-type by its `spec_node_id`, switching the active
   * layer when it lives in another layer (cross-layer relationship navigation
   * in the Schema view). Stays in the Schema view and keeps the nav tree's
   * section/layer expanded.
   */
  navigateToSpecNode: (specNodeId: string, layerId: string) => void;
  selectChangeset: (changesetId: string | null) => void;
  /** Open a change of the selected changeset in the review inspector (null: the changeset overview). */
  selectChange: (seq: number | null) => void;
  /**
   * Another checkout is shown: drop what was selected in the one before
   * (elements, changesets, C4 boxes and the viewport are that checkout's). The
   * view, mode and layer stay: every checkout has the same layers.
   */
  clearCheckoutSelection: () => void;
  setChangesetTab: (tab: 'changes' | 'impact') => void;
  /** Focus one element in the Impact tab (null: every change); a focus switches to Impact. A graph move. */
  focusImpact: (elementId: string | null) => void;
  setImpactLabels: (labels: ImpactLabels) => void;
  /** Open a folded lane or group (see `openGroups`): a graph move. */
  openGroup: (id: string) => void;
  /** Set the opened lanes / groups without a move (the URL, a reset). */
  restoreOpenGroups: (ids: readonly string[]) => void;
  /** Close an opened lane or group again (`openGroup`'s undo): a graph move of its own. */
  closeGroup: (id: string) => void;
  /** Open the trace of an element in the Model view (#648): a destination (it
   *  pushes a history entry) that keeps the element selected. */
  openTrace: (elementId: string, layerId: string) => void;
  /** A click on an element inside the trace: selects it (and its layer), the trace stays. */
  selectTraceNode: (elementId: string, layerId: string) => void;
  /** Back / Forward and deep links: the URL's `?trace=`. A write of no move. */
  restoreTrace: (traceId: string | null) => void;
  /** Choose Lanes or Stack: a destination (it pushes history, as the Coverage tab does). */
  setTraceMode: (mode: TraceMode) => void;
  /** Back / Forward and deep links: the URL's `?tab=`. A write of no move. */
  restoreTraceMode: (mode: TraceMode) => void;
  /** Restore the Changesets view from the URL in one write, without a move:
   *  the open changeset, tab, reviewed change, Impact focus and open groups. */
  restoreChangeset: (state: {
    changesetId: string | null;
    tab: 'changes' | 'impact';
    seq: number | null;
    focus: string | null;
    open: readonly string[];
  }) => void;
  /** Open a C4 diagram: a deliberate navigation (pushes history), clears the
   *  selected box. `scope` only matters at the Component level. The overlaid
   *  changeset stays unless `options.changesetId` is given (null clears it):
   *  the Changesets view's "Open in Architecture" opens view, diagram and
   *  overlay in one step. */
  showC4: (level: ArchitectureLevel, scope?: string | null, options?: { changesetId?: string | null; builtId?: string | null }) => void;
  /** Open the Coverage view on a layer pair (`pairKey`, null: none) and tab: a deliberate navigation (pushes
   *  history). The metric stays. */
  showCoverage: (pair: string | null, tab?: CoverageTab) => void;
  /** Change what the heat map counts: a navigation too (it is in the URL). */
  setCoverageMetric: (metric: CoverageMetric) => void;
  /** Restore the Coverage tab and metric from the URL: no history push. */
  restoreCoverage: (tab: CoverageTab, metric: CoverageMetric) => void;
  /** Lay a changeset over the current C4 diagram (null: none). A deliberate
   *  navigation (pushes history); keeps the level, scope and selected box (a
   *  box that only the old overlay drew is for the canvas to let go of). The
   *  same id again is a no-op. `builtId` compares it with that as-built
   *  changeset instead (null, the default: the plain overlay). */
  showC4Overlay: (changesetId: string | null, builtId?: string | null) => void;
  /** Select a box on the current C4 diagram (null clears): a graph move. */
  selectC4: (id: string | null) => void;
  /** Drop the selected box without a move (the drawn diagram no longer holds it). */
  clearC4Selection: () => void;
  /** Restore a C4 diagram from the URL: no history push. `changesetId` /
   *  `builtId` undefined leave the overlay / comparison as they are. */
  restoreC4: (
    level: ArchitectureLevel,
    scope: string | null,
    selectedId: string | null,
    changesetId?: string | null,
    builtId?: string | null,
  ) => void;
  /** Switch the main panel between the live graph and the page-view scaffold.
   *  Persists across layer/node selections (design's "mode toggle persists"). */
  setMode: (mode: CanvasMode) => void;
  toggleCanvasDark: () => void;
  /** Topbar launcher: opens DrBot, expands a collapsed dock, or closes it. */
  toggleChat: () => void;
  openChat: () => void;
  closeChat: () => void;
  setChatPanelSize: (size: ChatPanelSize) => void;
  setChatDocked: (docked: boolean) => void;
  setChatDockWidth: (width: number) => void;
  setChatDockCollapsed: (collapsed: boolean) => void;
  setChatCoversDrawer: (covers: boolean) => void;
  setInspectorWidth: (width: number) => void;
  setInspectorHasContent: (hasContent: boolean) => void;
  /** Toggle a nav section's expanded state and activate its view. */
  toggleSection: (sectionId: string) => void;
  /** Toggle a layer row's expanded state under a section. */
  toggleLayer: (sectionId: string, layerId: string) => void;
  /** Open or close a layer row without selecting it (the row's chevron). */
  toggleLayerExpanded: (sectionId: string, layerId: string) => void;
  setGraphLayout: (layout: GraphLayout) => void;
  toggleClusterBoundaries: () => void;
  toggleShowAllRelations: () => void;
  setNodeMarginPreset: (preset: NodeMarginPreset) => void;
  setNodeDisplay: (nodeDisplay: NodeDisplay) => void;
  toggleShowInterLayerNodes: () => void;
  setModelView: (modelView: ModelView) => void;
  setInspectorFollow: (inspectorFollow: FollowDepth) => void;
  /** Record (or, with null, drop) the viewport. `cause` marks it as a graph
   *  move (a dwell, a recentre, a fit); without one it is a restore. */
  setGraphViewport: (graphViewport: ScopedViewport | null, cause?: ViewportMoveCause) => void;
}

/** The Inspector drawer's initial width in px (it was a fixed 320px sidebar). */
export const DEFAULT_INSPECTOR_WIDTH = 320;

/** The nav's expanded sections with only `section` open. */
function onlySection(section: string): Set<string> {
  return new Set([section]);
}

function applyCanvasDark(dark: boolean): void {
  if (typeof document !== 'undefined') {
    document.body.classList.toggle('dark-canvas', dark);
  }
}

/** The key of a layer row's open state in `expandedLayers`: `<section>:<layer slug>`. */
export const layerKey = (sectionId: string, layerId: string) =>
  `${sectionId}:${layerId}`;

/** localStorage key for the persisted preference subset (see the module doc
 *  comment above for exactly which fields). Exported for tests. */
export const PERSIST_KEY = 'dr-viewer-ui-preferences';

/** window-guarded storage passthrough — safe to import in a non-browser
 *  context (SSR, a Node-env test file with no happy-dom pragma) without
 *  crashing at module-load time, matching this file's existing
 *  `typeof window !== 'undefined'` guards elsewhere. */
const safeStorage = {
  getItem: (name: string) =>
    typeof window !== 'undefined' ? window.localStorage.getItem(name) : null,
  setItem: (name: string, value: string) => {
    if (typeof window !== 'undefined') window.localStorage.setItem(name, value);
  },
  removeItem: (name: string) => {
    if (typeof window !== 'undefined') window.localStorage.removeItem(name);
  },
};

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      view: 'model',
      layerId: null,
      selectedId: null,
      selectedEdgeId: null,
      highlightedEdgeId: null,
      changesetId: null,
      changeSeq: null,
      changesetTab: 'changes',
      impactFocus: null,
      impactLabels: 'reached',
      openGroups: [],
      graphMove: null,
      c4Level: 'context',
      c4Scope: null,
      c4SelectedId: null,
      c4ChangesetId: null,
      c4BuiltId: null,
      coverageTab: 'map',
      coverageMetric: 'types',
      // A first visit (nothing persisted yet) gets a light canvas and DrBot
      // closed, at any width (#596, #597). A later explicit choice via
      // toggleCanvasDark / toggleChat persists and overrides these.
      canvasDark: false,
      chatOpen: false,
      chatPanelSize: CHAT_PANEL_DEFAULT,
      chatDocked: false,
      chatDockWidth: CHAT_DOCK_DEFAULT_WIDTH,
      chatDockCollapsed: false,
      chatCoversDrawer: false,
      inspectorWidth: DEFAULT_INSPECTOR_WIDTH,
      inspectorHasContent: false,
      mode: 'graph',
      navSeq: 0,
      graphViewport: null,
      focus: 'layer',
      expandedSections: new Set<string>(['model']),
      expandedLayers: new Set<string>(),
      graphLayout: 'organic',
      showClusterBoundaries: true,
      showAllRelations: true,
      nodeMarginPreset: 'default',
      nodeDisplay: 'card',
      showInterLayerNodes: true,
      modelView: 'graph',
      traceId: null,
      traceMode: 'lanes',
      inspectorFollow: 1,

      // A view change opens that view's section alone (the nav is an
      // accordion: opening a section collapses its siblings, #560).
      setView: (view) =>
        set((s) =>
          s.view === view ? { view } : { view, expandedSections: onlySection(view), openGroups: [], traceId: null },
        ),

      selectLayer: (layerId) =>
        set((s) => {
          const expandedLayers = new Set(s.expandedLayers);
          expandedLayers.add(layerKey(s.view, layerId));
          return {
            layerId,
            selectedId: null,
            selectedEdgeId: null,
            highlightedEdgeId: null,
            focus: 'layer',
            expandedSections: onlySection(s.view),
            expandedLayers,
            ...(s.layerId !== layerId ? { openGroups: [] } : {}),
            // Another layer from the nav tree leaves the trace behind.
            traceId: null,
          };
        }),

      clearGraphSelection: (layerId) =>
        set((s) => ({
          layerId,
          selectedId: null,
          selectedEdgeId: null,
          highlightedEdgeId: null,
          focus: 'layer',
          ...(s.layerId !== layerId ? { openGroups: [] } : {}),
          // A clear is its own step: target null never coalesces with the select it undoes.
          graphMove: nextMove(s, 'select', null),
        })),

      selectNode: (selectedId) =>
        set({ selectedId, selectedEdgeId: null, highlightedEdgeId: null, focus: 'node' }),

      selectGraphNode: (selectedId) =>
        set((s) => ({
          selectedId,
          selectedEdgeId: null,
          highlightedEdgeId: null,
          focus: 'node',
          expandedSections: onlySection(s.view),
          expandedLayers: s.layerId
            ? new Set(s.expandedLayers).add(layerKey(s.view, s.layerId))
            : s.expandedLayers,
          graphMove: nextMove(s, 'select', selectedId),
        })),

      selectGraphEdge: (selectedEdgeId) =>
        set((s) => ({
          selectedEdgeId,
          selectedId: null,
          highlightedEdgeId: null,
          focus: 'layer',
          graphMove: nextMove(s, 'select', selectedEdgeId),
        })),

      selectEdge: (selectedEdgeId) =>
        set({ selectedEdgeId, selectedId: null, highlightedEdgeId: null, focus: 'layer' }),

      setHighlightedEdgeId: (highlightedEdgeId) => set({ highlightedEdgeId }),

      clearEdgeSelection: () => set({ selectedEdgeId: null, highlightedEdgeId: null }),

      navigateToElement: (elementId, layerId) =>
        set((s) => {
          const sameLayer = s.layerId === layerId;
          const expandedLayers = sameLayer
            ? s.expandedLayers
            : new Set(s.expandedLayers).add(layerKey('model', layerId));
          return {
            navSeq: s.navSeq + 1,
            traceId: null,
            view: 'model',
            layerId,
            selectedId: elementId,
            selectedEdgeId: null,
            highlightedEdgeId: null,
            focus: 'node',
            expandedSections: onlySection('model'),
            expandedLayers,
            // Opened groups belong to one view's graph: Impact's `layer|type` ids mean nothing in Model.
            ...(sameLayer && s.view === 'model' && !s.traceId ? {} : { openGroups: [] }),
          };
        }),

      navigateToElementWithEdge: (elementId, layerId, edgeId) =>
        set((s) => {
          const sameLayer = s.layerId === layerId;
          const expandedLayers = sameLayer
            ? s.expandedLayers
            : new Set(s.expandedLayers).add(layerKey('model', layerId));
          return {
            navSeq: s.navSeq + 1,
            traceId: null,
            view: 'model',
            mode: 'graph',
            layerId,
            selectedId: elementId,
            selectedEdgeId: null,
            highlightedEdgeId: edgeId,
            focus: 'node',
            expandedSections: onlySection('model'),
            expandedLayers,
            // Opened groups belong to one view's graph: Impact's `layer|type` ids mean nothing in Model.
            ...(sameLayer && s.view === 'model' && !s.traceId ? {} : { openGroups: [] }),
          };
        }),

      navigateToSpecNode: (specNodeId, layerId) =>
        set((s) => {
          const sameLayer = s.layerId === layerId;
          const expandedLayers = sameLayer
            ? s.expandedLayers
            : new Set(s.expandedLayers).add(layerKey('spec', layerId));
          return {
            navSeq: s.navSeq + 1,
            traceId: null,
            view: 'spec',
            layerId,
            selectedId: specNodeId,
            selectedEdgeId: null,
            highlightedEdgeId: null,
            focus: 'node',
            expandedSections: onlySection('spec'),
            expandedLayers,
            ...(sameLayer && s.view === 'spec' ? {} : { openGroups: [] }),
          };
        }),

      selectChangeset: (changesetId) =>
        set((s) => ({
          view: 'changesets',
          changesetId,
          changeSeq: s.changesetId === changesetId ? s.changeSeq : null,
          changesetTab: s.changesetId === changesetId ? s.changesetTab : 'changes',
          impactFocus: s.changesetId === changesetId ? s.impactFocus : null,
          openGroups: s.changesetId === changesetId && s.view === 'changesets' ? s.openGroups : [],
          highlightedEdgeId: null,
          expandedSections: onlySection('changesets'),
        })),

      restoreChangeset: ({ changesetId, tab, seq, focus, open }) =>
        set({
          view: 'changesets',
          changesetId,
          changesetTab: changesetId ? tab : 'changes',
          changeSeq: changesetId ? seq : null,
          impactFocus: changesetId ? focus : null,
          openGroups: changesetId ? normalizeGroups(open) : [],
          highlightedEdgeId: null,
          expandedSections: onlySection('changesets'),
        }),

      selectChange: (changeSeq) =>
        set((s) => ({
          changeSeq,
          graphMove: nextMove(s, 'select', changeSeq === null ? null : `seq:${changeSeq}`),
        })),
      clearCheckoutSelection: () =>
        set((s) => ({
          selectedId: null,
          selectedEdgeId: null,
          highlightedEdgeId: null,
          changesetId: null,
          changeSeq: null,
          changesetTab: 'changes',
          impactFocus: null,
          openGroups: [],
          // graphMove is kept: its seq must stay monotonic for the router.
          c4Scope: null,
          c4SelectedId: null,
          c4ChangesetId: null,
          c4BuiltId: null,
          graphViewport: null,
          focus: s.layerId ? 'layer' : s.focus,
        })),
      setChangesetTab: (changesetTab) => set({ changesetTab }),
      focusImpact: (impactFocus) =>
        set((s) => ({
          impactFocus,
          ...(impactFocus ? { changesetTab: 'impact' as const } : {}),
          graphMove: nextMove(s, 'focus', impactFocus),
        })),
      setImpactLabels: (impactLabels) => set({ impactLabels }),
      openGroup: (id) =>
        set((s) =>
          s.openGroups.includes(id)
            ? {}
            : { openGroups: normalizeGroups([...s.openGroups, id]), graphMove: nextMove(s, 'expand', id) },
        ),
      restoreOpenGroups: (ids) => set({ openGroups: normalizeGroups(ids) }),
      closeGroup: (id) =>
        set((s) =>
          s.openGroups.includes(id)
            ? { openGroups: s.openGroups.filter((g) => g !== id), graphMove: nextMove(s, 'expand', `close:${id}`) }
            : {},
        ),
      openTrace: (elementId, layerId) =>
        set((s) => ({
          navSeq: s.navSeq + 1,
          view: 'model',
          mode: 'graph',
          traceId: elementId,
          layerId,
          selectedId: elementId,
          selectedEdgeId: null,
          highlightedEdgeId: null,
          focus: 'node',
          openGroups: s.traceId === elementId ? s.openGroups : [],
        })),
      selectTraceNode: (elementId, layerId) =>
        set((s) => ({
          layerId,
          selectedId: elementId,
          selectedEdgeId: null,
          highlightedEdgeId: null,
          focus: 'node',
          expandedLayers: new Set(s.expandedLayers).add(layerKey('model', layerId)),
          graphMove: nextMove(s, 'select', elementId),
        })),
      restoreTrace: (traceId) => set((s) => (s.traceId === traceId ? {} : { traceId })),
      setTraceMode: (traceMode) => set((s) => (s.traceMode === traceMode ? {} : { traceMode, navSeq: s.navSeq + 1 })),
      restoreTraceMode: (traceMode) => set((s) => (s.traceMode === traceMode ? {} : { traceMode })),

      showC4: (c4Level, scope = null, options) =>
        set((s) => ({
          navSeq: s.navSeq + 1,
          view: 'architecture',
          c4Level,
          c4Scope: levelHasScope(c4Level) ? scope : null,
          c4SelectedId: null,
          coverageTab: 'map',
          ...(options && options.changesetId !== undefined
            ? { c4ChangesetId: options.changesetId, c4BuiltId: options.changesetId ? (options.builtId ?? null) : null }
            : {}),
          expandedSections: onlySection('architecture'),
        })),
      showCoverage: (pair, tab = 'map') =>
        set((s) => ({
          navSeq: s.navSeq + 1,
          view: 'architecture',
          c4Level: 'coverage',
          c4Scope: pair,
          c4SelectedId: null,
          coverageTab: tab,
          expandedSections: onlySection('architecture'),
        })),
      setCoverageMetric: (coverageMetric) =>
        set((s) => (s.coverageMetric === coverageMetric ? {} : { coverageMetric, navSeq: s.navSeq + 1 })),
      restoreCoverage: (coverageTab, coverageMetric) =>
        set((s) => (s.coverageTab === coverageTab && s.coverageMetric === coverageMetric ? {} : { coverageTab, coverageMetric })),
      showC4Overlay: (c4ChangesetId, builtId = null) =>
        set((s) =>
          s.c4ChangesetId === c4ChangesetId && s.c4BuiltId === (c4ChangesetId ? builtId : null) && s.view === 'architecture'
            ? {}
            : {
                navSeq: s.navSeq + 1,
                view: 'architecture',
                c4ChangesetId,
                c4BuiltId: c4ChangesetId ? builtId : null,
                expandedSections: onlySection('architecture'),
              },
        ),
      selectC4: (c4SelectedId) =>
        set((s) => ({ c4SelectedId, graphMove: nextMove(s, 'select', c4SelectedId) })),
      clearC4Selection: () => set({ c4SelectedId: null }),
      restoreC4: (c4Level, c4Scope, c4SelectedId, c4ChangesetId, c4BuiltId) =>
        set({
          c4Level,
          c4Scope: levelHasScope(c4Level) ? c4Scope : null,
          c4SelectedId,
          ...(c4ChangesetId !== undefined ? { c4ChangesetId } : {}),
          ...(c4BuiltId !== undefined ? { c4BuiltId } : {}),
        }),

      setMode: (mode) => set({ mode }),

      toggleCanvasDark: () =>
        set((s) => {
          const canvasDark = !s.canvasDark;
          applyCanvasDark(canvasDark);
          return { canvasDark };
        }),

      toggleChat: () =>
        set((s) => {
          // A collapsed dock is open but out of sight: the launcher expands it.
          if (s.chatOpen && s.chatDocked && s.chatDockCollapsed) return { chatDockCollapsed: false };
          return s.chatOpen ? { chatOpen: false } : { chatOpen: true, chatDockCollapsed: false };
        }),
      openChat: () => set({ chatOpen: true, chatDockCollapsed: false }),
      closeChat: () => set({ chatOpen: false }),
      setChatPanelSize: (size) => set({ chatPanelSize: clampPanelSize(size) }),
      setChatDocked: (chatDocked) => set({ chatDocked, chatDockCollapsed: false }),
      setChatDockWidth: (width) => set({ chatDockWidth: clampDockWidth(width) }),
      setChatDockCollapsed: (chatDockCollapsed) => set({ chatDockCollapsed }),
      setChatCoversDrawer: (chatCoversDrawer) => set({ chatCoversDrawer }),
      setInspectorWidth: (inspectorWidth) => set({ inspectorWidth }),
      setInspectorHasContent: (inspectorHasContent) => set({ inspectorHasContent }),

      toggleSection: (sectionId) =>
        set((s) => {
          const viewChanged = s.view !== sectionId;
          // Accordion (#560): another section opens alone; the current view's
          // own section toggles open/closed.
          const expandedSections =
            !viewChanged && s.expandedSections.has(sectionId)
              ? new Set<string>()
              : onlySection(sectionId);
          return {
            view: sectionId as ViewKind,
            expandedSections,
            // selectedId isn't portable across views (a Model instance UUID
            // means nothing in Schema, and vice versa) — clear it on a genuine
            // view switch so a stale cross-view selection doesn't get baked
            // into the URL by the router's store -> URL sync (it would
            // otherwise push e.g. ?layer=apm&node=<stale-model-uuid> onto the
            // Schema view, a dead link nothing resolves). layerId IS portable
            // (both views share the same 12 layer slugs), so it's left as-is —
            // switching sections keeps you on the same layer, just the other
            // view of it. Toggling the ALREADY-active section's own
            // expand/collapse isn't a view switch, so selection is untouched.
            ...(viewChanged
              ? { selectedId: null, selectedEdgeId: null, highlightedEdgeId: null, focus: 'layer' as const, openGroups: [] }
              : {}),
          };
        }),

      toggleLayerExpanded: (sectionId, layerId) =>
        set((s) => {
          const key = layerKey(sectionId, layerId);
          const expandedLayers = new Set(s.expandedLayers);
          if (!expandedLayers.delete(key)) expandedLayers.add(key);
          return { expandedLayers };
        }),

      toggleLayer: (sectionId, layerId) =>
        set((s) => {
          const key = layerKey(sectionId, layerId);
          const expandedLayers = new Set(s.expandedLayers);
          const collapsing = expandedLayers.has(key);
          if (collapsing) {
            expandedLayers.delete(key);
          } else {
            expandedLayers.add(key);
          }
          return {
            view: sectionId as ViewKind,
            layerId,
            selectedId: collapsing ? s.selectedId : null,
            selectedEdgeId: collapsing ? s.selectedEdgeId : null,
            highlightedEdgeId: collapsing ? s.highlightedEdgeId : null,
            focus: collapsing ? s.focus : 'layer',
            expandedSections: onlySection(sectionId),
            expandedLayers,
            ...(s.layerId !== layerId || s.view !== sectionId ? { openGroups: [] } : {}),
            traceId: null,
          };
        }),

      setGraphLayout: (graphLayout) => set({ graphLayout }),

      toggleClusterBoundaries: () =>
        set((s) => ({ showClusterBoundaries: !s.showClusterBoundaries })),

      toggleShowAllRelations: () =>
        set((s) => ({ showAllRelations: !s.showAllRelations })),

      setNodeMarginPreset: (nodeMarginPreset) => set({ nodeMarginPreset }),

      setNodeDisplay: (nodeDisplay) => set({ nodeDisplay }),

      toggleShowInterLayerNodes: () =>
        set((s) => ({ showInterLayerNodes: !s.showInterLayerNodes })),

      setModelView: (modelView) =>
        set((s) => {
          // Choosing a View leaves the trace (and what was opened in it) behind, whichever it is.
          if (s.modelView === modelView && !s.traceId) return {};
          return { modelView, openGroups: [], traceId: null };
        }),

      setInspectorFollow: (inspectorFollow) => set({ inspectorFollow }),

      setGraphViewport: (graphViewport, cause) =>
        set((s) =>
          cause
            ? {
                graphViewport,
                graphMove: nextMove(
                  s,
                  cause.kind === 'dwell' ? 'dwell' : cause.kind === 'center-on-select' ? 'recentre' : 'fit',
                  cause.kind === 'center-on-select' ? cause.nodeId : null,
                ),
              }
            : { graphViewport },
        ),
    }),
    {
      name: PERSIST_KEY,
      version: 1,
      storage: createJSONStorage(() => safeStorage),
      // Only these survive a reload — see the module doc comment for why
      // navigation state is excluded (the URL router owns that instead).
      partialize: (state) => ({
        canvasDark: state.canvasDark,
        chatOpen: state.chatOpen,
        chatPanelSize: state.chatPanelSize,
        chatDocked: state.chatDocked,
        chatDockWidth: state.chatDockWidth,
        chatDockCollapsed: state.chatDockCollapsed,
        graphLayout: state.graphLayout,
        showClusterBoundaries: state.showClusterBoundaries,
        showAllRelations: state.showAllRelations,
        nodeMarginPreset: state.nodeMarginPreset,
        nodeDisplay: state.nodeDisplay,
        showInterLayerNodes: state.showInterLayerNodes,
        modelView: state.modelView,
        inspectorFollow: state.inspectorFollow,
      }),
      // Re-sync body.dark-canvas once hydration lands — covers both "restored
      // a persisted value" and "nothing was persisted, using the light
      // default" (this callback fires either way).
      onRehydrateStorage: () => (state) => {
        if (state) applyCanvasDark(state.canvasDark);
      },
    },
  ),
);

/** Seed `body.dark-canvas` from the initial (hydration-resolved) store state —
 *  localStorage hydration is synchronous, so `getState()` here already
 *  reflects it; this is a belt-and-suspenders call alongside
 *  onRehydrateStorage above, not the only place this runs. */
if (typeof document !== 'undefined') {
  applyCanvasDark(useUiStore.getState().canvasDark);
}

const VALID_GRAPH_LAYOUTS: ReadonlySet<GraphLayout> = new Set([
  'force-clustered',
  'organic',
  'orthogonal',
]);
const VALID_NODE_MARGIN_PRESETS: ReadonlySet<NodeMarginPreset> = new Set([
  'tight',
  'default',
  'wide',
]);
const VALID_NODE_DISPLAYS: ReadonlySet<NodeDisplay> = new Set(['card', 'pill']);
const VALID_MODEL_VIEWS: ReadonlySet<ModelView> = new Set(['graph', 'type-lanes', 'type-hive']);

/** Guards the one place untyped external data (a previous app version's
 *  persisted shape, a hand-edited localStorage value) enters these two
 *  string-union fields — `GraphLayout`/`NodeMarginPreset` are compile-time-only
 *  types at the persist-hydration boundary, so a corrupted/stale value would
 *  otherwise flow straight into "typed" state unchecked. Placed here (after
 *  `create()` has fully resolved, same as the dark-canvas seed above) rather
 *  than in `onRehydrateStorage` so it can safely call `useUiStore.setState`
 *  instead of mutating the hydrated snapshot directly. */
{
  const hydrated = useUiStore.getState();
  const fixes: Partial<UiState> = {};
  if (!VALID_GRAPH_LAYOUTS.has(hydrated.graphLayout)) fixes.graphLayout = 'organic';
  if (!VALID_NODE_MARGIN_PRESETS.has(hydrated.nodeMarginPreset)) fixes.nodeMarginPreset = 'default';
  if (!VALID_NODE_DISPLAYS.has(hydrated.nodeDisplay)) fixes.nodeDisplay = 'card';
  if (typeof hydrated.showInterLayerNodes !== 'boolean') fixes.showInterLayerNodes = true;
  if (!VALID_MODEL_VIEWS.has(hydrated.modelView)) fixes.modelView = 'graph';
  if (!FOLLOW_DEPTHS.includes(hydrated.inspectorFollow)) fixes.inspectorFollow = 1;
  const panelSize = clampPanelSize(hydrated.chatPanelSize);
  if (panelSize.width !== hydrated.chatPanelSize?.width || panelSize.height !== hydrated.chatPanelSize?.height) {
    fixes.chatPanelSize = panelSize;
  }
  if (clampDockWidth(hydrated.chatDockWidth) !== hydrated.chatDockWidth) fixes.chatDockWidth = clampDockWidth(hydrated.chatDockWidth);
  if (typeof hydrated.chatDocked !== 'boolean') fixes.chatDocked = false;
  if (typeof hydrated.chatDockCollapsed !== 'boolean') fixes.chatDockCollapsed = false;
  if (Object.keys(fixes).length > 0) useUiStore.setState(fixes);
}
