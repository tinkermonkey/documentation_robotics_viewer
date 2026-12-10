// @vitest-environment happy-dom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useUiStore, PERSIST_KEY } from '@/apps/embedded/ui/uiStore';

// Capture the pristine initial state (set at module load) so each test starts
// from a known baseline regardless of prior mutations.
const INITIAL = useUiStore.getState();

function reset() {
  document.body.classList.remove('dark-canvas');
  useUiStore.setState(
    {
      view: 'model',
      layerId: null,
      selectedId: null,
      selectedEdgeId: null,
      highlightedEdgeId: null,
      changesetId: null,
      c4ChangesetId: null,
      canvasDark: false,
      chatOpen: false,
      chatPanelSize: { width: 440, height: 640 },
      chatDocked: false,
      chatDockWidth: 420,
      chatDockCollapsed: false,
      chatCoversDrawer: false,
      inspectorWidth: 320,
      inspectorHasContent: false,
      mode: 'graph',
      focus: 'layer',
      expandedSections: new Set<string>(['model']),
      expandedLayers: new Set<string>(),
      graphLayout: 'organic',
      showClusterBoundaries: true,
      showAllRelations: true,
      nodeMarginPreset: 'default',
      nodeDisplay: 'card',
      showInterLayerNodes: true,
      inspectorFollow: 1,
    },
    false,
  );
}

beforeEach(reset);

const get = () => useUiStore.getState();

describe('uiStore — default state', () => {
  it('exposes the expected action surface and seeds the model section', () => {
    expect(INITIAL.view).toBe('model');
    expect(INITIAL.expandedSections.has('model')).toBe(true);
    expect(typeof INITIAL.toggleCanvasDark).toBe('function');
    expect(typeof INITIAL.navigateToElement).toBe('function');
  });

  it('defaults to a light canvas and DrBot closed on a first visit', () => {
    expect(INITIAL.canvasDark).toBe(false);
    expect(INITIAL.chatOpen).toBe(false);
  });
});

describe('uiStore — localStorage persistence', () => {
  it('persists canvasDark, chatOpen, and the graph settings under PERSIST_KEY', () => {
    get().toggleCanvasDark();
    get().toggleChat();
    get().setGraphLayout('orthogonal');
    get().toggleClusterBoundaries();
    get().toggleShowAllRelations();
    get().setNodeMarginPreset('wide');
    get().setNodeDisplay('pill');
    get().toggleShowInterLayerNodes();
    get().setInspectorFollow(2);
    get().setChatPanelSize({ width: 500, height: 700 });
    get().setChatDocked(true);
    get().setChatDockWidth(480);
    get().setChatDockCollapsed(true);

    const stored = JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}');
    expect(stored.state).toMatchObject({
      inspectorFollow: 2,
      canvasDark: true, // reset() started at false; one toggle -> true
      chatOpen: true, // reset() started at false; one toggle -> true
      graphLayout: 'orthogonal',
      showClusterBoundaries: false,
      showAllRelations: false,
      nodeMarginPreset: 'wide',
      nodeDisplay: 'pill',
      showInterLayerNodes: false, // reset() started at true; one toggle -> false
      chatPanelSize: { width: 500, height: 700 },
      chatDocked: true,
      chatDockWidth: 480,
      chatDockCollapsed: true,
    });
    // Layout state DrBot and the Inspector share at runtime is not a preference.
    expect(stored.state).not.toHaveProperty('chatCoversDrawer');
    expect(stored.state).not.toHaveProperty('inspectorWidth');
    expect(stored.state).not.toHaveProperty('inspectorHasContent');
  });

  it('does NOT persist navigation state (view/layerId/selectedId/changesetId/mode/focus/expanded*)', () => {
    get().selectLayer('security');
    get().selectNode('elem-1');
    get().setMode('page');
    get().selectChangeset('cs-9');
    get().setGraphViewport({ scope: 'model:security', center: { x: 1, y: 2 }, zoom: 0.5 });

    const stored = JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}');
    expect(stored.state).not.toHaveProperty('view');
    expect(stored.state).not.toHaveProperty('layerId');
    expect(stored.state).not.toHaveProperty('selectedId');
    expect(stored.state).not.toHaveProperty('changesetId');
    expect(stored.state).not.toHaveProperty('mode');
    expect(stored.state).not.toHaveProperty('focus');
    expect(stored.state).not.toHaveProperty('expandedSections');
    expect(stored.state).not.toHaveProperty('expandedLayers');
    expect(stored.state).not.toHaveProperty('graphViewport');
  });
});

describe('toggleCanvasDark', () => {
  it('toggles body.dark-canvas and the canvasDark flag', () => {
    expect(document.body.classList.contains('dark-canvas')).toBe(false);

    get().toggleCanvasDark();
    expect(get().canvasDark).toBe(true);
    expect(document.body.classList.contains('dark-canvas')).toBe(true);

    get().toggleCanvasDark();
    expect(get().canvasDark).toBe(false);
    expect(document.body.classList.contains('dark-canvas')).toBe(false);
  });
});

describe('selectNode / selectGraphNode', () => {
  it('selectNode sets selectedId without touching the view', () => {
    get().selectNode('elem-1');
    expect(get().selectedId).toBe('elem-1');
    expect(get().view).toBe('model');
  });

  it('selectGraphNode expands the active section (and layer when set)', () => {
    useUiStore.setState({ layerId: 'api', view: 'model' });
    get().selectGraphNode('node-9');
    expect(get().selectedId).toBe('node-9');
    expect(get().expandedSections.has('model')).toBe(true);
    expect(get().expandedLayers.has('model:api')).toBe(true);
  });
});

describe('navigateToElement — cross-layer navigation', () => {
  it('switches layerId, keeps the Model view, and expands the target layer', () => {
    useUiStore.setState({ view: 'model', layerId: 'motivation' });
    get().navigateToElement('elem-7', 'application');
    const s = get();
    expect(s.view).toBe('model'); // stays in model view
    expect(s.layerId).toBe('application'); // crossed to the target layer
    expect(s.selectedId).toBe('elem-7');
    expect(s.expandedSections.has('model')).toBe(true);
    expect(s.expandedLayers.has('model:application')).toBe(true);
  });

  it('same-layer navigation keeps the expandedLayers set untouched', () => {
    useUiStore.setState({
      view: 'model',
      layerId: 'business',
      expandedLayers: new Set(['model:business']),
    });
    const before = get().expandedLayers;
    get().navigateToElement('elem-3', 'business');
    expect(get().layerId).toBe('business');
    expect(get().selectedId).toBe('elem-3');
    expect(get().expandedLayers).toBe(before); // identity preserved (no churn)
  });
});

describe('navigateToElementWithEdge — cross-view navigation from a predicate click', () => {
  it('behaves like navigateToElement but also sets highlightedEdgeId and forces graph mode', () => {
    useUiStore.setState({ view: 'model', layerId: 'motivation', mode: 'page' });
    get().navigateToElementWithEdge('elem-7', 'application', 'edge-42');
    const s = get();
    expect(s.view).toBe('model');
    expect(s.layerId).toBe('application');
    expect(s.selectedId).toBe('elem-7');
    expect(s.selectedEdgeId).toBeNull();
    expect(s.highlightedEdgeId).toBe('edge-42');
    // Unlike every other navigation action, this one forces graph mode — the
    // page-view scaffold renders no edges at all, so staying in page mode
    // would make the highlight (the whole point of this action) invisible.
    expect(s.mode).toBe('graph');
    expect(s.focus).toBe('node');
    expect(s.expandedSections.has('model')).toBe(true);
    expect(s.expandedLayers.has('model:application')).toBe(true);
  });

  it('does NOT persist highlightedEdgeId (transient, not localStorage)', () => {
    get().navigateToElementWithEdge('elem-7', 'application', 'edge-42');
    const stored = JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}');
    expect(stored.state).not.toHaveProperty('highlightedEdgeId');
  });
});

describe('highlightedEdgeId — transient cross-view highlight clears on the next explicit selection', () => {
  it('selectLayer / selectNode / selectGraphNode / selectEdge / navigateToElement / navigateToSpecNode / selectChangeset all clear a prior highlight', () => {
    useUiStore.setState({ highlightedEdgeId: 'edge-1' });
    get().selectLayer('technology');
    expect(get().highlightedEdgeId).toBeNull();

    useUiStore.setState({ highlightedEdgeId: 'edge-1' });
    get().selectNode('elem-1');
    expect(get().highlightedEdgeId).toBeNull();

    useUiStore.setState({ highlightedEdgeId: 'edge-1', layerId: 'api' });
    get().selectGraphNode('elem-2');
    expect(get().highlightedEdgeId).toBeNull();

    useUiStore.setState({ highlightedEdgeId: 'edge-1' });
    get().selectEdge('edge-2');
    expect(get().highlightedEdgeId).toBeNull();

    useUiStore.setState({ highlightedEdgeId: 'edge-1', view: 'model', layerId: 'motivation' });
    get().navigateToElement('elem-3', 'application');
    expect(get().highlightedEdgeId).toBeNull();

    useUiStore.setState({ highlightedEdgeId: 'edge-1', view: 'spec', layerId: 'data-model' });
    get().navigateToSpecNode('api.response', 'api');
    expect(get().highlightedEdgeId).toBeNull();

    useUiStore.setState({ highlightedEdgeId: 'edge-1' });
    get().selectChangeset('cs-1');
    expect(get().highlightedEdgeId).toBeNull();
  });

  it('toggleSection clears a highlight on a genuine view switch, but not on a same-view toggle', () => {
    useUiStore.setState({ view: 'model', highlightedEdgeId: 'edge-1' });
    get().toggleSection('spec');
    expect(get().highlightedEdgeId).toBeNull();

    useUiStore.setState({ view: 'model', highlightedEdgeId: 'edge-2' });
    get().toggleSection('model'); // already active — pure expand/collapse
    expect(get().highlightedEdgeId).toBe('edge-2');
  });

  it('toggleLayer clears a highlight when expanding, preserves it when collapsing', () => {
    useUiStore.setState({ highlightedEdgeId: 'edge-1' });
    get().toggleLayer('model', 'security'); // expands
    expect(get().highlightedEdgeId).toBeNull();

    useUiStore.setState({
      highlightedEdgeId: 'edge-1',
      expandedLayers: new Set(['model:security']),
      layerId: 'security',
    });
    get().toggleLayer('model', 'security'); // collapses
    expect(get().highlightedEdgeId).toBe('edge-1');
  });

  it('a fresh navigateToElementWithEdge call replaces a prior highlight', () => {
    get().navigateToElementWithEdge('elem-1', 'application', 'edge-a');
    expect(get().highlightedEdgeId).toBe('edge-a');
    get().navigateToElementWithEdge('elem-2', 'business', 'edge-b');
    expect(get().highlightedEdgeId).toBe('edge-b');
  });
});

describe('navigateToSpecNode — cross-layer navigation in Schema view', () => {
  it('stays in the Schema view and switches the layer', () => {
    useUiStore.setState({ view: 'spec', layerId: 'data-model' });
    get().navigateToSpecNode('api.response', 'api');
    const s = get();
    expect(s.view).toBe('spec');
    expect(s.layerId).toBe('api');
    expect(s.selectedId).toBe('api.response');
    expect(s.expandedSections.has('spec')).toBe(true);
    expect(s.expandedLayers.has('spec:api')).toBe(true);
  });
});

describe('toggleSection', () => {
  it('collapses an expanded section and activates its view', () => {
    expect(get().expandedSections.has('model')).toBe(true);
    get().toggleSection('model');
    expect(get().expandedSections.has('model')).toBe(false);
    expect(get().view).toBe('model');
  });

  it('expands a collapsed section and switches the view to it', () => {
    get().toggleSection('spec');
    expect(get().expandedSections.has('spec')).toBe(true);
    expect(get().view).toBe('spec');
  });

  it('clears selectedId on a genuine view switch — selection ids are not portable across views', () => {
    useUiStore.setState({ view: 'model', layerId: 'application', selectedId: 'model-uuid-1', focus: 'node' });
    get().toggleSection('spec');
    const s = get();
    expect(s.view).toBe('spec');
    expect(s.selectedId).toBeNull(); // a Model UUID means nothing in Schema
    expect(s.focus).toBe('layer');
    // layerId IS portable (same 12 layer slugs in both views) — switching
    // sections stays on the same layer, just the other view of it.
    expect(s.layerId).toBe('application');
  });

  it('toggling the ALREADY-active section (pure expand/collapse) leaves selection untouched', () => {
    useUiStore.setState({ view: 'model', selectedId: 'keep-me', focus: 'node' });
    get().toggleSection('model'); // model is already the active view
    const s = get();
    expect(s.view).toBe('model');
    expect(s.selectedId).toBe('keep-me');
    expect(s.focus).toBe('node');
  });
});

describe('toggleLayer', () => {
  it('expands a layer: sets it active, clears selection, activates the section', () => {
    get().toggleLayer('model', 'security');
    const s = get();
    expect(s.expandedLayers.has('model:security')).toBe(true);
    expect(s.layerId).toBe('security');
    expect(s.selectedId).toBeNull(); // expanding clears selection
    expect(s.view).toBe('model');
    expect(s.expandedSections.has('model')).toBe(true);
  });

  it('collapsing a layer keeps the current selection', () => {
    useUiStore.setState({
      selectedId: 'keep-me',
      expandedLayers: new Set(['model:security']),
      layerId: 'security',
    });
    get().toggleLayer('model', 'security');
    expect(get().expandedLayers.has('model:security')).toBe(false);
    expect(get().selectedId).toBe('keep-me'); // collapse preserves selection
  });
});

describe('selectLayer / selectChangeset / toggleChat', () => {
  it('selectLayer clears selection and expands the layer under the active view', () => {
    useUiStore.setState({ view: 'model', selectedId: 'old' });
    get().selectLayer('technology');
    expect(get().layerId).toBe('technology');
    expect(get().selectedId).toBeNull();
    expect(get().expandedLayers.has('model:technology')).toBe(true);
  });

  it('selectChangeset switches to the changesets view', () => {
    get().selectChangeset('cs-1');
    expect(get().view).toBe('changesets');
    expect(get().changesetId).toBe('cs-1');
    expect(get().expandedSections.has('changesets')).toBe(true);
  });

  it('toggleChat flips chatOpen', () => {
    expect(get().chatOpen).toBe(false);
    get().toggleChat();
    expect(get().chatOpen).toBe(true);
    get().toggleChat();
    expect(get().chatOpen).toBe(false);
  });

  it('toggleChat expands a collapsed dock instead of closing it (#597)', () => {
    get().openChat();
    get().setChatDocked(true);
    get().setChatDockCollapsed(true);
    get().toggleChat();
    expect(get().chatOpen).toBe(true);
    expect(get().chatDockCollapsed).toBe(false);
    get().toggleChat();
    expect(get().chatOpen).toBe(false);
  });

  it('clamps the panel size and the dock width to their limits (#597)', () => {
    get().setChatPanelSize({ width: 2000, height: 100 });
    expect(get().chatPanelSize).toEqual({ width: 820, height: 360 });
    get().setChatPanelSize({ width: 10, height: 700 });
    expect(get().chatPanelSize).toEqual({ width: 340, height: 700 });
    get().setChatDockWidth(9000);
    expect(get().chatDockWidth).toBe(760);
    get().setChatDockWidth(0);
    expect(get().chatDockWidth).toBe(320);
  });
});

describe('selectEdge / setHighlightedEdgeId — edge selection (mutually exclusive with node)', () => {
  it('selectEdge sets selectedEdgeId, clears selectedId, and resets focus to layer', () => {
    useUiStore.setState({ selectedId: 'node-1', focus: 'node' });
    get().selectEdge('edge-1');
    const s = get();
    expect(s.selectedEdgeId).toBe('edge-1');
    expect(s.selectedId).toBeNull();
    expect(s.focus).toBe('layer');
  });

  it('selectNode / selectGraphNode / navigateToElement / navigateToSpecNode all clear a prior edge selection', () => {
    useUiStore.setState({ selectedEdgeId: 'edge-1' });
    get().selectNode('elem-1');
    expect(get().selectedEdgeId).toBeNull();

    useUiStore.setState({ selectedEdgeId: 'edge-1', layerId: 'api' });
    get().selectGraphNode('elem-2');
    expect(get().selectedEdgeId).toBeNull();

    useUiStore.setState({ selectedEdgeId: 'edge-1', view: 'model', layerId: 'motivation' });
    get().navigateToElement('elem-3', 'application');
    expect(get().selectedEdgeId).toBeNull();

    useUiStore.setState({ selectedEdgeId: 'edge-1', view: 'spec', layerId: 'data-model' });
    get().navigateToSpecNode('api.response', 'api');
    expect(get().selectedEdgeId).toBeNull();
  });

  it('selectLayer and toggleLayer (expanding) clear a prior edge selection', () => {
    useUiStore.setState({ selectedEdgeId: 'edge-1' });
    get().selectLayer('technology');
    expect(get().selectedEdgeId).toBeNull();

    useUiStore.setState({ selectedEdgeId: 'edge-1' });
    get().toggleLayer('model', 'security'); // expands
    expect(get().selectedEdgeId).toBeNull();
  });

  it('toggleLayer (collapsing) preserves a prior edge selection', () => {
    useUiStore.setState({
      selectedEdgeId: 'edge-1',
      expandedLayers: new Set(['model:security']),
      layerId: 'security',
    });
    get().toggleLayer('model', 'security'); // collapses
    expect(get().selectedEdgeId).toBe('edge-1');
  });

  it('toggleSection clears a prior edge selection on a genuine view switch, but not on a same-view toggle', () => {
    useUiStore.setState({ view: 'model', selectedEdgeId: 'edge-1' });
    get().toggleSection('spec');
    expect(get().selectedEdgeId).toBeNull();

    useUiStore.setState({ view: 'model', selectedEdgeId: 'edge-2' });
    get().toggleSection('model'); // already active — pure expand/collapse
    expect(get().selectedEdgeId).toBe('edge-2');
  });

  it('a node selection clears a prior edge selection, and vice versa (round trip)', () => {
    get().selectNode('elem-1');
    expect(get().selectedId).toBe('elem-1');
    get().selectEdge('edge-1');
    expect(get().selectedEdgeId).toBe('edge-1');
    expect(get().selectedId).toBeNull();
    get().selectNode('elem-2');
    expect(get().selectedId).toBe('elem-2');
    expect(get().selectedEdgeId).toBeNull();
  });

  it('setHighlightedEdgeId sets/clears the transient hover-preview id independently of selection', () => {
    get().selectEdge('edge-1');
    get().setHighlightedEdgeId('edge-2');
    expect(get().highlightedEdgeId).toBe('edge-2');
    expect(get().selectedEdgeId).toBe('edge-1'); // untouched by hover

    get().setHighlightedEdgeId(null);
    expect(get().highlightedEdgeId).toBeNull();
  });

  it('clearEdgeSelection nulls selectedEdgeId/highlightedEdgeId without touching other selection state', () => {
    useUiStore.setState({
      selectedEdgeId: 'edge-1',
      highlightedEdgeId: 'edge-2',
      selectedId: 'elem-1',
      focus: 'node',
      layerId: 'application',
    });
    get().clearEdgeSelection();
    const s = get();
    expect(s.selectedEdgeId).toBeNull();
    expect(s.highlightedEdgeId).toBeNull();
    // Unrelated fields untouched — this is a targeted clear, not selectLayer/
    // selectEdge(null) which would also reset focus/selectedId.
    expect(s.selectedId).toBe('elem-1');
    expect(s.focus).toBe('node');
    expect(s.layerId).toBe('application');
  });

  it('does NOT persist selectedEdgeId/highlightedEdgeId (URL/transient, not localStorage)', () => {
    get().selectEdge('edge-1');
    get().setHighlightedEdgeId('edge-1');

    const stored = JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}');
    expect(stored.state).not.toHaveProperty('selectedEdgeId');
    expect(stored.state).not.toHaveProperty('highlightedEdgeId');
  });
});

describe('mode — graph/page toggle', () => {
  it('setMode switches the mode', () => {
    expect(get().mode).toBe('graph');
    get().setMode('page');
    expect(get().mode).toBe('page');
    get().setMode('graph');
    expect(get().mode).toBe('graph');
  });

  it('persists across a layer/node selection (design: "mode toggle persists across selections")', () => {
    get().setMode('page');
    get().selectLayer('technology');
    expect(get().mode).toBe('page');
    get().selectNode('elem-1');
    expect(get().mode).toBe('page');
    get().navigateToElement('elem-7', 'application');
    expect(get().mode).toBe('page');
  });
});

describe('focus — page-view target (layer overview vs. node detail)', () => {
  it('starts as "layer"', () => {
    expect(get().focus).toBe('layer');
  });

  it('selectLayer sets focus to "layer"', () => {
    useUiStore.setState({ focus: 'node' });
    get().selectLayer('technology');
    expect(get().focus).toBe('layer');
  });

  it('selectNode / selectGraphNode / navigateToElement / navigateToSpecNode all set focus to "node"', () => {
    get().selectNode('elem-1');
    expect(get().focus).toBe('node');

    useUiStore.setState({ focus: 'layer' });
    get().selectGraphNode('node-9');
    expect(get().focus).toBe('node');

    useUiStore.setState({ focus: 'layer' });
    get().navigateToElement('elem-7', 'application');
    expect(get().focus).toBe('node');

    useUiStore.setState({ focus: 'layer' });
    get().navigateToSpecNode('api.response', 'api');
    expect(get().focus).toBe('node');
  });

  it('toggleLayer sets focus to "layer" when expanding, preserves it when collapsing', () => {
    useUiStore.setState({ focus: 'node' });
    get().toggleLayer('model', 'security'); // expands (not yet expanded)
    expect(get().focus).toBe('layer');

    useUiStore.setState({ focus: 'node' });
    get().toggleLayer('model', 'security'); // now collapses
    expect(get().focus).toBe('node'); // untouched by a collapse
  });
});

describe('graph layout/display preferences', () => {
  it('default to organic layout, boundaries on, every relation visible, default node margin, card node display, and inter-layer nodes on', () => {
    expect(get().graphLayout).toBe('organic');
    expect(get().showClusterBoundaries).toBe(true);
    expect(get().showAllRelations).toBe(true);
    expect(get().nodeMarginPreset).toBe('default');
    expect(get().nodeDisplay).toBe('card');
    expect(get().showInterLayerNodes).toBe(true);
  });

  it('setGraphLayout switches the layout engine', () => {
    get().setGraphLayout('orthogonal');
    expect(get().graphLayout).toBe('orthogonal');
    get().setGraphLayout('force-clustered');
    expect(get().graphLayout).toBe('force-clustered');
    get().setGraphLayout('organic');
    expect(get().graphLayout).toBe('organic');
  });

  it('toggleClusterBoundaries flips showClusterBoundaries', () => {
    get().toggleClusterBoundaries();
    expect(get().showClusterBoundaries).toBe(false);
    get().toggleClusterBoundaries();
    expect(get().showClusterBoundaries).toBe(true);
  });

  it('toggleShowAllRelations flips showAllRelations', () => {
    get().toggleShowAllRelations();
    expect(get().showAllRelations).toBe(false);
    get().toggleShowAllRelations();
    expect(get().showAllRelations).toBe(true);
  });

  it('setNodeMarginPreset switches the preset', () => {
    get().setNodeMarginPreset('tight');
    expect(get().nodeMarginPreset).toBe('tight');
    get().setNodeMarginPreset('wide');
    expect(get().nodeMarginPreset).toBe('wide');
    get().setNodeMarginPreset('default');
    expect(get().nodeMarginPreset).toBe('default');
  });

  it('setNodeDisplay switches between card and pill', () => {
    get().setNodeDisplay('pill');
    expect(get().nodeDisplay).toBe('pill');
    get().setNodeDisplay('card');
    expect(get().nodeDisplay).toBe('card');
  });

  it('toggleShowInterLayerNodes flips showInterLayerNodes', () => {
    expect(get().showInterLayerNodes).toBe(true);
    get().toggleShowInterLayerNodes();
    expect(get().showInterLayerNodes).toBe(false);
    get().toggleShowInterLayerNodes();
    expect(get().showInterLayerNodes).toBe(true);
  });
});

describe('persist hydration validates inspectorFollow', () => {
  afterEach(() => {
    localStorage.removeItem(PERSIST_KEY);
  });

  async function hydrateWith(inspectorFollow: unknown) {
    localStorage.setItem(PERSIST_KEY, JSON.stringify({ state: { inspectorFollow }, version: 1 }));
    vi.resetModules();
    const fresh = await import('@/apps/embedded/ui/uiStore');
    return fresh.useUiStore.getState().inspectorFollow;
  }

  it.each([3, -1, '1', null, 'two', 1.5])('falls back to +1 layer for an invalid stored value (%s)', async (v) => {
    expect(await hydrateWith(v)).toBe(1);
  });

  // 0 matters most: a falsy check would silently turn a saved "Direct" back into +1.
  it.each([0, 1, 2])('keeps a valid stored depth (%s)', async (v) => {
    expect(await hydrateWith(v)).toBe(v);
  });
});

describe('persist hydration validates modelView', () => {
  afterEach(() => {
    localStorage.removeItem(PERSIST_KEY);
  });

  async function hydrateWith(modelView: unknown) {
    localStorage.setItem(PERSIST_KEY, JSON.stringify({ state: { modelView }, version: 1 }));
    vi.resetModules();
    const fresh = await import('@/apps/embedded/ui/uiStore');
    return fresh.useUiStore.getState().modelView;
  }

  it.each(['lanes', 'type-stack', null, 3])('falls back to the graph for an invalid stored value (%s)', async (v) => {
    expect(await hydrateWith(v)).toBe('graph');
  });

  it.each(['graph', 'type-lanes', 'type-hive'])('keeps a valid stored view (%s)', async (v) => {
    expect(await hydrateWith(v)).toBe(v);
  });

  it('persists the choice', () => {
    useUiStore.getState().setModelView('type-lanes');
    const stored = JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}');
    expect(stored.state.modelView).toBe('type-lanes');
    useUiStore.getState().setModelView('graph');
  });
});

describe('persist hydration validates graphLayout/nodeMarginPreset/showInterLayerNodes', () => {
  // These string-union types are compile-time only at the one point
  // untyped external data enters them: a value read back from localStorage.
  // Exercises the actual read/hydrate path (vi.resetModules + a fresh
  // import re-runs the module's create(persist(...)) against whatever is
  // in localStorage right now), not just the write path the persistence
  // describe block above covers.
  afterEach(() => {
    localStorage.removeItem(PERSIST_KEY);
  });

  it('falls back to the documented defaults when the persisted value is not a valid literal', async () => {
    localStorage.setItem(
      PERSIST_KEY,
      JSON.stringify({
        state: {
          canvasDark: true,
          chatOpen: false,
          graphLayout: 'not-a-real-layout',
          showClusterBoundaries: true,
          showAllRelations: true,
          nodeMarginPreset: 'not-a-real-preset',
          nodeDisplay: 'not-a-real-display',
          showInterLayerNodes: 'not-a-boolean',
        },
        version: 1,
      }),
    );

    vi.resetModules();
    const fresh = await import('@/apps/embedded/ui/uiStore');
    expect(fresh.useUiStore.getState().graphLayout).toBe('organic');
    expect(fresh.useUiStore.getState().nodeMarginPreset).toBe('default');
    expect(fresh.useUiStore.getState().nodeDisplay).toBe('card');
    expect(fresh.useUiStore.getState().showInterLayerNodes).toBe(true);
  });

  it('keeps a genuinely valid persisted value as-is', async () => {
    localStorage.setItem(
      PERSIST_KEY,
      JSON.stringify({
        state: {
          canvasDark: true,
          chatOpen: false,
          graphLayout: 'orthogonal',
          showClusterBoundaries: true,
          showAllRelations: true,
          nodeMarginPreset: 'wide',
          nodeDisplay: 'pill',
          showInterLayerNodes: false,
        },
        version: 1,
      }),
    );

    vi.resetModules();
    const fresh = await import('@/apps/embedded/ui/uiStore');
    expect(fresh.useUiStore.getState().graphLayout).toBe('orthogonal');
    expect(fresh.useUiStore.getState().nodeMarginPreset).toBe('wide');
    expect(fresh.useUiStore.getState().nodeDisplay).toBe('pill');
    expect(fresh.useUiStore.getState().showInterLayerNodes).toBe(false);
  });
  it.each(['organic', 'orthogonal', 'force-clustered'] as const)(
    'keeps the offered layout %s on rehydrate',
    async (layout) => {
      localStorage.setItem(
        PERSIST_KEY,
        JSON.stringify({ state: { graphLayout: layout }, version: 1 }),
      );
      vi.resetModules();
      const fresh = await import('@/apps/embedded/ui/uiStore');
      expect(fresh.useUiStore.getState().graphLayout).toBe(layout);
    },
  );
  it.each(['force', 'galaxy', 'radial-tree'] as const)(
    'falls back to organic for a dropped layout (%s) saved by an earlier version',
    async (layout) => {
      localStorage.setItem(
        PERSIST_KEY,
        JSON.stringify({ state: { graphLayout: layout }, version: 1 }),
      );
      vi.resetModules();
      const fresh = await import('@/apps/embedded/ui/uiStore');
      expect(fresh.useUiStore.getState().graphLayout).toBe('organic');
    },
  );
});

describe('first-visit defaults vs a persisted choice (#596, #597)', () => {
  // Same fresh-import technique as above: re-run the module's create(persist())
  // against whatever window/localStorage hold right now.
  const originalWidth = window.innerWidth;
  afterEach(() => {
    localStorage.removeItem(PERSIST_KEY);
    window.innerWidth = originalWidth;
    document.body.classList.remove('dark-canvas');
  });

  it('a first visit on a wide window still gets a light canvas and DrBot closed', async () => {
    localStorage.removeItem(PERSIST_KEY);
    window.innerWidth = 1600;
    vi.resetModules();
    const fresh = await import('@/apps/embedded/ui/uiStore');
    const state = fresh.useUiStore.getState();
    expect(state.canvasDark).toBe(false);
    expect(state.chatOpen).toBe(false);
    expect(document.body.classList.contains('dark-canvas')).toBe(false);
  });

  it('a persisted dark canvas and open DrBot still win over the defaults', async () => {
    localStorage.setItem(
      PERSIST_KEY,
      JSON.stringify({ state: { canvasDark: true, chatOpen: true }, version: 1 }),
    );
    vi.resetModules();
    const fresh = await import('@/apps/embedded/ui/uiStore');
    const state = fresh.useUiStore.getState();
    expect(state.canvasDark).toBe(true);
    expect(state.chatOpen).toBe(true);
    expect(document.body.classList.contains('dark-canvas')).toBe(true);
  });

  it('a persisted DrBot size out of range or malformed is brought back within limits (#597)', async () => {
    localStorage.setItem(
      PERSIST_KEY,
      JSON.stringify({
        state: { chatPanelSize: { width: 5000, height: 'tall' }, chatDockWidth: 'x', chatDocked: 'yes' },
        version: 1,
      }),
    );
    vi.resetModules();
    const fresh = await import('@/apps/embedded/ui/uiStore');
    const state = fresh.useUiStore.getState();
    expect(state.chatPanelSize).toEqual({ width: 820, height: 640 });
    expect(state.chatDockWidth).toBe(420);
    expect(state.chatDocked).toBe(false);
  });
});

describe('Architecture view state (C4 level, scope, selected box)', () => {
  it('showC4 opens a diagram as a navigation and clears the selected box', () => {
    get().selectC4('some.box');
    const before = get().navSeq;
    get().showC4('component', 'application.applicationcomponent.app-shell');
    expect(get()).toMatchObject({
      view: 'architecture',
      c4Level: 'component',
      c4Scope: 'application.applicationcomponent.app-shell',
      c4SelectedId: null,
    });
    expect(get().navSeq).toBe(before + 1);
    expect(get().expandedSections.has('architecture')).toBe(true);
  });

  it('keeps a scope only at the Component level', () => {
    get().showC4('container', 'application.applicationcomponent.app-shell');
    expect(get()).toMatchObject({ c4Level: 'container', c4Scope: null });
    get().restoreC4('context', 'x', 'y');
    expect(get()).toMatchObject({ c4Level: 'context', c4Scope: null, c4SelectedId: 'y' });
  });

  it('selectC4 and restoreC4 are not navigations', () => {
    const before = get().navSeq;
    get().selectC4('a');
    get().restoreC4('component', 'scope', 'box');
    expect(get().navSeq).toBe(before);
    expect(get()).toMatchObject({ c4Level: 'component', c4Scope: 'scope', c4SelectedId: 'box' });
  });

  it('does not persist the C4 level, scope or selection (the URL owns them)', () => {
    get().showC4('component', 'scope');
    get().selectC4('box');
    get().toggleCanvasDark(); // any persisted write
    const stored = JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}');
    expect(stored.state).not.toHaveProperty('c4Level');
    expect(stored.state).not.toHaveProperty('c4Scope');
    expect(stored.state).not.toHaveProperty('c4SelectedId');
  });
});

describe('Architecture view: the overlaid changeset (c4ChangesetId)', () => {
  it('starts with no changeset overlaid', () => {
    expect(INITIAL.c4ChangesetId).toBeNull();
  });

  it('showC4Overlay is a navigation that keeps the level, scope and selected box', () => {
    get().showC4('component', 'scope');
    get().selectC4('box');
    const before = get().navSeq;
    get().showC4Overlay('cs-1');
    expect(get()).toMatchObject({
      view: 'architecture',
      c4ChangesetId: 'cs-1',
      c4Level: 'component',
      c4Scope: 'scope',
      c4SelectedId: 'box',
    });
    expect(get().navSeq).toBe(before + 1);
    get().showC4Overlay(null);
    expect(get().c4ChangesetId).toBeNull();
    expect(get().navSeq).toBe(before + 2);
  });

  it('showC4Overlay with the changeset already shown is a no-op (no history entry)', () => {
    get().showC4Overlay('cs-1');
    const before = get().navSeq;
    get().showC4Overlay('cs-1');
    expect(get().navSeq).toBe(before);
  });

  it("never touches the Changesets view's own changesetId", () => {
    get().selectChangeset('cs-open');
    get().showC4Overlay('cs-1');
    expect(get()).toMatchObject({ changesetId: 'cs-open', c4ChangesetId: 'cs-1' });
    get().showC4Overlay(null);
    expect(get().changesetId).toBe('cs-open');
  });

  it('showC4 keeps the overlay across levels, and sets view + overlay in one step when asked', () => {
    get().showC4Overlay('cs-1');
    get().showC4('container');
    expect(get().c4ChangesetId).toBe('cs-1');

    get().setView('changesets');
    const before = get().navSeq;
    get().showC4('context', null, { changesetId: 'cs-2' });
    expect(get()).toMatchObject({ view: 'architecture', c4Level: 'context', c4ChangesetId: 'cs-2', c4SelectedId: null });
    expect(get().navSeq).toBe(before + 1);

    get().showC4('context', null, { changesetId: null });
    expect(get().c4ChangesetId).toBeNull();
  });

  it('restoreC4 sets the overlay from the URL without a navigation, and leaves it when not given', () => {
    const before = get().navSeq;
    get().restoreC4('context', null, null, 'cs-1');
    expect(get().c4ChangesetId).toBe('cs-1');
    get().restoreC4('container', null, null);
    expect(get().c4ChangesetId).toBe('cs-1');
    get().restoreC4('container', null, null, null);
    expect(get().c4ChangesetId).toBeNull();
    expect(get().navSeq).toBe(before);
  });

  it('does not persist the overlaid changeset (the URL owns it)', () => {
    get().showC4Overlay('cs-1');
    get().toggleCanvasDark();
    const stored = JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}');
    expect(stored.state).not.toHaveProperty('c4ChangesetId');
  });
});

describe('graph moves (#619)', () => {
  beforeEach(() => {
    useUiStore.setState({ graphMove: null, openGroups: [], layerId: 'application', selectedId: null, selectedEdgeId: null, modelView: 'graph', view: 'model' });
  });

  it('records a move with each deliberate graph action, in the same write', () => {
    const s = () => useUiStore.getState();
    s().selectGraphNode('n1');
    expect(s().selectedId).toBe('n1');
    expect(s().graphMove).toMatchObject({ seq: 1, kind: 'select', target: 'n1' });
    s().selectGraphEdge('e1');
    expect(s().graphMove).toMatchObject({ seq: 2, kind: 'select', target: 'e1' });
    s().clearGraphSelection('application');
    expect(s().selectedEdgeId).toBeNull();
    // A clear has no target, so it never coalesces with the select it undoes.
    expect(s().graphMove).toMatchObject({ seq: 3, kind: 'select', target: null });
    s().focusImpact('x');
    expect(s().graphMove).toMatchObject({ kind: 'focus', target: 'x' });
    expect(s().changesetTab).toBe('impact');
    s().openGroup('b');
    s().openGroup('a');
    expect(s().openGroups).toEqual(['a', 'b']);
    expect(s().graphMove).toMatchObject({ kind: 'expand', target: 'a' });
    s().selectC4('box');
    expect(s().graphMove).toMatchObject({ kind: 'select', target: 'box' });
    s().selectChange(4);
    expect(s().graphMove).toMatchObject({ kind: 'select', target: 'seq:4' });
  });

  it('records no move on restores', () => {
    const s = () => useUiStore.getState();
    s().selectNode('n1');
    s().selectEdge('e1');
    s().restoreOpenGroups(['x']);
    s().clearC4Selection();
    s().restoreChangeset({ changesetId: 'cs', tab: 'impact', seq: 2, focus: 'f', open: ['g'] });
    s().setGraphViewport({ scope: 'k', center: { x: 0, y: 0 }, zoom: 1 });
    expect(s().graphMove).toBeNull();
    expect(s()).toMatchObject({ changesetId: 'cs', changesetTab: 'impact', changeSeq: 2, impactFocus: 'f', openGroups: ['g'] });
  });

  it('records the viewport cause as a dwell, recentre or fit', () => {
    const s = () => useUiStore.getState();
    const vp = { scope: 'k', center: { x: 1, y: 2 }, zoom: 1 };
    s().setGraphViewport(vp, { kind: 'dwell' });
    expect(s().graphMove).toMatchObject({ kind: 'dwell', target: null });
    s().setGraphViewport(vp, { kind: 'center-on-select', nodeId: 'n9' });
    expect(s().graphMove).toMatchObject({ kind: 'recentre', target: 'n9' });
    s().setGraphViewport(vp, { kind: 'fit', reason: 'toolbar' });
    expect(s().graphMove).toMatchObject({ kind: 'fit' });
  });

  it('records every clear with target null', () => {
    const s = () => useUiStore.getState();
    s().selectC4('box');
    s().selectC4(null);
    expect(s().graphMove).toMatchObject({ kind: 'select', target: null });
    s().focusImpact('x');
    s().focusImpact(null);
    expect(s().graphMove).toMatchObject({ kind: 'focus', target: null });
    s().selectChange(3);
    s().selectChange(null);
    expect(s().graphMove).toMatchObject({ kind: 'select', target: null });
  });

  it('keeps the move seq rising across a checkout switch', () => {
    const s = () => useUiStore.getState();
    s().selectGraphNode('n1');
    const seq = s().graphMove!.seq;
    s().clearCheckoutSelection();
    s().selectGraphNode('n2');
    expect(s().graphMove!.seq).toBe(seq + 1);
  });

  it("drops Impact's opened groups when a navigation lands in Model on the same layer id", () => {
    const s = () => useUiStore.getState();
    useUiStore.setState({ view: 'changesets', layerId: 'application', openGroups: ['application|applicationservice'] });
    s().navigateToElement('n1', 'application');
    expect(s().openGroups).toEqual([]);
    useUiStore.setState({ view: 'model', openGroups: ['applicationservice'] });
    s().navigateToElement('n2', 'application');
    expect(s().openGroups).toEqual(['applicationservice']);
    useUiStore.setState({ view: 'changesets', openGroups: ['x|y'] });
    s().navigateToSpecNode('t', 'application');
    expect(s().openGroups).toEqual([]);
  });

  it('drops opened groups with the layer, the view or the by-type view', () => {
    const s = () => useUiStore.getState();
    s().restoreOpenGroups(['a']);
    s().selectLayer('application');
    expect(s().openGroups).toEqual(['a']);
    s().selectLayer('business');
    expect(s().openGroups).toEqual([]);
    s().restoreOpenGroups(['a']);
    s().setModelView('type-hive');
    expect(s().openGroups).toEqual([]);
  });
});

describe('Trace (#648)', () => {
  beforeEach(reset);

  it('opens the trace of an element as a destination, keeping it selected in its layer', () => {
    const before = useUiStore.getState().navSeq;
    useUiStore.getState().openTrace('el-1', 'application');
    const s = useUiStore.getState();
    expect(s).toMatchObject({ view: 'model', mode: 'graph', traceId: 'el-1', layerId: 'application', selectedId: 'el-1', selectedEdgeId: null });
    expect(s.navSeq).toBe(before + 1);
  });

  it('is not persisted: a reload starts without a trace', () => {
    useUiStore.getState().openTrace('el-1', 'application');
    expect(localStorage.getItem(PERSIST_KEY) ?? '').not.toContain('el-1');
    expect(JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}').state ?? {}).not.toHaveProperty('traceId');
  });

  it('picking an element in the trace selects it and its layer, and the trace stays, as a select move', () => {
    useUiStore.getState().openTrace('el-1', 'application');
    const seq = useUiStore.getState().graphMove?.seq ?? 0;
    useUiStore.getState().selectTraceNode('el-2', 'api');
    const s = useUiStore.getState();
    expect(s).toMatchObject({ traceId: 'el-1', selectedId: 'el-2', layerId: 'api' });
    expect(s.graphMove).toMatchObject({ kind: 'select', target: 'el-2' });
    expect(s.graphMove!.seq).toBeGreaterThan(seq);
  });

  it('a background click clears the selection but keeps the trace', () => {
    useUiStore.getState().openTrace('el-1', 'application');
    useUiStore.getState().clearGraphSelection('application');
    expect(useUiStore.getState()).toMatchObject({ traceId: 'el-1', selectedId: null });
  });

  it.each([
    ['choosing a View', () => useUiStore.getState().setModelView('graph')],
    ['another layer from the nav tree', () => useUiStore.getState().selectLayer('api')],
    ['opening a layer in the nav tree', () => useUiStore.getState().toggleLayer('model', 'api')],
    ['navigating to an element', () => useUiStore.getState().navigateToElement('el-9', 'api')],
    ['another view', () => useUiStore.getState().setView('changesets')],
  ])('%s leaves the trace', (_name, act) => {
    useUiStore.getState().openTrace('el-1', 'application');
    useUiStore.getState().openGroup('testing');
    act();
    expect(useUiStore.getState().traceId).toBeNull();
    expect(useUiStore.getState().openGroups).toEqual([]);
  });

  it('starts in Lanes; choosing Stack is a destination (it pushes), and a restore is not (#716)', () => {
    useUiStore.getState().openTrace('el-1', 'application');
    expect(useUiStore.getState().traceMode).toBe('lanes');
    const nav = useUiStore.getState().navSeq;
    useUiStore.getState().setTraceMode('stack');
    expect(useUiStore.getState()).toMatchObject({ traceMode: 'stack', traceId: 'el-1' });
    expect(useUiStore.getState().navSeq).toBe(nav + 1);
    useUiStore.getState().setTraceMode('stack');
    expect(useUiStore.getState().navSeq).toBe(nav + 1);
    useUiStore.getState().restoreTraceMode('lanes');
    expect(useUiStore.getState()).toMatchObject({ traceMode: 'lanes' });
    expect(useUiStore.getState().navSeq).toBe(nav + 1);
  });

  it('keeps the mode out of the persisted preferences', () => {
    useUiStore.getState().setTraceMode('stack');
    expect(JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}').state ?? {}).not.toHaveProperty('traceMode');
    useUiStore.getState().restoreTraceMode('lanes');
  });

  it('restoreTrace writes no move (Back / Forward, a deep link)', () => {
    const move = useUiStore.getState().graphMove;
    useUiStore.getState().restoreTrace('el-1');
    expect(useUiStore.getState().traceId).toBe('el-1');
    expect(useUiStore.getState().graphMove).toBe(move);
    useUiStore.getState().restoreTrace(null);
    expect(useUiStore.getState().traceId).toBeNull();
  });

  it('openGroup / closeGroup are moves of their own, and closing one that is not open does nothing', () => {
    useUiStore.getState().openTrace('el-1', 'application');
    useUiStore.getState().openGroup('testing');
    expect(useUiStore.getState().openGroups).toEqual(['testing']);
    expect(useUiStore.getState().graphMove).toMatchObject({ kind: 'expand', target: 'testing' });
    useUiStore.getState().closeGroup('testing');
    expect(useUiStore.getState().openGroups).toEqual([]);
    expect(useUiStore.getState().graphMove).toMatchObject({ kind: 'expand', target: 'close:testing' });
    const move = useUiStore.getState().graphMove;
    useUiStore.getState().closeGroup('testing');
    expect(useUiStore.getState().graphMove).toBe(move);
  });

  describe('Coverage (#718)', () => {
    it('showCoverage opens the level on a pair and tab as a navigation, and showC4 returns to the plain heat map', () => {
      const before = useUiStore.getState().navSeq;
      useUiStore.getState().showCoverage('testing:application', 'matrix');
      expect(useUiStore.getState()).toMatchObject({
        view: 'architecture',
        c4Level: 'coverage',
        c4Scope: 'testing:application',
        coverageTab: 'matrix',
        navSeq: before + 1,
      });
      useUiStore.getState().showC4('coverage');
      expect(useUiStore.getState()).toMatchObject({ c4Scope: null, coverageTab: 'map' });
      useUiStore.getState().showC4('container');
      expect(useUiStore.getState()).toMatchObject({ c4Level: 'container', c4Scope: null });
    });

    it('the metric is a navigation, the same one again is nothing, and a restore pushes none', () => {
      const before = useUiStore.getState().navSeq;
      useUiStore.getState().setCoverageMetric('links');
      expect(useUiStore.getState()).toMatchObject({ coverageMetric: 'links', navSeq: before + 1 });
      useUiStore.getState().setCoverageMetric('links');
      expect(useUiStore.getState().navSeq).toBe(before + 1);
      useUiStore.getState().restoreCoverage('rules', 'types');
      expect(useUiStore.getState()).toMatchObject({ coverageTab: 'rules', coverageMetric: 'types', navSeq: before + 1 });
    });

    it('is not persisted', () => {
      useUiStore.getState().showCoverage('testing:application', 'rules');
      useUiStore.getState().setCoverageMetric('links');
      const stored = JSON.parse(localStorage.getItem(PERSIST_KEY) ?? '{}');
      expect(JSON.stringify(stored)).not.toMatch(/coverage/i);
    });
  });
});
