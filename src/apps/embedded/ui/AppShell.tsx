/**
 * AppShell — the 4-pane flex frame.
 *
 *   column [ Topbar 54px ]
 *          [ row: LeftRail 244px | Canvas flex:1 (+ chat slot) ]
 *
 * The canvas is the active view's: `Canvas` (Model + Schema), `ChangesetCanvas`
 * (Changesets) or `ArchitectureCanvas` (Architecture, the C4 diagrams).
 *          [ StatusBar 28px ]
 *
 * Full 100vh, min-width 880px. The dark shell consumes Heimdall shell tokens
 * (`rgb(var(--shell-*))`); the canvas consumes canvas tokens so the
 * `.dark-canvas` toggle flips them.
 *
 * The Model/Schema selection detail pane (`Inspector`) is NOT a column here —
 * it's a Heimdall `DetailDrawer` overlay rendered inside `Canvas.tsx` itself
 * (see that file's doc comment), so Canvas gets the full remaining width and
 * the drawer floats over just the graph area on selection. Changesets keeps
 * its own permanent `ChangesetInspector` column (out of scope for the drawer
 * treatment — see the "pop-out drawer" work in the project memory).
 */

import { useEffect } from 'react';
import { Topbar } from './Topbar';
import { LeftRail } from './LeftRail';
import { StatusBar } from './StatusBar';
import { Canvas } from './Canvas';
import { ChangesetCanvas } from './ChangesetCanvas';
import { ChangesetInspector } from './ChangesetInspector';
import { ArchitectureCanvas } from './ArchitectureCanvas';
import { ChatDrawer } from './ChatDrawer';
import { useUiStore } from './uiStore';
import { LAYER_ORDER } from './domain';
import { useModel, useLiveModelUpdates } from '../data/useModel';
import { useSpec } from '../data/useSpec';
import { useLiveChangesetUpdates } from '../data/useChangesets';
import { useLiveAnnotationUpdates } from '../data/useAnnotations';
import { firstNodeTypeId } from '../data/specGraph';
import { useChatStore } from '../stores/chatStore';
import type { ChatMessage, TextContent } from '../types/chat';

/** Default layer to open on first load (mirrors the design's initial state). */
const DEFAULT_LAYER = 'data-model';

/** The design's DrBot intro (`_botMsg`, componentDidMount). */
const GREETING_TEXT =
  "I'm **DrBot**, scoped to the loaded architecture model. Select any element to inspect it, then ask me to explain it, trace its cross-layer references, or validate reference integrity.";

/**
 * Seed the design's DrBot greeting into the chat store once, on first mount,
 * when the thread is empty. Mirrors the design's `componentDidMount` seeding so
 * the drawer opens with an intro instead of a blank thread. Lives on AppShell
 * (always mounted) rather than ChatDrawer (renders only when `chatOpen`), so the
 * greeting is present the moment the drawer first opens. Guarded on empty
 * messages so it never duplicates after a conversation has started.
 */
function useSeedGreeting() {
  // Seeded again whenever the thread empties: a new conversation, or another
  // checkout opened (its conversation is a new one).
  const empty = useChatStore((s) => s.messages.length === 0);
  useEffect(() => {
    if (!empty) return;
    const store = useChatStore.getState();
    if (store.messages.length > 0) return;
    const now = new Date().toISOString();
    const greeting: ChatMessage = {
      id: `msg-greeting-${Date.now()}`,
      role: 'assistant',
      conversationId: store.activeConversationId ?? 'greeting',
      timestamp: now,
      parts: [{ type: 'text', content: GREETING_TEXT, timestamp: now } as TextContent],
    };
    store.addMessage(greeting);
  }, [empty]);
}

/**
 * Seed an initial selection once data loads, so the active view renders
 * populated content instead of an empty prompt. Prefers the design's default
 * layer, falling back to the first populated one. Runs for the Model view
 * (element selection) and the Schema view (node-type selection). The
 * Changesets view opens on its inbox, so it selects nothing.
 */
function useDefaultSelection() {
  const view = useUiStore((s) => s.view);
  const layerId = useUiStore((s) => s.layerId);
  const navigateToElement = useUiStore((s) => s.navigateToElement);
  const navigateToSpecNode = useUiStore((s) => s.navigateToSpecNode);
  const { derived: model } = useModel();
  const { derived: spec, raw: specRaw } = useSpec();

  useEffect(() => {
    if (view === 'changesets') return;

    if (layerId) return;

    if (view === 'model') {
      if (model.nodes.length === 0) return;
      // A link's `?node=` with no `?layer=` is selected already: the router reads
      // its layer off the element (#653), so a default must not replace it.
      // Nor a `?trace=` link: the router gives it its element's layer and selection.
      if (useUiStore.getState().selectedId || useUiStore.getState().traceId) return;
      const layer = model.nodesByLayer[DEFAULT_LAYER]?.length
        ? DEFAULT_LAYER
        : Object.keys(model.nodesByLayer)[0];
      if (!layer) return;
      const first = model.nodesByLayer[layer]?.[0];
      if (first) navigateToElement(first.id, layer);
      return;
    }

    if (view === 'spec') {
      if (Object.keys(spec.byLayer).length === 0) return;
      const layer = spec.byLayer[DEFAULT_LAYER]?.typeCount
        ? DEFAULT_LAYER
        : LAYER_ORDER.find((s) => spec.byLayer[s]?.typeCount);
      if (!layer) return;
      const firstType = firstNodeTypeId(specRaw, layer);
      if (firstType) navigateToSpecNode(firstType, layer);
    }
  }, [
    view,
    layerId,
    model,
    spec,
    specRaw,
    navigateToElement,
    navigateToSpecNode,
  ]);
}

export function AppShell() {
  const view = useUiStore((s) => s.view);
  // Model + Schema render the graph Canvas (Inspector drawer lives inside it);
  // Changesets renders the diff list + changeset detail.
  const isChangesets = view === 'changesets';
  // Architecture renders the C4 diagrams; its details drawer lives inside its canvas.
  const isArchitecture = view === 'architecture';
  // No changeset open: the inbox takes the whole canvas.
  const hasChangeset = useUiStore((s) => s.changesetId !== null);

  useDefaultSelection();
  useSeedGreeting();
  useLiveChangesetUpdates();
  useLiveModelUpdates();
  useLiveAnnotationUpdates();

  return (
    <div
      style={{
        height: '100vh',
        minWidth: 880,
        display: 'flex',
        flexDirection: 'column',
        background: 'rgb(var(--shell-bg))',
        color: 'rgb(var(--shell-fg-1))',
        fontFamily: 'Inter, system-ui, sans-serif',
        overflow: 'hidden',
      }}
      data-testid="app-shell"
    >
      <Topbar />
      <div
        style={{
          flex: 1,
          display: 'flex',
          minHeight: 0,
          position: 'relative',
        }}
      >
        <LeftRail />
        {/* Model + Schema: live graph (Inspector drawer inside it). Changesets: diff list + detail column.
            Architecture: the C4 diagrams. */}
        {isArchitecture ? <ArchitectureCanvas /> : isChangesets ? <ChangesetCanvas /> : <Canvas />}
        {isChangesets && hasChangeset && <ChangesetInspector />}
        {/* DrBot: a floating panel over the view's area (fixed, anchored via
            useChatAnchor), or, docked, a column / rail tab at the row's end. */}
        <ChatDrawer />
      </div>
      <StatusBar />
    </div>
  );
}

export default AppShell;
