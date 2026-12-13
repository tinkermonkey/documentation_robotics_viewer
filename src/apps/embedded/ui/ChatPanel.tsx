/**
 * ChatPanel — the message thread + suggestions + composer for the DrBot drawer.
 *
 * Wires the kept `chatService`/`chatStore` to Heimdall's chat suite:
 *   - the store's `messages` are flattened by `toHeimdallMessages` (chatAdapter)
 *     into Heimdall `<ChatMessage>` rows (markdown body via `<ChatMarkdownContent>`,
 *     plus tool/thinking blocks);
 *   - `<ChatSuggestions>` shows only while `messages.length <= 1`, contextual to
 *     the current selection (element name / `{layer} layer`);
 *   - `<ChatComposer>` is controlled locally, labelled with a scope derived from
 *     `uiStore` (selected element, layer, meta-model, or changeset), and reflects
 *     `chatStore.isStreaming` via `loading`.
 *
 * Submitting (composer or a suggestion click) calls `chatService.sendMessage`
 * with a viewer-context block (data/chatContext.ts) describing what's open —
 * the same layer/selection the composer's "talking to …" label names — so
 * DrBot can resolve "this element". The thread shows only the typed text.
 * Errors — including the "-32001 no chat client" / SDK-unavailable case — are
 * surfaced inline and non-fatally (the send promise rejects but the store error
 * + the assistant message's error part already capture it).
 */

import { useMemo, useState } from 'react';
import {
  ChatContainer,
  ChatMessage,
  ChatComposer,
  ChatSuggestions,
  ChatMarkdownContent,
} from '@tinkermonkey/heimdall-ui';
import { useChatStore } from '../stores/chatStore';
import { chatService } from '../services/chatService';
import { useUiStore } from './uiStore';
import { layerLabel } from './domain';
import { parsePairKey } from '../data/coverage';
import { useModel } from '../data/useModel';
import { useChangesets } from '../data/useChangesets';
import { buildModelIndex, dottedId, edgeMetadata } from '../data/modelGraph';
import { buildChatContext, type ChatContextC4, type ChatContextElement } from '../data/chatContext';
import { useC4Model, useC4Overlay } from '../data/c4/useC4Model';
import { buildC4View } from '../data/c4/c4Views';
import { elementStatusWords } from './c4Marks';
import { toHeimdallMessages, type HeimdallChatRow } from './chatAdapter';

const BASE_SUGGESTIONS = [
  'What does this element do?',
  'Show cross-layer references',
  'Any unresolved references?',
  'Explain the data-model layer',
];

/** Render a row's body by kind: markdown, an inline error, or subtle usage. */
function RowBody({ row }: { row: HeimdallChatRow }) {
  if (row.bodyKind === 'error') {
    return (
      <span
        style={{ color: '#F43F5E', fontSize: 12.5, lineHeight: 1.5 }}
        data-testid="chat-error-line"
      >
        {row.body}
      </span>
    );
  }
  if (row.bodyKind === 'usage') {
    return (
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10.5,
          color: 'rgb(var(--canvas-fg-3))',
        }}
      >
        {row.body}
      </span>
    );
  }
  return <ChatMarkdownContent content={row.body} isStreaming={row.isStreaming} />;
}

export function ChatPanel() {
  const view = useUiStore((s) => s.view);
  const layerId = useUiStore((s) => s.layerId);
  const selectedId = useUiStore((s) => s.selectedId);
  const changesetId = useUiStore((s) => s.changesetId);

  const messages = useChatStore((s) => s.messages);
  const isStreaming = useChatStore((s) => s.isStreaming);
  const turnQueued = useChatStore((s) => s.turnQueued);
  const error = useChatStore((s) => s.error);

  const { derived: model } = useModel();
  const { derived: changesets } = useChangesets();

  const index = useMemo(() => buildModelIndex(model), [model]);
  const { model: c4Model } = useC4Model();
  const c4SelectedId = useUiStore((s) => s.c4SelectedId);
  const c4ChangesetId = useUiStore((s) => s.c4ChangesetId);
  // With a changeset laid over the diagram, the boxes drawn (ghosts too) are the overlay's.
  const c4Overlay = useC4Overlay(view === 'architecture' ? c4ChangesetId : null);
  const c4Drawn = c4Overlay.overlay?.union ?? c4Model;
  const selectedNode =
    view === 'model' && selectedId ? index.byUuid.get(selectedId) : undefined;
  const selectedName = selectedNode?.name;
  const layerName = layerId ? layerLabel(layerId) : '';

  // ─── scope label (composer "talking to …") ────────────────────────────────
  const scopeLabel = useMemo(() => {
    if (view === 'changesets') {
      const cs = changesets.list.find((c) => c.id === changesetId);
      return cs ? cs.name : 'changesets';
    }
    if (view === 'architecture') {
      return (c4SelectedId && c4Drawn.byId.get(c4SelectedId)?.name) || 'architecture';
    }
    if (selectedName) return selectedName;
    if (layerName) return `${layerName} layer`;
    return 'meta-model';
  }, [view, changesets.list, changesetId, selectedName, layerName, c4SelectedId, c4Drawn]);

  // ─── contextual suggestions ───────────────────────────────────────────────
  const suggestions = useMemo(() => {
    if (selectedName) {
      return [
        `What does ${selectedName} do?`,
        'Show cross-layer references',
        'Any unresolved references?',
        layerName ? `Explain the ${layerName} layer` : BASE_SUGGESTIONS[3],
      ];
    }
    if (layerName) {
      return [
        ...BASE_SUGGESTIONS.slice(0, 3),
        `Explain the ${layerName} layer`,
      ];
    }
    return BASE_SUGGESTIONS;
  }, [selectedName, layerName]);

  const rows = useMemo(() => toHeimdallMessages(messages), [messages]);

  const [input, setInput] = useState('');

  /** What the user has open right now, read live from the store at send time. */
  const viewerContext = (): string | null => {
    const s = useUiStore.getState();
    const element = (uuid: string): ChatContextElement | undefined => {
      const node = index.byUuid.get(uuid);
      return node ? { name: node.name, ref: dottedId(node) } : undefined;
    };
    let selectedEdge;
    if (s.view === 'model' && s.selectedEdgeId) {
      const meta = edgeMetadata(model, s.selectedEdgeId, index, undefined);
      const source = meta && element(meta.sourceNode.id);
      const target = meta && element(meta.targetNode.id);
      if (meta && source && target) selectedEdge = { predicate: meta.predicate, source, target };
    }
    const cs = s.view === 'changesets' ? changesets.list.find((c) => c.id === s.changesetId) : undefined;
    let c4: ChatContextC4 | undefined;
    if (s.view === 'architecture') {
      if (s.c4Level === 'coverage') {
        const pair = parsePairKey(s.c4Scope);
        return buildChatContext({
          c4: { level: 'coverage', scopeName: pair ? `${layerLabel(pair.source)} → ${layerLabel(pair.target)}` : undefined },
          view: s.view,
          mode: s.mode,
          layerId: s.layerId,
        });
      }
      if (s.c4Level === 'navigation') {
        return buildChatContext({ c4: { level: 'navigation' }, view: s.view, mode: s.mode, layerId: s.layerId });
      }
      if (s.c4Level === 'deployment') {
        // The Deployment diagram's boxes are named by the dotted id of the element behind them (an instance
        // `<container>@<host>`): that is what DrBot can look up in the model.
        return buildChatContext({
          c4: {
            level: 'deployment',
            scopeName: s.c4Scope?.replace(/^environment:/, '') ?? undefined,
            selected: s.c4SelectedId
              ? { name: s.c4SelectedId, kind: 'deployment box', refs: s.c4SelectedId.startsWith('environment:') ? [] : s.c4SelectedId.split('@') }
              : undefined,
          },
          view: s.view,
          mode: s.mode,
          layerId: s.layerId,
        });
      }
      if (s.c4Level === 'dynamic') {
        // The scenario is the navigation flow's dotted id; a participant is named by the dotted id of the element behind
        // it (what DrBot can look up in the model), a step by its number in the scenario.
        const step = s.c4SelectedId?.startsWith('step:');
        return buildChatContext({
          c4: {
            level: 'dynamic',
            scopeName: s.c4Scope ?? undefined,
            selected: s.c4SelectedId
              ? step
                ? { name: `Step ${s.c4SelectedId.slice('step:'.length)}`, kind: 'dynamic step', refs: s.c4Scope ? [s.c4Scope] : [] }
                : {
                    name: c4Drawn.byId.get(s.c4SelectedId)?.name ?? s.c4SelectedId,
                    kind: 'dynamic participant',
                    // The model elements behind the box (a stand-in has none): what DrBot can look up.
                    refs: c4Drawn.byId.get(s.c4SelectedId)?.sources.map((src) => src.ref) ?? [],
                  }
              : undefined,
          },
          view: s.view,
          mode: s.mode,
          layerId: s.layerId,
        });
      }
      const c4View = buildC4View(c4Drawn, s.c4Level, s.c4Scope);
      const selected = s.c4SelectedId ? c4Drawn.byId.get(s.c4SelectedId) : undefined;
      const { overlay, detail } = c4Overlay;
      const csName = s.c4ChangesetId
        ? (detail?.name ?? changesets.list.find((c) => c.id === s.c4ChangesetId)?.name ?? s.c4ChangesetId)
        : undefined;
      const status =
        overlay && selected
          ? elementStatusWords(
              overlay.diff.elements.get(selected.id),
              overlay.diff.rollUp.get(selected.id),
              (id) => overlay.union.byId.get(id)?.name,
            ).join(', ')
          : '';
      c4 = {
        level: c4View.level,
        scopeName: c4View.scope?.name,
        selected: selected
          ? { name: selected.name, kind: selected.kind, refs: selected.sources.map((src) => src.ref) }
          : undefined,
        changeset:
          s.c4ChangesetId && csName
            ? {
                id: s.c4ChangesetId,
                name: csName,
                shown: overlay ? (overlay.mode === 'apply' ? 'applied' : 'reverted') : undefined,
                selectedStatus: status || undefined,
              }
            : undefined,
      };
    }
    return buildChatContext({
      c4,
      view: s.view,
      mode: s.mode,
      layerId: s.layerId,
      layerLabel: s.layerId ? layerLabel(s.layerId) : undefined,
      selectedNode: s.view === 'model' && s.selectedId ? index.byUuid.get(s.selectedId) : undefined,
      selectedSpecNodeId: s.view === 'spec' ? (s.selectedId ?? undefined) : undefined,
      selectedEdge,
      changeset: cs ? { id: cs.id, name: cs.name } : undefined,
    });
  };

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;
    setInput('');
    // chatService handles optimistic user/assistant messages + streaming; on
    // failure it records the error in the store (and the assistant message),
    // so swallow the rejection here to keep the UI non-fatal.
    void chatService.sendMessage(trimmed, viewerContext()).catch(() => {
      /* surfaced via chatStore.error + the assistant error part */
    });
  };

  const showSuggestions = messages.length <= 1;

  // Pinned footer: optional inline error, contextual suggestions (only while the
  // thread is empty/greeting), then the composer. Mirrors the design's
  // flex:none footer stack below the scrolling ChatContainer thread.
  const footer = (
    <>
      {error && (
        <div
          role="alert"
          data-testid="chat-store-error"
          style={{
            flex: 'none',
            margin: '6px 12px 0 12px',
            padding: '8px 10px',
            borderRadius: 8,
            fontSize: 12,
            lineHeight: 1.45,
            color: '#F43F5E',
            background: 'rgba(244,63,94,0.08)',
            border: '1px solid rgba(244,63,94,0.25)',
          }}
        >
          {/-32001|sdk|not (?:installed|available)/i.test(error)
            ? 'No chat client is available on the server (the Claude SDK is not installed). The drawer is read-only until it is enabled.'
            : error}
        </div>
      )}

      {turnQueued && (
        <div
          role="status"
          data-testid="chat-turn-queued"
          style={{
            flex: 'none',
            margin: '6px 12px 0 12px',
            padding: '8px 10px',
            borderRadius: 8,
            fontSize: 12,
            lineHeight: 1.45,
            color: 'rgb(var(--canvas-fg-2))',
            background: 'rgb(var(--canvas-surface))',
            border: '1px dashed rgb(var(--canvas-border))',
          }}
        >
          {turnQueued.message ||
            `Queued: ${turnQueued.running} DrBot ${turnQueued.running === 1 ? 'reply is' : 'replies are'} running` +
              (turnQueued.maxTurns ? ` (at most ${turnQueued.maxTurns} at once)` : '') +
              `. This one is ${ordinal(turnQueued.position)} in line and starts when one ends.`}
        </div>
      )}

      {showSuggestions && (
        <div
          style={{
            flex: 'none',
            padding: '10px 12px 6px 12px',
            borderTop: '1px solid rgb(var(--canvas-border))',
          }}
        >
          <ChatSuggestions suggestions={suggestions} onSelect={(s) => send(s)} />
        </div>
      )}

      <div style={{ flex: 'none', padding: '0 8px 10px 8px' }}>
        <ChatComposer
          value={input}
          onChange={setInput}
          onSubmit={(value) => send(value)}
          scopeLabel={scopeLabel}
          placeholder="Ask about the model…"
          loading={isStreaming}
        />
      </div>
    </>
  );

  return (
    <ChatContainer composer={footer}>
      {rows.map((row) => (
        <ChatMessage
          key={row.id}
          role={row.role}
          senderName={row.senderName}
          timestamp={row.timestamp}
          body={<RowBody row={row} />}
          toolBlock={row.toolBlock}
          thinkingBlock={row.thinkingBlock}
        />
      ))}
    </ChatContainer>
  );
}

export default ChatPanel;

/** 1 → "1st", 2 → "2nd", 11 → "11th". */
function ordinal(n: number): string {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  return `${n}${({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th'}`;
}
