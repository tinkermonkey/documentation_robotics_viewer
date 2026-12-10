/**
 * TraceView — Model view, View = Trace (#648): one element's trace across
 * layers, drawn as heimdall-ui lanes, one lane per DR layer.
 *
 * Opened from the Model inspector's "Followed across layers" (Open trace in
 * Lanes). `data/trace.ts` is the same reach that section lists, at the same
 * Follow depth (`uiStore.inspectorFollow`, so the two always agree), as a
 * subgraph for `GraphCanvas layout="layer-lanes"`. The traced element is
 * `uiStore.traceId` (the URL's `?trace=`); a click on any element in the
 * lanes selects it for the Inspector drawer without re-rooting the trace.
 *
 * A lane that holds more than `TRACE_FOLD_THRESHOLD` elements and is Testing
 * is folded into one node ("47 tests"); clicking it, or the Fold testing
 * toggle, opens it. The opened lane is `uiStore.openGroups` / `?open=`, so
 * Back closes it again (#619).
 *
 * Mode (#716): Lanes (the default) or Stack, the same trace as Heimdall's 3D
 * layer stack, a second tier for exploring it. Both draw one `useLayeredGraph`
 * (same origin, Follow depth, fold and selection rules); `uiStore.traceMode`
 * (the URL's `?tab=stack`) is a destination, so Back leaves the Stack. The
 * Stack's camera is the scene's own: it has no `?vp=` (the canvas key says so).
 *
 * Selection is the Canvas's: the Inspector drawer shows it. The toolbar sits
 * bottom-left, clear of the drawer, and Fullscreen takes the Canvas's graph
 * wrapper with it.
 */

import { useMemo, type RefObject } from 'react';
import {
  GraphCanvas,
  LayerStack,
  SegmentedControl,
  followOptionLabel,
  useLayeredGraph,
  type LayeredIndex,
} from '@tinkermonkey/heimdall-ui';
import { layerColor, layerLabel } from './domain';
import { useUiStore, type TraceMode } from './uiStore';
import { traceCanvasKey, traceLanesKey } from './graphViewport';
import { useViewportHistory } from './useViewportHistory';
import { IMPACT_LAYERING } from '../data/changesetImpact';
import { FOLLOW_DEPTHS, type FollowDepth } from '../data/followDepth';
import { foldLayerOf, traceOf, traceSummary } from '../data/trace';

const FOLLOW_OPTIONS = FOLLOW_DEPTHS.map((d) => ({ value: d, label: followOptionLabel(d) }));

const TRACE_MODES: { value: TraceMode; label: string }[] = [
  { value: 'lanes', label: 'Lanes' },
  { value: 'stack', label: 'Stack' },
];

export interface TraceViewProps {
  /** The whole-model layered index (`data/reach.ts`). */
  layered: LayeredIndex;
  traceId: string;
  selectedId: string | null;
  centerOnSelect: boolean;
  /** An element clicked in the lanes: its id and its layer. */
  onSelect: (id: string, layerId: string) => void;
  onBackgroundClick: () => void;
  fullscreenContainerRef: RefObject<HTMLElement | null>;
}

export function TraceView({
  layered,
  traceId,
  selectedId,
  centerOnSelect,
  onSelect,
  onBackgroundClick,
  fullscreenContainerRef,
}: TraceViewProps) {
  const follow = useUiStore((s) => s.inspectorFollow);
  const setFollow = useUiStore((s) => s.setInspectorFollow);
  // The Inspector drawer floats over the canvas's right edge: keep the controls clear of it.
  const drawerOpen = useUiStore((s) => s.inspectorHasContent && !s.chatCoversDrawer);
  const drawerWidth = useUiStore((s) => s.inspectorWidth);
  const openGroups = useUiStore((s) => s.openGroups);
  const openGroup = useUiStore((s) => s.openGroup);
  const closeGroup = useUiStore((s) => s.closeGroup);
  const mode = useUiStore((s) => s.traceMode);
  const setMode = useUiStore((s) => s.setTraceMode);
  const canvasKey = traceCanvasKey({ traceId, inspectorFollow: follow, traceMode: mode });
  const viewportProps = useViewportHistory(canvasKey);
  const expanded = useMemo<ReadonlySet<string>>(() => new Set(openGroups), [openGroups]);

  const trace = useMemo(() => traceOf(layered, traceId, follow, { expanded }), [layered, traceId, follow, expanded]);
  const selectedInGraph = trace && selectedId && trace.hopOf.has(selectedId) && trace.nodes.some((n) => n.id === selectedId)
    ? selectedId
    : null;

  const selectNode = (id: string) => {
    const foldLayer = foldLayerOf(id);
    if (foldLayer) {
      openGroup(foldLayer);
      return;
    }
    const node = trace?.nodes.find((n) => n.id === id);
    if (node) onSelect(id, node.domainColor ?? '');
  };

  const graph = useLayeredGraph({
    nodes: trace?.nodes ?? [],
    edges: trace?.edges ?? [],
    layering: IMPACT_LAYERING,
    // Fully controlled: the traced element is the origin, so every lane shows
    // what it reaches; `onNodeSelect` below decides what a click does.
    selectedIds: trace ? [trace.originId] : [],
    follow,
    onFollowChange: (f) => setFollow(Math.max(0, Math.min(2, f)) as FollowDepth),
    // The Stack reports a click only here (the lanes' GraphCanvas has `onNodeSelect`): null is the
    // background (or the origin clicked again), which deselects like the lanes' background does.
    onSelect: mode === 'stack' ? (id) => (id ? selectNode(id) : onBackgroundClick()) : undefined,
  });

  if (!trace) {
    return (
      <div
        style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: 'rgb(var(--canvas-fg-3))', fontSize: 13 }}
        data-testid="trace-missing"
      >
        This element is not in the model, so it has no trace.
      </div>
    );
  }

  const origin = trace.nodes.find((n) => n.id === trace.originId);
  const foldable = trace.lanes.filter((l) => l.foldable);
  const folded = foldable.some((l) => l.folded);
  const toggleFold = () => {
    for (const lane of foldable) {
      if (lane.folded) openGroup(lane.layerId);
      else closeGroup(lane.layerId);
    }
  };
  const originLabel = origin?.label ?? traceId;
  const name = `Trace of ${originLabel}: ${traceSummary(trace)}`;

  return (
    <div
      className="drv-trace"
      style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', minHeight: 0 }}
      data-testid="trace-view"
    >
      <div className="drv-trace__bar" style={drawerOpen ? { paddingRight: drawerWidth + 32 } : undefined}>
        <div className="drv-trace__title">
          <span className="drv-impact__eyebrow">Trace of</span>
          <strong data-testid="trace-title">{originLabel}</strong>
          <span className="drv-muted" data-testid="trace-summary">
            {traceSummary(trace)}
          </span>
        </div>
        <div className="drv-trace__lanes" role="group" aria-label="Trace lanes" data-testid="trace-lane-counts">
          {trace.lanes.map((l) => (
            <span key={l.layerId} className="drv-trace__lane-chip" data-layer={l.layerId}>
              <span aria-hidden="true" className="drv-end__dot" style={{ background: layerColor(l.layerId) }} />
              {layerLabel(l.layerId)} {l.count}
            </span>
          ))}
        </div>
        <div className="drv-trace__controls">
          <div className="drv-impact__ctl">
            <span className="drv-impact__eyebrow" aria-hidden="true">Mode</span>
            <SegmentedControl
              value={mode}
              onChange={(v) => setMode(v as TraceMode)}
              options={TRACE_MODES}
              aria-label="Trace mode"
              data-testid="trace-mode-control"
            />
          </div>
          <div className="drv-impact__ctl">
            <span className="drv-impact__eyebrow" aria-hidden="true">Follow</span>
            <SegmentedControl
              value={follow}
              onChange={(v) => setFollow(Number(v) as FollowDepth)}
              options={FOLLOW_OPTIONS}
              aria-label="Follow across layers"
              data-testid="trace-follow-control"
            />
          </div>
          {foldable.length > 0 && (
            <button
              type="button"
              className="drv-impact__reset"
              aria-pressed={folded}
              onClick={toggleFold}
              data-testid="trace-fold-toggle"
            >
              Fold testing
            </button>
          )}
        </div>
      </div>
      {mode === 'stack' ? (
        <div className="drv-trace-stack" style={{ flex: 1, minHeight: 0, position: 'relative' }}>
          <LayerStack
            key={traceLanesKey(canvasKey, folded)}
            graph={graph}
            nodeLabels="reached"
            // The Inspector drawer floats over the right edge: keep the scene clear of it, as the lanes' fit does.
            style={{ position: 'absolute', inset: 0, right: drawerOpen ? drawerWidth + 16 : 0 }}
            aria-label={name}
            data-testid="trace-stack"
          />
        </div>
      ) : (
        <GraphCanvas
          // Refit when the lanes' extent changes (another element, depth or fold).
          key={traceLanesKey(canvasKey, folded)}
          layout="layer-lanes"
          layeredGraph={graph}
          laneOptions={{ intraLinks: 'bundled', skipLayerRouting: 'gutter', nodeLabels: 'all' }}
          selectedNodeId={selectedInGraph ?? undefined}
          centerOnSelect={centerOnSelect}
          onNodeSelect={selectNode}
          onBackgroundClick={onBackgroundClick}
          {...viewportProps}
          fullscreenContainerRef={fullscreenContainerRef}
          toolbarPosition="bottom-left"
          fitView
          fitPadding={40}
          className="drv-trace-lanes"
          style={{ flex: 1, minHeight: 0 }}
          aria-label={name}
          data-testid="trace-lanes"
        />
      )}
    </div>
  );
}

export default TraceView;
