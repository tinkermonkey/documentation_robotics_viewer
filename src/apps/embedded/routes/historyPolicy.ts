/**
 * The browser history policy for graph moves (#619): whether a change of
 * "where you are" PUSHES a new history entry, REPLACES the current one, or
 * COALESCES into it (a replace that keeps the entry the step it was).
 *
 * Pure. The router calls it from its store → URL effect with what changed
 * since the URL was last written:
 *
 * - **destination**: a view, mode, layer, tab, changeset or deliberate
 *   navigation (`uiStore.navSeq`) change. Always a push.
 * - **move** (`uiStore.graphMove`, when its `seq` is new): what the user did
 *   in a graph. `select` (node, edge, lane, C4 box, reviewed change),
 *   `focus` (Impact focus) and `expand` (a lane or group opened) push;
 *   `dwell` (the viewport settled after a pan or zoom) and `fit` (a mount,
 *   resize, toolbar or fullscreen fit) replace; `recentre` (centerOnSelect)
 *   coalesces with the selection it centres on, else pushes.
 * - no move and no destination: a store change nobody chose here (a stale
 *   selection dropped, a restore). Replace.
 *
 * Rapid repeats coalesce: the same move on the same target within
 * `COALESCE_MS` of the push it repeats (a double-click) is one step. A clear
 * (a move with target null: deselect, unfocus) never coalesces: it undoes the
 * select before it, and merging the two would leave Back with nothing to do.
 */

export type GraphMoveKind = 'select' | 'focus' | 'expand' | 'recentre' | 'dwell' | 'fit';

export interface GraphMove {
  /** Bumped by every move, so the router can tell a new move from one it has seen. */
  seq: number;
  kind: GraphMoveKind;
  /** What the move is about: the node, edge, box, change or group (null: a clear). */
  target: string | null;
  /** `Date.now()` when it was made. */
  at: number;
}

/** The last push the router made, to coalesce a repeat of it. */
export interface LastPush {
  kind: GraphMoveKind | 'destination';
  target: string | null;
  at: number;
}

export type HistoryStep = 'push' | 'replace' | 'coalesce';

/** A second click this soon after the push it repeats is the same step (a double-click). */
export const COALESCE_MS = 500;

/** Moves that are a step of their own. */
const STEP_MOVES: ReadonlySet<GraphMoveKind> = new Set(['select', 'focus', 'expand']);

export interface HistoryStepInput {
  destination: boolean;
  /** The graph move behind this change, or null when no new move was recorded. */
  move: GraphMove | null;
  /** What the current entry has selected (its node, edge, box or focus), if anything. */
  entrySelection: string | null;
  lastPush: LastPush | null;
}

export function decideHistoryStep({ destination, move, entrySelection, lastPush }: HistoryStepInput): HistoryStep {
  if (destination) return 'push';
  if (!move) return 'replace';
  if (move.kind === 'dwell' || move.kind === 'fit') return 'replace';
  // A clear (target null) is never a repeat: it undoes the select before it.
  const repeatsLastPush =
    !!lastPush &&
    move.target !== null &&
    lastPush.target === move.target &&
    (lastPush.kind === move.kind || (move.kind === 'recentre' && lastPush.kind !== 'recentre')) &&
    move.at - lastPush.at >= 0 &&
    move.at - lastPush.at <= COALESCE_MS;
  if (move.kind === 'recentre') {
    // centerOnSelect pans to the node just selected: that is the selection's step.
    return move.target !== null && (move.target === entrySelection || repeatsLastPush) ? 'coalesce' : 'push';
  }
  if (STEP_MOVES.has(move.kind)) return repeatsLastPush ? 'coalesce' : 'push';
  return 'replace';
}

/**
 * What a store → URL write is about, to tell a viewport report from a canvas the browser has just left (#749).
 * `viewportOnly`: the only thing new is a dwell or fit of the canvas (no destination, selection, tab or other
 * URL-visible state, no select / focus / expand / recentre move). `urlAhead`: the browser's URL is not the one
 * the router last rendered (Back or Forward moved it and the router, or React, has not caught up). `storeAhead`:
 * the store moved under the render this write was made from (a restore from that URL has just run).
 */
export interface ViewportWriteInput {
  viewportOnly: boolean;
  urlAhead: boolean;
  storeAhead: boolean;
}

/**
 * A viewport dwell or fit reported by a canvas while Back or Forward is in flight belongs to the entry being left.
 * Writing it would REPLACE the entry the browser has just reached with the view being left (the Back is undone,
 * the entry's own `?vp=` lost), so it is dropped: the URL → store restore that follows puts the entry's own
 * viewport back. Only a viewport-only change is ever dropped; a real state change is always written.
 */
export function isStaleViewportWrite({ viewportOnly, urlAhead, storeAhead }: ViewportWriteInput): boolean {
  return viewportOnly && (urlAhead || storeAhead);
}

/**
 * Whether the browser's URL holds a destination the render has not absorbed yet: Back or Forward has moved the
 * hash, and the router (which reads it on `popstate`, a task later) and React have not caught up, so the `search`
 * a render holds is still the entry being left. Compares the URL's params with the render's, key by key (the
 * `keys` that name a destination, never `vp`); a missing param and an empty one read the same. `path`, when
 * given, is the section and view the render holds: a hash whose path ends in another pair (Model graph → page)
 * is ahead too, with every param equal.
 */
export function isBrowserAheadOfRender(
  hash: string,
  rendered: object,
  keys: readonly string[],
  path?: { section?: string; view?: string },
): boolean {
  if (path?.section && path.view) {
    const hashPath = hash.split('?')[0];
    if (!hashPath.endsWith(`/${path.section}/${path.view}`)) return true;
  }
  const query = hash.indexOf('?') < 0 ? '' : hash.slice(hash.indexOf('?') + 1);
  const params = new URLSearchParams(query);
  return keys.some((key) => (params.get(key) ?? '') !== String((rendered as Record<string, unknown>)[key] ?? ''));
}
