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
 * - The summary strip (`NavMapSummary`), the Routes control (on demand / all / off: nothing moves in any of them), Find
 *   (the pages holding a match expand and the match is marked), Expand all / Collapse all and keyboard selection are
 *   #736. Cards are one roving Tab stop; arrows move to the nearest card, Enter or Space selects, Escape clears.
 * - The selection is the Architecture view's `c4SelectedId` (`?node=`, a card's id or an edge's), so it is in the URL
 *   and Back / Forward replay it like the other levels; the viewport is `?vp=` (`useViewportHistory`).
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  Button,
  DetailDrawer,
  FilterBar,
  GraphCanvas,
  GraphEdgeShape,
  Icon,
  PageHeader,
  SegmentedControl,
  pageRouteReveal,
  useGraphCanvas,
} from '@tinkermonkey/heimdall-ui';
import type { EdgeGeometry, GraphCanvasContextValue, GraphEdgeData, GraphNodeData } from '@tinkermonkey/heimdall-ui';
import { ArchitectureLevelControl } from './ArchitectureLevelControl';
import { LoadStatus } from './LoadStatus';
import { MarkdownText } from './MarkdownText';
import { NavMapSummary, type RouteMode } from './NavMapSummary';
import { useChatAnchor } from './chatAnchor';
import { useUiStore } from './uiStore';
import { c4CanvasKey } from './graphViewport';
import { useViewportHistory } from './useViewportHistory';
import { layerLabel } from './domain';
import { useModel } from '../data/useModel';
import { loadStateOf } from '../data/loadState';
import { buildNavMapGraph, type NavMapEdge, type NavMapGraph, type NavMapNode } from '../data/navMap/navMapGraph';
import { navMapCanvasGraph } from '../data/navMap/navMapCanvasGraph';
import { isNavMapRouteEdge, isNavMapStructuralEdge, navMapLayout } from '../data/navMap/navMapLayout';
import { nextInDirection, readingOrder, type ArrowKey, type CardBox } from '../data/navMap/navMapKeyboard';
import { navMapSearch } from '../data/navMap/navMapSearch';
import { highlightPieces, type MatchRange } from '../data/search';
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

/** The canvas context inside a `GraphCanvas`, else null. The canvas also renders every card once, off screen, to measure it. */
function useCanvasOrNull(): GraphCanvasContextValue | null {
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks -- throws outside a canvas; the call order is the same either way
    return useGraphCanvas();
  } catch {
    return null;
  }
}

/** A card taking keyboard focus is brought into view when the viewport has it off screen (WCAG 2.4.7: focus is visible). */
function revealCard(canvas: GraphCanvasContextValue | null, id: string) {
  const rect = canvas?.getNodeRect(id);
  const viewport = canvas?.getViewport();
  if (!canvas || !rect || !viewport) return;
  const { minX, minY, maxX, maxY } = viewport.bounds;
  const inside =
    rect.x - rect.width / 2 >= minX && rect.x + rect.width / 2 <= maxX && rect.y - rect.height / 2 >= minY && rect.y + rect.height / 2 <= maxY;
  if (!inside) canvas.setViewport({ center: { x: rect.x, y: rect.y }, zoom: viewport.zoom }, { animate: true });
}

/** What every card is given for the keyboard and for Find. */
interface CardProps {
  selected: boolean;
  /** Find: the ranges of the label that match, when this card does. */
  match?: readonly MatchRange[];
  /** The one card in the Tab order (roving focus). */
  tabStop: boolean;
  onSelect: () => void;
  onFocusCard: () => void;
  onCardKeyDown: (e: React.KeyboardEvent) => void;
}

/**
 * What every card reads about the selection, Find and the Tab stop. It travels by context, not through `renderNode`'s
 * closure: a new `renderNode` makes GraphCanvas measure and lay the whole map out again, and a keystroke or a pan
 * must not do that.
 */
interface CardState {
  /** The card the canvas draws as selected (a collapsed page stands for its selected view). */
  drawnId: string | undefined;
  /** The selected node, wherever it is drawn (the "Not in tree" block draws its own). */
  nodeId: string | undefined;
  matches: ReadonlyMap<string, readonly MatchRange[]>;
  tabStop: string | undefined;
  select: (id: string) => void;
  focus: (id: string) => void;
  keyDown: (id: string) => (e: React.KeyboardEvent) => void;
}
const NO_CARD_STATE: CardState = {
  drawnId: undefined,
  nodeId: undefined,
  matches: new Map(),
  tabStop: undefined,
  select: () => {},
  focus: () => {},
  keyDown: () => () => {},
};
const CardStateContext = createContext<CardState>(NO_CARD_STATE);

function useCardProps(id: string, drawn: boolean): CardProps {
  const c = useContext(CardStateContext);
  return {
    selected: (drawn ? c.drawnId : c.nodeId) === id,
    match: c.matches.get(id),
    tabStop: c.tabStop === id,
    onSelect: () => c.select(id),
    onFocusCard: () => c.focus(id),
    onCardKeyDown: c.keyDown(id),
  };
}

/** A label with its matched text marked (underlined as well as tinted: never colour alone). */
function MatchedText({ text, ranges }: { text: string; ranges?: readonly MatchRange[] }) {
  if (!ranges || ranges.length === 0) return <>{text}</>;
  return (
    <>
      {highlightPieces(text, ranges).map((piece, i) =>
        piece.match ? (
          <mark key={i} className="navmap-hit">
            {piece.text}
          </mark>
        ) : (
          <span key={i}>{piece.text}</span>
        ),
      )}
    </>
  );
}

const viewsWord = (n: number) => (n === 1 ? 'view' : 'views');

function PageCard({
  node,
  views,
  expanded,
  onToggle,
}: {
  node: NavMapNode;
  views: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const canvas = useCanvasOrNull();
  const { selected, match, tabStop, onSelect, onFocusCard, onCardKeyDown } = useCardProps(node.id, true);
  if (!canvas) return <div style={PAGE_CARD} />;
  const name = `${node.label}, ${node.root ? 'root page' : 'page'}${views ? `, ${views} ${viewsWord(views)}, ${expanded ? 'shown' : 'hidden'}` : ''}`;
  return (
    <div style={{ ...PAGE_CARD, position: 'relative' }} data-no-drag data-testid="navmap-page-node" data-page-id={node.id}>
      <div
        className={`navmap-page${node.root ? ' navmap-page--root' : ''}${selected ? ' navmap-page--selected' : ''}${match ? ' navmap-page--match' : ''}`}
        style={PAGE_CARD}
        role="button"
        tabIndex={tabStop ? 0 : -1}
        aria-pressed={selected}
        aria-label={`${name}${match ? ', matches the search' : ''}`}
        onClick={onSelect}
        onFocus={() => {
          onFocusCard();
          revealCard(canvas, node.id);
        }}
        onKeyDown={onCardKeyDown}
        data-navmap-card={node.id}
        data-navmap-kind="page"
        data-testid="navmap-page"
      >
        <div>
          <div className="navmap-page__head">
            <span className="navmap-page__name">
              <MatchedText text={node.label} ranges={match} />
            </span>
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

function SubViewPill({ node }: { node: NavMapNode }) {
  const canvas = useCanvasOrNull();
  const { selected, match, tabStop, onSelect, onFocusCard, onCardKeyDown } = useCardProps(node.id, true);
  if (!canvas) return <div style={SUBVIEW_PILL} />;
  return (
    <div
      className={`navmap-pill${selected ? ' navmap-pill--selected' : ''}${match ? ' navmap-pill--match' : ''}`}
      style={SUBVIEW_PILL}
      role="button"
      tabIndex={tabStop ? 0 : -1}
      aria-pressed={selected}
      aria-label={`${node.label}, sub-view${node.shared ? ', shared by more than one page' : ''}${match ? ', matches the search' : ''}`}
      onClick={onSelect}
      onFocus={() => {
        onFocusCard();
        revealCard(canvas, node.id);
      }}
      onKeyDown={onCardKeyDown}
      data-no-drag
      data-navmap-card={node.id}
      data-testid="navmap-subview"
      data-node-id={node.id}
    >
      <span className="navmap-pill__name">
        <MatchedText text={node.label} ranges={match} />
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

const ARROWS: readonly string[] = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];

/** A view or sub-view that is not in the tree: drawn under the map, a card like the others (same keyboard, selection and Find). */
function OrphanCard({ node: o }: { node: NavMapNode }) {
  const c = useCardProps(o.id, false);
  return (
    <div
      className={`navmap-pill${c.selected ? ' navmap-pill--selected' : ''}${c.match ? ' navmap-pill--match' : ''}`}
      role="button"
      tabIndex={c.tabStop ? 0 : -1}
      aria-pressed={c.selected}
      aria-label={`${o.label}, ${o.kind === 'view' ? 'view' : 'sub-view'} with no route${c.match ? ', matches the search' : ''}`}
      onClick={c.onSelect}
      onFocus={c.onFocusCard}
      onKeyDown={c.onCardKeyDown}
      data-navmap-card={o.id}
      data-testid="navmap-orphan"
    >
      <span className="navmap-pill__name">
        <MatchedText text={o.label} ranges={c.match} />
      </span>
      <span className="navmap-tag" aria-hidden="true">
        {o.kind === 'view' ? 'V' : 'S'}
      </span>
    </div>
  );
}

const ROUTE_OPTIONS = [
  { value: 'demand', label: 'On demand' },
  { value: 'all', label: 'All' },
  { value: 'off', label: 'Off' },
] as const;

export function NavMapCanvas() {
  const showC4 = useUiStore((s) => s.showC4);
  const selectedId = useUiStore((s) => s.c4SelectedId);
  const selectC4 = useUiStore((s) => s.selectC4);
  const clearC4Selection = useUiStore((s) => s.clearC4Selection);
  const modelQuery = useModel();
  const state = loadStateOf(modelQuery);
  const model = modelQuery.derived;

  const bodyRef = useRef<HTMLDivElement>(null);
  useChatAnchor(bodyRef);
  // The viewport is in `?vp=`, scoped to this level's diagram (#619), as the other Architecture levels do.
  const viewportKey = useUiStore((s) => c4CanvasKey({ ...s, c4Level: 'navigation' }));
  const viewportProps = useViewportHistory(viewportKey);

  const graph = useMemo(() => buildNavMapGraph(model), [model]);
  const trigger = useMemo(() => buildTriggerIndex(model), [model]);
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set());
  const [routeMode, setRouteMode] = useState<RouteMode>('demand');
  const [query, setQuery] = useState('');
  const [tabStopId, setTabStopId] = useState<string | null>(null);
  // Heimdall's FilterBar names its input "Search" and takes no label prop (its aria-label lands on a div with no role),
  // so the input is named here: a reader hears what it searches.
  const findRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    findRef.current?.querySelector('input')?.setAttribute('aria-label', 'Find a page or view on the map');
  });

  // Find: the pages holding a match are open while it is on; the reader's own collapse is back when it is cleared.
  const search = useMemo(() => navMapSearch(graph, query), [graph, query]);
  const effectiveCollapsed = useMemo<ReadonlySet<string>>(
    () => (search.active ? new Set([...collapsed].filter((p) => !search.expand.has(p))) : collapsed),
    [collapsed, search],
  );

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
  const data = useMemo(() => navMapCanvasGraph(graph, effectiveCollapsed, routeLabel), [graph, effectiveCollapsed, routeLabel]);
  const reveal = useMemo(
    () =>
      pageRouteReveal({
        isPageNode: (id: string) => data.pageIds.has(id),
        isRoute: isNavMapRouteEdge,
      }),
    [data.pageIds],
  );

  const pagesWithViews = useMemo(() => [...data.viewCount.keys()].filter((id) => data.pageIds.has(id)).sort(), [data]);
  const toggle = useCallback((pageId: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (!next.delete(pageId)) next.add(pageId);
      return next;
    });
  }, []);
  const expandAll = useCallback(() => setCollapsed(new Set()), []);
  const collapseAll = useCallback(() => setCollapsed(new Set(pagesWithViews)), [pagesWithViews]);

  // The selection is the store's (`?node=`): a card's id or an edge's. One the graph no longer draws (the model changed
  // under it, a collapse hid its edge) is let go without a history step.
  const live = useMemo<Selection>(
    () =>
      selectedId && data.edges.some((e) => e.id === selectedId)
        ? { kind: 'edge', id: selectedId }
        : selectedId && data.nodeById.has(selectedId)
          ? { kind: 'node', id: selectedId }
          : null,
    [selectedId, data],
  );
  useEffect(() => {
    if (state === 'ready' && selectedId && !live) clearC4Selection();
  }, [state, selectedId, live, clearC4Selection]);

  const selectedNodeId = live?.kind === 'node' && !data.orphans.some((o) => o.id === live.id) ? live.id : undefined;
  // A node of a collapsed page is not drawn: its page is the one selected on the canvas.
  const drawnNodeId =
    selectedNodeId &&
    (data.nodes.some((n) => n.id === selectedNodeId) ? selectedNodeId : data.nodeById.get(selectedNodeId)?.pageId);

  const toggleSelect = useCallback((id: string) => selectC4(useUiStore.getState().c4SelectedId === id ? null : id), [selectC4]);

  // Keyboard: every card is reachable with one Tab stop and the arrow keys.
  const cardIds = useMemo(() => [...data.nodes.map((n) => n.id), ...data.orphans.map((o) => o.id)], [data]);
  const tabStop = tabStopId && cardIds.includes(tabStopId) ? tabStopId : cardIds[0];
  const cards = useCallback((): CardBox[] => {
    const out: CardBox[] = [];
    bodyRef.current?.querySelectorAll<HTMLElement>('[data-navmap-card]').forEach((el) => {
      const r = el.getBoundingClientRect();
      out.push({ id: el.dataset.navmapCard ?? '', kind: el.dataset.navmapKind, left: r.left, top: r.top, right: r.right, bottom: r.bottom });
    });
    return out;
  }, []);
  const focusCard = useCallback((id: string | null | undefined) => {
    if (!id) return;
    const el = [...(bodyRef.current?.querySelectorAll<HTMLElement>('[data-navmap-card]') ?? [])].find((e) => e.dataset.navmapCard === id);
    el?.focus({ preventScroll: true });
  }, []);
  const onCardKeyDown = useCallback(
    (id: string) => (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        toggleSelect(id);
      } else if (ARROWS.includes(e.key)) {
        e.preventDefault();
        e.stopPropagation();
        focusCard(nextInDirection(cards(), id, e.key as ArrowKey));
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        e.stopPropagation();
        const ordered = readingOrder(cards());
        focusCard((e.key === 'Home' ? ordered[0] : ordered[ordered.length - 1])?.id);
      } else if (e.key === 'Escape' && useUiStore.getState().c4SelectedId) {
        e.stopPropagation();
        clearC4Selection();
      }
    },
    [cards, focusCard, toggleSelect, clearC4Selection],
  );
  const cardState = useMemo<CardState>(
    () => ({
      drawnId: drawnNodeId,
      nodeId: live?.kind === 'node' ? live.id : undefined,
      matches: search.matches,
      tabStop,
      select: toggleSelect,
      focus: setTabStopId,
      keyDown: onCardKeyDown,
    }),
    [drawnNodeId, live, search, tabStop, toggleSelect, onCardKeyDown],
  );

  const renderNode = useCallback(
    (node: GraphNodeData) => {
      const n = data.nodeById.get(node.id);
      if (!n) return null;
      if (n.kind === 'page') {
        return <PageCard node={n} views={data.viewCount.get(n.id) ?? 0} expanded={!effectiveCollapsed.has(n.id)} onToggle={() => toggle(n.id)} />;
      }
      return <SubViewPill node={n} />;
    },
    [data, effectiveCollapsed, toggle],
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
  const matchCount = search.matches.size;
  const findStatus = search.active
    ? matchCount === 0
      ? 'No match'
      : `${matchCount} ${matchCount === 1 ? 'match' : 'matches'}${search.expand.size > 0 ? ` in ${search.expand.size} ${search.expand.size === 1 ? 'page' : 'pages'}` : ''}`
    : '';

  return (
    <CardStateContext.Provider value={cardState}>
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

        <div className="navmap-controls" data-testid="navmap-controls" role="group" aria-label="Map controls">
              <div className="navmap-controls__group">
                <div ref={findRef} style={{ display: 'contents' }}>
                  <FilterBar
                    className="navmap-controls__find"
                    value={query}
                    onSearchChange={setQuery}
                    searchPlaceholder="Find a page or view"
                    data-testid="navmap-find"
                  />
                </div>
                <span className="navmap-controls__status" role="status" data-testid="navmap-find-status">
                  {findStatus}
                </span>
              </div>
              <div className="navmap-controls__group">
                <span className="navmap-controls__label" aria-hidden="true">
                  Routes
                </span>
                <SegmentedControl
                  value={routeMode}
                  onChange={(v) => setRouteMode(v as RouteMode)}
                  options={ROUTE_OPTIONS.map((o) => ({ ...o }))}
                  aria-label="Routes: on demand, all, or off"
                  data-testid="navmap-routes-control"
                />
              </div>
              <div className="navmap-controls__group">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={expandAll}
                  disabled={collapsed.size === 0}
                  data-testid="navmap-expand-all"
                >
                  Expand all
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={collapseAll}
                  disabled={pagesWithViews.length > 0 && pagesWithViews.every((p) => collapsed.has(p))}
                  data-testid="navmap-collapse-all"
                >
                  Collapse all
                </Button>
              </div>
        </div>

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
            <div className={`navmap${routeMode === 'off' ? ' navmap--routes-off' : ''}`} data-testid="navmap" data-routes={routeMode}>
              <div className="navmap__canvas">
                {data.nodes.length > 0 && (
                  <GraphCanvas
                    className="navmap__graph"
                    aria-label="Navigation map: pages, their sub-views and the routes between them. Tab to the map, then use the arrow keys to move between cards, Enter to select, Escape to clear. Drag to pan, scroll to zoom."
                    layoutEngine={navMapLayout}
                    nodes={data.nodes}
                    edges={data.edges}
                    isStructuralEdge={isNavMapStructuralEdge}
                    revealEdges={reveal}
                    showAllRelations={routeMode === 'all'}
                    labelOnlyInFocus={isNavMapRouteEdge}
                    edgeLabelMaxWidth={EDGE_LABEL_MAX_WIDTH}
                    selectedNodeId={drawnNodeId}
                    selectedEdgeId={live?.kind === 'edge' ? live.id : undefined}
                    onEdgeSelect={(id) => toggleSelect(id)}
                    onBackgroundClick={() => clearC4Selection()}
                    renderNode={renderNode}
                    renderEdge={renderEdge}
                    draggable={false}
                    fitView
                    fitPadding={32}
                    minZoom={0.1}
                    maxZoom={2}
                    toolbarPosition="top-left"
                    fullscreenContainerRef={bodyRef}
                    {...viewportProps}
                  />
                )}
              </div>

              {data.orphans.length > 0 && (
                <section className="navmap-orphans" aria-label="Not in tree" data-testid="navmap-orphans">
                  <h3 className="navmap-orphans__title">Not in tree · {data.orphans.length}</h3>
                  <ul className="navmap-orphans__list">
                    {data.orphans.map((o) => (
                      <li key={o.id}>
                        <OrphanCard node={o} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <NavMapSummary summary={summary} routeMode={routeMode} />
            </div>
          )}
          <DetailDrawer open={!!detail} width={DRAWER_WIDTH}>
            {detail && (
              <Details selection={detail} graph={graph} trigger={trigger} onSelect={(s) => selectC4(s ? s.id : null)} onClose={() => clearC4Selection()} />
            )}
          </DetailDrawer>
        </div>
      </div>
    </CardStateContext.Provider>
  );
}

export default NavMapCanvas;
