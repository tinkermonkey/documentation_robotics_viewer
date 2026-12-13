/**
 * NavMapCanvas — the Architecture view's Navigation level (#732): the application's pages drawn as a map.
 *
 * The map is `buildNavMapGraph`'s (pages = UX views bound to a route, the page tree from route `aggregates` route,
 * sub-views fanned to the right of their page, navigation routes from route `navigates-to` route), laid out by
 * `NavMapLayout` (a subclass of Heimdall's `OrthogonalLayout`, `data/navMap/navMapLayout.ts`) and drawn by
 * `GraphCanvas`'s `layoutEngine`. The viewer holds no layout rule here: this component only says which things are
 * drawn (`navMapCanvasGraph`) and how a card looks.
 *
 * - Pages are cards (a band on top: emerald for a root page), sub-views are pills to the right of their page, and
 *   each page expands and collapses on its own (a collapsed page says how many views are hidden).
 * - Routes are drawn on demand (`revealEdges` = Heimdall's `pageRouteReveal`): hovering or selecting a page or a
 *   sub-view shows its routes (a collapsed page also shows its sub-views'), and nothing moves when they appear. A
 *   route's label (the flow step that triggers it) shows only in focus (`labelOnlyInFocus`).
 * - Views no route is bound to sit in a "Not in tree" block under the map, not drawn into it.
 * - Selecting a card or an edge opens a drawer: the element (with a way into the Model view) or, for an edge, what
 *   triggers the navigation from the modelled flow step (`data/navMap/navMapTrigger.ts`), or that none is modelled.
 *
 * Selection is local to this view; the summary strip, keyboard selection, show-all-routes, search expansion and the
 * URL/history of the map are #736.
 */

import { useCallback, useMemo, useRef, useState } from 'react';
import {
  Button,
  DetailDrawer,
  GraphCanvas,
  GraphEdgeShape,
  Icon,
  PageHeader,
  pageRouteReveal,
  useGraphCanvas,
} from '@tinkermonkey/heimdall-ui';
import type { EdgeGeometry, GraphEdgeData, GraphNodeData } from '@tinkermonkey/heimdall-ui';
import { ArchitectureLevelControl } from './ArchitectureLevelControl';
import { LoadStatus } from './LoadStatus';
import { MarkdownText } from './MarkdownText';
import { useChatAnchor } from './chatAnchor';
import { useUiStore } from './uiStore';
import { layerLabel } from './domain';
import { useModel } from '../data/useModel';
import { loadStateOf } from '../data/loadState';
import { buildNavMapGraph, type NavMapEdge, type NavMapGraph, type NavMapNode } from '../data/navMap/navMapGraph';
import { navMapCanvasGraph } from '../data/navMap/navMapCanvasGraph';
import { isNavMapRouteEdge, isNavMapStructuralEdge, navMapLayout } from '../data/navMap/navMapLayout';
import { buildTriggerIndex, triggersOfEdge, type NavTrigger, type TriggerIndex } from '../data/navMap/navMapTrigger';
import type { ArchitectureLevel } from '../data/c4/c4Level';

/** The fixed sizes the layout measures: a page card and a sub-view pill. */
export const PAGE_CARD = { width: 250, height: 112 } as const;
export const SUBVIEW_PILL = { width: 190, height: 28 } as const;
const DRAWER_WIDTH = 340;
const EDGE_LABEL_MAX_WIDTH = 180;
/** Flow steps listed for one edge before the rest are counted. */
const TRIGGER_CAP = 8;

type Selection = { kind: 'node'; id: string } | { kind: 'edge'; id: string } | null;

/** True inside a `GraphCanvas`. The canvas also renders every card once, off screen, to measure it. */
function useInCanvas(): boolean {
  try {
    useGraphCanvas();
    return true;
  } catch {
    return false;
  }
}

const viewsWord = (n: number) => (n === 1 ? 'view' : 'views');

function PageCard({
  node,
  views,
  expanded,
  selected,
  onSelect,
  onToggle,
}: {
  node: NavMapNode;
  views: number;
  expanded: boolean;
  selected: boolean;
  onSelect: () => void;
  onToggle: () => void;
}) {
  const inCanvas = useInCanvas();
  if (!inCanvas) return <div style={PAGE_CARD} />;
  const name = `${node.label}, ${node.root ? 'root page' : 'page'}${views ? `, ${views} ${viewsWord(views)}, ${expanded ? 'shown' : 'hidden'}` : ''}`;
  return (
    <div style={{ ...PAGE_CARD, position: 'relative' }} data-no-drag data-testid="navmap-page-node" data-page-id={node.id}>
      <div
        className={`navmap-page${node.root ? ' navmap-page--root' : ''}${selected ? ' navmap-page--selected' : ''}`}
        style={PAGE_CARD}
        role="button"
        tabIndex={0}
        aria-pressed={selected}
        aria-label={name}
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            onSelect();
          }
        }}
        data-testid="navmap-page"
      >
        <div>
          <div className="navmap-page__head">
            <span className="navmap-page__name">{node.label}</span>
            <span className="navmap-tag" aria-hidden="true">
              P
            </span>
          </div>
          {node.description && <div className="navmap-page__desc">{node.description}</div>}
        </div>
        <div className="navmap-page__foot" style={{ visibility: views ? 'visible' : 'hidden' }}>
          <span className="navmap-page__toggle" style={{ visibility: 'hidden' }} aria-hidden="true" />
          <span className="navmap-page__count" data-testid="navmap-page-count">
            {views} {viewsWord(views)}
            {expanded ? '' : ' hidden'}
          </span>
        </div>
      </div>
      {views > 0 && (
        <button
          type="button"
          className="navmap-page__toggle"
          style={{ position: 'absolute', left: 12, bottom: 8 }}
          aria-expanded={expanded}
          aria-label={`${expanded ? 'Collapse' : 'Expand'} the ${views} ${viewsWord(views)} of ${node.label}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          data-testid="navmap-page-toggle"
        >
          <Icon name={expanded ? 'chevronDown' : 'chevronRight'} size={10} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function SubViewPill({ node, selected, onSelect }: { node: NavMapNode; selected: boolean; onSelect: () => void }) {
  const inCanvas = useInCanvas();
  if (!inCanvas) return <div style={SUBVIEW_PILL} />;
  return (
    <div
      className={`navmap-pill${selected ? ' navmap-pill--selected' : ''}`}
      style={SUBVIEW_PILL}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`${node.label}, sub-view${node.shared ? ', shared by more than one page' : ''}`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          onSelect();
        }
      }}
      data-no-drag
      data-testid="navmap-subview"
      data-node-id={node.id}
    >
      <span className="navmap-pill__name">
        {node.label}
        {node.shared && (
          <span className="navmap-pill__shared" title="Shared sub-view: drawn once under each page that composes it">
            shared
          </span>
        )}
      </span>
      <span className="navmap-tag" aria-hidden="true">
        V
      </span>
    </div>
  );
}

const EDGE_KIND_LABEL: Record<NavMapEdge['role'], string> = {
  tree: 'Page to page',
  fan: 'Page to sub-view',
  route: 'Navigation route',
};

function nodeKindLabel(node: NavMapNode): string {
  if (node.kind === 'page') return node.root ? 'Root page' : 'Page';
  if (node.kind === 'view') return 'View, not in the tree';
  return node.orphan ? 'Sub-view, not in the tree' : node.shared ? 'Sub-view, shared' : 'Sub-view';
}

function Details({
  selection,
  graph,
  trigger,
  onSelect,
  onClose,
}: {
  selection: NonNullable<Selection>;
  graph: NavMapGraph;
  trigger: TriggerIndex;
  onSelect: (s: Selection) => void;
  onClose: () => void;
}) {
  const navigateToElement = useUiStore((s) => s.navigateToElement);
  const nodeById = useMemo(() => new Map(graph.nodes.map((n) => [n.id, n])), [graph]);

  if (selection.kind === 'edge') {
    const edge = graph.edges.find((e) => e.id === selection.id);
    const source = edge && nodeById.get(edge.source);
    const target = edge && nodeById.get(edge.target);
    if (!edge || !source || !target) return null;
    const triggers = triggersOfEdge(trigger, edge, source, target);
    return (
      <div className="c4-details" data-testid="navmap-details" data-kind="edge">
        <div className="c4-details__head">
          <div>
            <div className="c4-details__eyebrow">{EDGE_KIND_LABEL[edge.role]}</div>
            <h2 className="c4-details__name" data-testid="navmap-details-name">
              {source.label} → {target.label}
            </h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close the details">
            Close
          </Button>
        </div>
        <section aria-label="What triggers it" data-testid="navmap-trigger-panel">
          <h3 className="c4-details__section">What triggers it</h3>
          {triggers.length === 0 ? (
            <p className="c4-details__muted" data-testid="navmap-trigger-none">
              The model has no flow step for this navigation, so nothing says what triggers it.
            </p>
          ) : (
            <>
              {!triggers.some((t) => t.fromHere) && (
                <p className="c4-details__muted" data-testid="navmap-trigger-anywhere">
                  These flow steps navigate to {target.label}; the model does not say which of them starts from {source.label}.
                </p>
              )}
              <ul className="c4-details__list">
                {triggers.slice(0, TRIGGER_CAP).map((t) => (
                  <TriggerRow key={t.step.id} trigger={t} onOpen={navigateToElement} />
                ))}
              </ul>
            </>
          )}
          {triggers.length > TRIGGER_CAP && (
            <p className="c4-details__muted" data-testid="navmap-trigger-more">
              and {triggers.length - TRIGGER_CAP} more flow steps
            </p>
          )}
        </section>
      </div>
    );
  }

  const node = nodeById.get(selection.id);
  if (!node) return null;
  const routes = graph.edges.filter((e) => e.role === 'route' && (e.source === node.id || e.target === node.id));
  const views = graph.nodes.filter((n) => n.pageId === node.id).length;
  return (
    <div className="c4-details" data-testid="navmap-details" data-kind="node">
      <div className="c4-details__head">
        <div>
          <div className="c4-details__eyebrow">{nodeKindLabel(node)}</div>
          <h2 className="c4-details__name" data-testid="navmap-details-name">
            {node.label}
          </h2>
          {node.kind === 'sub-view' && node.pageId && !node.orphan && (
            <div className="c4-details__tech">on {nodeById.get(node.pageId)?.label}</div>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close the details">
          Close
        </Button>
      </div>
      <MarkdownText text={node.description} />
      {node.kind === 'page' && (
        <p className="c4-details__muted">
          {views} {viewsWord(views)}
          {node.routeIds && node.routeIds.length > 0
            ? `, ${node.routeIds.length} ${node.routeIds.length === 1 ? 'route' : 'routes'} bound`
            : ''}
        </p>
      )}
      <Button size="sm" onClick={() => navigateToElement(node.modelId, 'ux')} data-testid="navmap-details-open">
        Open in Model
      </Button>
      <section aria-label="Navigation routes">
        <h3 className="c4-details__section">Navigation routes</h3>
        {routes.length === 0 ? (
          <p className="c4-details__muted">No navigation route joins this {node.kind === 'page' ? 'page' : 'view'} to another.</p>
        ) : (
          <ul className="c4-details__list">
            {routes.map((e) => {
              const out = e.source === node.id;
              const other = nodeById.get(out ? e.target : e.source);
              return (
                <li key={e.id} className="navmap-details__route">
                  <span className="c4-details__muted">{out ? 'to' : 'from'}</span>
                  <button
                    type="button"
                    className="drv-linkbtn"
                    onClick={() => onSelect({ kind: 'edge', id: e.id })}
                    data-testid="navmap-details-route"
                  >
                    {other?.label ?? 'a view'}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

function TriggerRow({ trigger, onOpen }: { trigger: NavTrigger; onOpen: (id: string, layerId: string) => void }) {
  const { step, transitions } = trigger;
  return (
    <li className="navmap-details__trigger" data-testid="navmap-trigger">
      <span>
        <button
          type="button"
          className="drv-linkbtn"
          onClick={() => onOpen(step.id, step.layer_id)}
          title="Open the flow step in the Model view"
        >
          {step.name}
        </button>
        <span className="c4-details__muted"> · {layerLabel(step.layer_id)} flow step</span>
      </span>
      {transitions.map((t) => (
        <span key={t.id} className="c4-details__muted">
          triggers {t.name}
        </span>
      ))}
    </li>
  );
}

export function NavMapCanvas() {
  const showC4 = useUiStore((s) => s.showC4);
  const modelQuery = useModel();
  const state = loadStateOf(modelQuery);
  const model = modelQuery.derived;

  const bodyRef = useRef<HTMLDivElement>(null);
  useChatAnchor(bodyRef);

  const graph = useMemo(() => buildNavMapGraph(model), [model]);
  const trigger = useMemo(() => buildTriggerIndex(model), [model]);
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set());
  const [selection, setSelection] = useState<Selection>(null);

  // What triggers each route edge, once per model: collapsing a page does not change it.
  const routeLabels = useMemo(() => {
    const byNode = new Map(graph.nodes.map((n) => [n.id, n]));
    const labels = new Map<string, string>();
    for (const e of graph.edges) {
      const source = byNode.get(e.source);
      const target = byNode.get(e.target);
      if (e.role !== 'route' || !source || !target) continue;
      const name = triggersOfEdge(trigger, e, source, target)[0]?.step.name;
      if (name) labels.set(e.id, name);
    }
    return labels;
  }, [graph, trigger]);
  const routeLabel = useCallback((edgeId: string) => routeLabels.get(edgeId), [routeLabels]);
  const data = useMemo(() => navMapCanvasGraph(graph, collapsed, routeLabel), [graph, collapsed, routeLabel]);
  const reveal = useMemo(
    () =>
      pageRouteReveal({
        isPageNode: (id: string) => data.pageIds.has(id),
        isRoute: isNavMapRouteEdge,
      }),
    [data.pageIds],
  );

  const toggle = useCallback((pageId: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (!next.delete(pageId)) next.add(pageId);
      return next;
    });
  }, []);
  const select = useCallback((s: Selection) => setSelection(s), []);

  // A selection the graph no longer holds (the model changed under it) is none.
  const live =
    selection && (selection.kind === 'node' ? data.nodeById.has(selection.id) : data.edges.some((e) => e.id === selection.id))
      ? selection
      : null;
  const selectedNodeId = live?.kind === 'node' && !data.orphans.some((o) => o.id === live.id) ? live.id : undefined;
  // A node of a collapsed page is not drawn: its page is the one selected on the canvas.
  const drawnNodeId =
    selectedNodeId &&
    (data.nodes.some((n) => n.id === selectedNodeId) ? selectedNodeId : data.nodeById.get(selectedNodeId)?.pageId);

  const renderNode = useCallback(
    (node: GraphNodeData, selected: boolean) => {
      const n = data.nodeById.get(node.id);
      if (!n) return null;
      if (n.kind === 'page') {
        return (
          <PageCard
            node={n}
            views={data.viewCount.get(n.id) ?? 0}
            expanded={!collapsed.has(n.id)}
            selected={selected}
            onSelect={() => select(selected ? null : { kind: 'node', id: n.id })}
            onToggle={() => toggle(n.id)}
          />
        );
      }
      return <SubViewPill node={n} selected={selected} onSelect={() => select(selected ? null : { kind: 'node', id: n.id })} />;
    },
    [data, collapsed, select, toggle],
  );

  const roleOf = useMemo(() => new Map(data.edges.map((e) => [e.id, e.role])), [data.edges]);
  const renderEdge = useCallback(
    (edge: GraphEdgeData, geometry: EdgeGeometry) => {
      const role = roleOf.get(edge.id) ?? 'tree';
      const hot = geometry.selected;
      const color = hot ? 'rgb(var(--accent-primary))' : role === 'route' ? 'rgb(var(--status-cyan))' : undefined;
      const style = (color ? { '--graph-edge': color, '--graph-edge-strong': color } : {}) as React.CSSProperties;
      return (
        <g
          className={`navmap-edge navmap-edge--${role}${hot ? ' navmap-edge--hot' : ''}`}
          style={style}
          data-testid="navmap-edge"
          data-role={role}
        >
          <GraphEdgeShape
            id={edge.id}
            d={geometry.path}
            mid={geometry.labelPos}
            label={edge.label}
            labelMaxWidth={EDGE_LABEL_MAX_WIDTH}
            labelHidden={geometry.labelHidden ? 'no-room' : undefined}
            strokeDash={edge.strokeDash}
            variant="default"
          />
        </g>
      );
    },
    [roleOf],
  );

  const setLevel = (level: ArchitectureLevel) => {
    if (level !== 'navigation') showC4(level);
  };

  const { summary } = graph;
  const empty = state === 'ready' && summary.pages === 0 && data.orphans.length === 0;
  const detail = live && state === 'ready' ? live : null;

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
        style={{ flex: 'none', padding: '12px 22px 14px' }}
        eyebrow={<span>ARCHITECTURE · NAVIGATION</span>}
        title="Navigation"
        subtitle="Pages, the views each one holds, and how a reader moves between them."
        actions={<ArchitectureLevelControl level="navigation" onChange={setLevel} />}
      />

      <div ref={bodyRef} style={{ flex: 1, position: 'relative', minHeight: 0 }} data-testid="navmap-body">
        {state !== 'ready' ? (
          <div className="c4-message">
            <LoadStatus state={state} error="The model could not be loaded." data-testid="navmap-loading" />
          </div>
        ) : empty ? (
          <div className="c4-message" role="status" data-testid="navmap-empty">
            No view in this model is bound to a route, so there are no pages to draw. A page is a UX view that a navigation route
            maps to.
          </div>
        ) : (
          <div className="navmap" data-testid="navmap">
            <div className="navmap__canvas">
              {data.nodes.length > 0 && (
                <GraphCanvas
                  className="navmap__graph"
                  aria-label="Navigation map: pages, their sub-views and the routes between them. Drag to pan, scroll to zoom."
                  layoutEngine={navMapLayout}
                  nodes={data.nodes}
                  edges={data.edges}
                  isStructuralEdge={isNavMapStructuralEdge}
                  revealEdges={reveal}
                  labelOnlyInFocus={isNavMapRouteEdge}
                  edgeLabelMaxWidth={EDGE_LABEL_MAX_WIDTH}
                  selectedNodeId={drawnNodeId}
                  selectedEdgeId={live?.kind === 'edge' ? live.id : undefined}
                  onEdgeSelect={(id) => select(live?.kind === 'edge' && live.id === id ? null : { kind: 'edge', id })}
                  onBackgroundClick={() => select(null)}
                  renderNode={renderNode}
                  renderEdge={renderEdge}
                  draggable={false}
                  fitView
                  fitPadding={32}
                  minZoom={0.1}
                  maxZoom={2}
                  toolbarPosition="bottom-left"
                  fullscreenContainerRef={bodyRef}
                />
              )}
            </div>

            {data.orphans.length > 0 && (
              <section className="navmap-orphans" aria-label="Not in tree" data-testid="navmap-orphans">
                <h3 className="navmap-orphans__title">Not in tree · {data.orphans.length}</h3>
                <ul className="navmap-orphans__list">
                  {data.orphans.map((o) => (
                    <li key={o.id}>
                      <div
                        className={`navmap-pill${live?.kind === 'node' && live.id === o.id ? ' navmap-pill--selected' : ''}`}
                        role="button"
                        tabIndex={0}
                        aria-pressed={live?.kind === 'node' && live.id === o.id}
                        aria-label={`${o.label}, ${o.kind === 'view' ? 'view' : 'sub-view'} with no route`}
                        onClick={() => select(live?.kind === 'node' && live.id === o.id ? null : { kind: 'node', id: o.id })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            select(live?.kind === 'node' && live.id === o.id ? null : { kind: 'node', id: o.id });
                          }
                        }}
                        data-testid="navmap-orphan"
                      >
                        <span className="navmap-pill__name">{o.label}</span>
                        <span className="navmap-tag" aria-hidden="true">
                          {o.kind === 'view' ? 'V' : 'S'}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="navmap-footnote" data-testid="navmap-footnote">
              <span>
                {summary.pages} {summary.pages === 1 ? 'page' : 'pages'} · {summary.roots}{' '}
                {summary.roots === 1 ? 'root' : 'roots'} · {summary.subViews} {summary.subViews === 1 ? 'sub-view' : 'sub-views'}{' '}
                · {summary.routes} {summary.routes === 1 ? 'route' : 'routes'}
              </span>
              {summary.degenerate.includes('no-page-bindings') && (
                <span className="navmap-footnote__issue">No view is bound to a route, so there are no pages.</span>
              )}
              {summary.degenerate.includes('no-route-hierarchy') && (
                <span className="navmap-footnote__issue">No route aggregates another, so every page is a root.</span>
              )}
              {summary.degenerate.includes('no-navigation-links') && (
                <span className="navmap-footnote__issue">No route navigates to another, so there are no routes to show.</span>
              )}
            </div>
          </div>
        )}
        <DetailDrawer open={!!detail} width={DRAWER_WIDTH}>
          {detail && (
            <Details selection={detail} graph={graph} trigger={trigger} onSelect={select} onClose={() => select(null)} />
          )}
        </DetailDrawer>
      </div>
    </div>
  );
}

export default NavMapCanvas;
