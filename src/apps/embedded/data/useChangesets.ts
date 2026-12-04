/**
 * useChangesets — thin wrapper over the kept React Query hook
 * `useGetapiprojectsprojectcheckoutscheckoutchangesets` (scoped to the route's checkout).
 *
 * The `/api/changesets` payload is `{ version, changesets: { [id]: {...} } }`
 * (or an empty `{}` when a model has no changesets). Derives a stable, ordered
 * list of changeset summaries for the nav tree.
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useQueries, useQueryClient } from '@tanstack/react-query';
import {
  ApiError,
  getApiClient,
  useGetapiprojectsprojectcheckoutscheckoutchangesets,
  useGetapiprojectsprojectcheckoutscheckoutchangesetschangesetId,
} from '../../../core/services/generatedApiClient';
import { SCOPED_QUERY, invalidateCheckout, isForCheckout, scopedKey, useCheckoutRef } from './checkoutScope';
import { toChangeRows, type ChangeRecord, type ChangeRow } from './changesets';
import { PLAN_VERIFICATION_KEY } from './planVerification';
import {
  reviewCounts,
  type ChangesetOrigin,
  type ChangesetReview,
  type ReviewCounts,
  type UnstagedChange,
} from './changesetReview';
import { websocketClient } from '../services/websocketClient';
import {
  purposeFields,
  toScope,
  type ChangesetMove,
  type ChangesetPurpose,
  type ChangesetScope,
} from './changesetPurpose';
import {
  mergeBaseChanges,
  toCommitDrift,
  toDrift,
  toDriftSummary,
  type ChangesetDrift,
  type ChangesetDriftSummary,
  type CommitDrift,
  type DriftBaseChanges,
} from './changesetDrift';

/** Review progress the list reports per changeset (a dr CLI with changeset review). */
export interface ChangesetReviewProgress {
  decided: number;
  total: number;
  asked: number;
}

export interface ChangesetSummary {
  id: string;
  name: string;
  status: string;
  created: string;
  changesCount: number;
  description?: string;
  origin?: ChangesetOrigin;
  revision?: number;
  /** Absent from a dr CLI without changeset review. */
  review?: ChangesetReviewProgress;
  /** What it is for (a dr CLI with changeset purposes; known values only). */
  purpose?: ChangesetPurpose;
  /** The moves the server allows now; undefined from an older dr CLI (see `canDo`). */
  actions?: ChangesetMove[];
  /** A verification record: the id of the plan it verifies. */
  verifies?: string;
  /** Base drift (a dr CLI that reports it; validated). Absent: the commit's 409 is the only signal. */
  drift?: ChangesetDriftSummary;
}

interface ChangesetEntry {
  name?: string;
  status?: string;
  created?: string;
  changes_count?: number;
  description?: string;
  origin?: ChangesetOrigin;
  revision?: number;
  review?: ChangesetReviewProgress;
  purpose?: unknown;
  actions?: unknown;
  verifies?: unknown;
  drift?: unknown;
  stillWriting?: unknown;
  [key: string]: unknown;
}

interface ChangesetsPayload {
  version?: string;
  changesets?: Record<string, ChangesetEntry>;
  [key: string]: unknown;
}

export interface ChangesetsDerived {
  list: ChangesetSummary[];
}

const EMPTY_DERIVED: ChangesetsDerived = { list: [] };

export function useChangesets() {
  const ref = useCheckoutRef();
  const query = useGetapiprojectsprojectcheckoutscheckoutchangesets(ref?.project ?? '', ref?.checkout ?? '', {
    enabled: !!ref,
  });
  const raw = query.data as ChangesetsPayload | undefined;

  const derived = useMemo<ChangesetsDerived>(() => {
    const map = raw?.changesets;
    if (!map) return EMPTY_DERIVED;

    const list: ChangesetSummary[] = Object.entries(map).map(([id, entry]) => ({
      id,
      name: entry.name ?? id,
      status: entry.status ?? 'unknown',
      created: entry.created ?? '',
      changesCount: entry.changes_count ?? 0,
      description: entry.description,
      origin: entry.origin,
      revision: entry.revision,
      review: entry.review,
      ...purposeFields(entry),
      ...withDrift(toDriftSummary(entry.drift)),
    }));

    // Newest first by created timestamp (stable for equal/empty timestamps).
    list.sort((a, b) => b.created.localeCompare(a.created));

    return { list };
  }, [raw]);

  return { ...query, derived };
}

// ─── Changeset detail ─────────────────────────────────────────────────────────

export interface ChangesetStats {
  additions: number;
  modifications: number;
  deletions: number;
}

interface ChangesetDetailPayload {
  id?: string;
  name?: string;
  status?: string;
  created?: string;
  modified?: string;
  baseSnapshot?: string;
  stats?: Partial<ChangesetStats>;
  changes?: ChangeRecord[];
  description?: string;
  revision?: number;
  origin?: ChangesetOrigin;
  unstaged?: UnstagedChange[];
  review?: ChangesetReview;
  purpose?: unknown;
  actions?: unknown;
  verifies?: unknown;
  scope?: unknown;
  drift?: unknown;
  [key: string]: unknown;
}

export interface ChangesetDetail {
  id: string;
  name: string;
  status: string;
  created: string;
  modified: string;
  baseSnapshot: string;
  stats: ChangesetStats;
  /** Op-coded row view-models for the diff list (in API order). */
  rows: ChangeRow[];
  /** Total change count. */
  changesCount: number;
  /** The raw change records (sequence order as served). */
  changes: ChangeRecord[];
  description?: string;
  /** The changeset's nextSequenceNumber; raised when DrBot restages. */
  revision?: number;
  origin?: ChangesetOrigin;
  /** Tombstones of unstaged / rewritten changes. */
  unstaged: UnstagedChange[];
  /**
   * The server-kept review. Undefined when the dr CLI predates changeset
   * review: verdicts then live in this browser (see useChangesetReview).
   */
  review?: ChangesetReview;
  /** What it is for (a dr CLI with changeset purposes; known values only). */
  purpose?: ChangesetPurpose;
  /** The moves the server allows now; undefined from an older dr CLI (see `canDo`). */
  actions?: ChangesetMove[];
  /** A verification record: the id of the plan it verifies. */
  verifies?: string;
  /** A verification record: what its extraction read. */
  scope?: ChangesetScope;
  /** Base drift with what changed in the base (a dr CLI that reports it; validated). */
  drift?: ChangesetDrift;
  /**
   * Evidence that something is still writing into this staged changeset (a
   * lock held by a write, or another writer staged into it in the last 30 s):
   * the server's own sentence. A snapshot that ages out; warn before Apply,
   * never block it. Absent when there is none, or from an older dr CLI.
   */
  stillWriting?: string;
  /** When this read of the detail was made (ms), so the warning can say how old it is. */
  readAt?: number;
}

/** Spreads `drift` only when the server sent a usable one. */
function withDrift<T>(drift: T | undefined): { drift?: T } {
  return drift ? { drift } : {};
}

const EMPTY_STATS: ChangesetStats = { additions: 0, modifications: 0, deletions: 0 };

/**
 * useChangeset — detail hook over `GET /api/changesets/:id` (kept React Query
 * client, cached per id). Maps `stats` + `changes` into a render-ready detail
 * object. The query is disabled until `id` is non-null so entering the view
 * without a selection issues no request.
 */
export function useChangeset(id: string | null) {
  const ref = useCheckoutRef();
  const query = useGetapiprojectsprojectcheckoutscheckoutchangesetschangesetId(
    ref?.project ?? '',
    ref?.checkout ?? '',
    id ?? '',
    { enabled: Boolean(id) && !!ref },
  );
  const raw = query.data as ChangesetDetailPayload | undefined;

  const detail = useMemo<ChangesetDetail | null>(() => {
    if (!raw) return null;
    const scope = toScope(raw.scope);
    return {
      id: raw.id ?? id ?? '',
      name: raw.name ?? raw.id ?? '',
      status: raw.status ?? 'unknown',
      created: raw.created ?? '',
      modified: raw.modified ?? '',
      baseSnapshot: raw.baseSnapshot ?? '',
      stats: {
        additions: raw.stats?.additions ?? 0,
        modifications: raw.stats?.modifications ?? 0,
        deletions: raw.stats?.deletions ?? 0,
      },
      rows: toChangeRows(raw.changes),
      changesCount: raw.changes?.length ?? 0,
      changes: raw.changes ?? [],
      description: raw.description,
      revision: raw.revision,
      origin: raw.origin,
      unstaged: raw.unstaged ?? [],
      review: raw.review,
      ...purposeFields(raw),
      ...(scope ? { scope } : {}),
      ...withDrift(toDrift(raw.drift)),
      ...(typeof raw.stillWriting === 'string' && raw.stillWriting.trim() ? { stillWriting: raw.stillWriting } : {}),
      readAt: query.dataUpdatedAt,
    };
    // `query.dataUpdatedAt` moves with `raw`: a refetch that answers the same body is still a newer read.
  }, [raw, id, query.dataUpdatedAt]);

  return { ...query, detail, emptyStats: EMPTY_STATS };
}

// ─── Commit / discard ─────────────────────────────────────────────────────────
// The mutations themselves are the generated `usePostapichangesetschangesetIdcommit`
// / `...discard` hooks, which refetch the changesets (and, for a commit, the model).

/** `commit` applies a staged changeset to the model; `discard` throws its changes away. */
export type ChangesetAction = 'commit' | 'discard';

/** `POST /api/changesets/:id/{commit,discard}` response. */
export interface ChangesetActionResult {
  id: string;
  name: string;
  status: string;
  /** Commit only: changes applied / skipped as already present / failed. */
  committed?: number;
  skipped?: number;
  failed?: number;
  /** Every sequence number left out, cascades included (a dr CLI with review). */
  dropped?: number[];
  /** Blocking links deleted with their elements. */
  linksDeleted?: number;
  /** Commit only: what landing did about drift, when it landed over some (a newer dr CLI; validated). */
  drift?: CommitDrift;
}

/**
 * The commit response as the viewer reads it: the shape above, with `drift`
 * validated (a malformed one is dropped, never rendered).
 */
export function toActionResult(data: unknown): ChangesetActionResult {
  const result = (data ?? {}) as ChangesetActionResult;
  const { drift: wire, ...rest } = result as ChangesetActionResult & { drift?: unknown };
  const drift = toCommitDrift(wire);
  return { ...rest, ...(drift ? { drift } : {}) };
}

/**
 * A 422 commit refusal for deletes still in use: `{ error, blockers }`, keyed
 * by the delete's sequence number. Null for any other error.
 */
export function commitBlockers(error: unknown): Record<string, unknown[]> | null {
  if (!(error instanceof ApiError) || error.status !== 422) return null;
  try {
    const parsed = JSON.parse(error.body) as { blockers?: unknown };
    const b = parsed.blockers;
    return b && typeof b === 'object' && !Array.isArray(b) ? (b as Record<string, unknown[]>) : null;
  } catch {
    return null;
  }
}

/**
 * A 409 commit refusal for a verification record, which is never landed (a
 * dr CLI with changeset purposes). Its message names the plan to land
 * instead, and mentions drift, so it is checked before `isDriftError`.
 */
export function isVerificationRecordRefusal(error: unknown): boolean {
  if (!(error instanceof ApiError) || error.status !== 409) return false;
  // A verification record or an upgrade record: neither is ever landed.
  return /verification record|upgrade record/i.test(error.serverMessage ?? error.body);
}

/** A 409 commit refusal whose message says the model drifted since staging. */
export function isDriftError(error: unknown): boolean {
  if (!(error instanceof ApiError) || error.status !== 409) return false;
  if (isVerificationRecordRefusal(error)) return false;
  return /drift|changed since/i.test(error.serverMessage ?? error.body);
}

/**
 * Why a commit/discard was refused: the server's `{ error }` message (e.g. the
 * validation errors that blocked a commit), else the raw response, else the
 * error's own message (a network failure).
 */
export function changesetActionErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.serverMessage ?? (error.body.trim() || error.message);
  return error instanceof Error ? error.message : String(error);
}

/**
 * A 404 for a changeset: the server has none with this id. A current dr CLI
 * deletes a changeset when it is discarded, so this is also what a discarded
 * one looks like.
 */
export function isChangesetGone(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404;
}

export const CHANGESET_GONE_MESSAGE =
  'This changeset is gone: the server has none with this id. A discarded changeset is deleted, so a link to one ends here.';

/**
 * What to show when a changeset's detail can't be loaded, instead of a
 * "loading" message that never resolves. A refused token (401/403) usually
 * means this tab holds an older server's token: reloading picks up the stored
 * one.
 */
export function changesetLoadErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 401 || error.status === 403) {
      return "couldn't load the changeset: the server refused this tab's access token. Reload the page, or open the viewer again from its link.";
    }
    if (error.status === 404) return CHANGESET_GONE_MESSAGE;
  }
  return `couldn't load the changeset: ${changesetActionErrorMessage(error)}`;
}

/**
 * Refetch the changesets when the `dr visualize` server announces a changeset
 * change. It broadcasts `{ type: 'changesets.updated', ids, active }` after
 * any write under `documentation-robotics/changesets/` — a changeset created,
 * activated or staged into from the CLI or by DrBot — and after a commit or
 * discard from the viewer. Without it the cached list would stay stale for its
 * 5-minute `staleTime`, so a changeset DrBot just made wouldn't show up for
 * review. It also refetches Tier 1's spend (useTier1), which an extraction
 * moves, and any plan-vs-as-built comparison (usePlanVerification). A model change arrives through useLiveModelUpdates. Mount once
 * (AppShell).
 */
export function useLiveChangesetUpdates() {
  const queryClient = useQueryClient();
  const ref = useCheckoutRef();
  useEffect(() => {
    if (!ref) return;
    const refetch = (message: unknown) => {
      if (!isForCheckout(message, ref)) return;
      invalidateCheckout(queryClient, ref, [
        SCOPED_QUERY.changesets,
        SCOPED_QUERY.changeset,
        // An extraction stages a changeset as it spends: Tier 1's month moves with it.
        SCOPED_QUERY.tier1,
      ]);
      // A plan compared with what was built (usePlanVerification) reads both changesets.
      queryClient.invalidateQueries({ queryKey: [PLAN_VERIFICATION_KEY, ref.project, ref.checkout] });
    };
    websocketClient.on(CHANGESETS_UPDATED_EVENT, refetch);
    return () => websocketClient.off(CHANGESETS_UPDATED_EVENT, refetch);
  }, [queryClient, ref]);
}

/** The server's changeset-change broadcast (see the CLI's `broadcastChangesetsUpdated`). */
export const CHANGESETS_UPDATED_EVENT = 'changesets.updated';

/**
 * Review counts for staged changesets whose list entry has none (a dr CLI
 * without review), worked out from each one's detail and the verdicts kept in
 * this browser, by the same definition the CLI uses (`reviewCounts`). The
 * details share the detail hook's cache. Keyed by changeset id; missing while
 * a detail loads.
 */
export function useLocalReviewCounts(
  changesetIds: string[],
  localDecisions: Record<string, ChangesetReview['decisions']>,
): Record<string, ReviewCounts> {
  const ref = useCheckoutRef();
  const results = useQueries({
    queries: changesetIds.map((id) => ({
      queryKey: scopedKey(SCOPED_QUERY.changeset, ref, id),
      queryFn: () => getApiClient().getapiprojectsprojectcheckoutscheckoutchangesetschangesetId(ref!.project, ref!.checkout, id),
      enabled: !!ref,
    })),
  });
  // A few staged changesets at most: cheap enough to work out per render.
  const out: Record<string, ReviewCounts> = {};
  changesetIds.forEach((id, i) => {
    const detail = results[i]?.data as ChangesetDetailPayload | undefined;
    if (!detail) return;
    out[id] = reviewCounts({
      changes: detail.changes ?? [],
      unstaged: detail.unstaged ?? [],
      review: { decisions: localDecisions[id] ?? {} },
    });
  });
  return out;
}

/**
 * The drift base changes a detail shows, with the pages after the first on
 * request (#651). The detail takes `?driftLimit=` and `?driftOffset=`: the
 * first page arrives with the detail, and each `loadMore` reads the next one
 * (`page.nextOffset`, at the same `limit`) and folds it in. What was read is
 * dropped when the first page's counts change (a re-staged or re-baselined
 * changeset), and a read that lands after that is ignored.
 */
export function useDriftBasePages(changesetId: string, first: DriftBaseChanges | undefined) {
  const ref = useCheckoutRef();
  const key = `${changesetId}:${JSON.stringify(first?.counts ?? null)}:${first?.page?.limit ?? ''}`;
  const [more, setMore] = useState<{ key: string; changes: DriftBaseChanges } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shown = more && more.key === key ? more.changes : first;
  const nextOffset = shown?.page?.nextOffset;
  const limit = shown?.page?.limit;

  const loadMore = useCallback(async () => {
    if (!ref || !shown || nextOffset === undefined) return;
    setLoading(true);
    setError(null);
    try {
      const raw = (await getApiClient().getapiprojectsprojectcheckoutscheckoutchangesetschangesetId(
        ref.project,
        ref.checkout,
        changesetId,
        { driftOffset: String(nextOffset), ...(limit !== undefined ? { driftLimit: String(limit) } : {}) },
      )) as { drift?: unknown };
      const next = toDrift(raw.drift)?.baseChanges;
      if (!next) throw new Error('the server sent no further base changes');
      setMore((current) => {
        // Fold into what this key shows now: a read that finished after the base moved on is dropped.
        const base = current && current.key === key ? current.changes : first;
        return base ? { key, changes: mergeBaseChanges(base, next) } : current;
      });
    } catch (e) {
      setError(changesetActionErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [ref, shown, nextOffset, limit, changesetId, key, first]);

  return { changes: shown, hasMore: nextOffset !== undefined, loadMore, loading, error };
}

/**
 * Read a changeset's detail again now (the still-writing evidence ages out in
 * 30 s, so it is re-read on demand). Resolves when the new read is in.
 */
export function useRefreshChangeset(id: string): () => Promise<unknown> {
  const queryClient = useQueryClient();
  const ref = useCheckoutRef();
  return useCallback(
    () => queryClient.refetchQueries({ queryKey: scopedKey(SCOPED_QUERY.changeset, ref, id) }),
    [queryClient, ref, id],
  );
}
