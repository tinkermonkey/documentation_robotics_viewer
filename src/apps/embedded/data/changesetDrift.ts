/**
 * changesetDrift — whether a changeset's base changed under it since it was
 * staged, as the dr CLI reports it on `GET /api/changesets` and
 * `/api/changesets/:id` (`drift`), checked on the read with no commit attempt.
 *
 * | state            | means                                                        | blocks a commit |
 * | ---------------- | ------------------------------------------------------------ | --------------- |
 * | `none`           | the base is as it was                                        | no              |
 * | `content-free`   | the model's hash changed, nothing this one was staged against | no             |
 * | `drifted`        | the base changed in content under it                         | yes (409)       |
 * | `not-applicable` | a verification record, or a changeset no longer staged       | no              |
 * | `unknown`        | no base snapshot, or the check failed                        | no              |
 *
 * Two generations of the dr CLI read `drifted` differently:
 * - an older one refuses the commit (409) and says so with `blocksCommit: true`;
 *   the commit route takes no force, so the way forward is to have DrBot restage;
 * - a newer one (documentation_robotics, drift that warns) lands a drifted plan
 *   over its overlaps, merging an update onto the base's edit field by field; it
 *   refuses (409) only when plan and base changed the same field, and then says
 *   so with `blocksCommit: true` (CLI 0.22.0). Each overlap carries a
 *   `consequence` (what landing does about it, for the person) and a `resolve`
 *   (how to revise the plan, for the agent).
 * `driftTone` tells them apart (`blocks` vs `overlaps`).
 *
 * The detail adds, when the base's hash changed (content-free, drifted), when
 * the changeset was re-baselined (`rebaselined`: its base changes then count
 * from that base, and no overlap is cleared), the
 * staged changes the base now overlaps, what couldn't be checked for overlaps
 * (`notChecked`) and what changed in the base (`baseChanges`: exact counts and
 * layers; the lists are a page, cut at 50 by default with `truncated`, and a
 * newer CLI says what the page holds in `page`).
 *
 * Nothing from the wire reaches React unchecked (as in `tier1.ts` and
 * `changesetPurpose.ts`): a malformed `drift` is dropped, as is a malformed
 * entry in its lists. An older dr CLI sends no `drift`: everything here reads
 * undefined, and the commit's 409 is the only drift signal, as before.
 *
 * Stateless and JSX-free.
 */

import type { components } from '../../../core/types/api-client';

// ─── Wire types (the generated OpenAPI schemas) ───────────────────────────────

export type ChangesetDriftSummary = components['schemas']['ChangesetDriftSummary'];
type WireDrift = components['schemas']['ChangesetDrift'];
type WireOverlaps = NonNullable<WireDrift['overlapping']>;
type WireElementOverlap = WireOverlaps['elements'][number];
type WireRelationshipOverlap = WireOverlaps['relationships'][number];
/**
 * An overlap's `reason` may be one this viewer doesn't know yet (a newer CLI,
 * e.g. `removed-in-base`): the overlap is kept and shows under that name, so a
 * blocking drift never shows an empty list.
 */
/**
 * `consequence` and `resolve` are optional here: an older dr CLI sends neither,
 * and the overlap still shows (by its reason).
 */
type OverlapExtras = 'reason' | 'consequence' | 'resolve';
type Explained = { consequence?: string; resolve?: string };
export type ElementOverlap = Omit<WireElementOverlap, OverlapExtras> &
  Explained & { reason: WireElementOverlap['reason'] | (string & {}) };
export type RelationshipOverlap = Omit<WireRelationshipOverlap, OverlapExtras> &
  Explained & { reason: WireRelationshipOverlap['reason'] | (string & {}) };
export type DriftOverlaps = { elements: ElementOverlap[]; relationships: RelationshipOverlap[] };
type WireBaseChanges = NonNullable<WireDrift['baseChanges']>;
/** What a page of the base-change lists holds; absent from an older dr CLI. */
export type DriftPage = WireBaseChanges['page'];
export type DriftBaseChanges = Omit<WireBaseChanges, 'page'> & { page?: DriftPage };
export type ChangesetDrift = Omit<WireDrift, 'overlapping' | 'baseChanges'> & {
  overlapping?: DriftOverlaps;
  baseChanges?: DriftBaseChanges;
};
export type DriftState = ChangesetDriftSummary['state'];
/** Set when the changeset was re-baselined (`changeset_update` with `rebaseline`). */
export type DriftRebaselined = NonNullable<WireDrift['rebaselined']>;
/**
 * The drift a commit's result reports when it landed over drift: what happened
 * and the overlaps it landed over, each with what landing did about it.
 */
export type CommitDrift = { message: string; overlapping?: DriftOverlaps };
type BaseIndex = NonNullable<ChangesetDrift['baseIndex']>;
type BaseRelationship = DriftBaseChanges['relationshipsAdded'][number];
type ListCounts = DriftPage['totals'];
type NotChecked = NonNullable<ChangesetDrift['notChecked']>;

export const DRIFT_STATES: readonly DriftState[] = ['none', 'content-free', 'drifted', 'not-applicable', 'unknown'];
const BASE_INDEX: readonly BaseIndex[] = ['recorded', 'not-recorded', 'unreadable'];

// ─── Validation ───────────────────────────────────────────────────────────────

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function str(v: unknown): string | undefined {
  return typeof v === 'string' && v.length > 0 ? v : undefined;
}

function oneOf<T extends string>(v: unknown, known: readonly T[]): T | undefined {
  return typeof v === 'string' && (known as readonly string[]).includes(v) ? (v as T) : undefined;
}

function strings(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string' && s.length > 0) : [];
}

function count(v: unknown): number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
}

function relationship(v: unknown): BaseRelationship | undefined {
  if (!isObject(v)) return undefined;
  const source = str(v.source);
  const predicate = str(v.predicate);
  const target = str(v.target);
  return source && predicate && target ? { source, predicate, target } : undefined;
}

function relationships(v: unknown): BaseRelationship[] {
  return Array.isArray(v) ? v.map(relationship).filter((r): r is BaseRelationship => !!r) : [];
}

/**
 * The drift summary a list entry carries, when it is well formed: a known
 * state, a boolean `blocksCommit` (deprecated: a missing one reads as false). A missing message gets a plain one, never a
 * crash. Undefined for an older dr CLI (no `drift`) or a malformed one.
 */
export function toDriftSummary(v: unknown): ChangesetDriftSummary | undefined {
  if (!isObject(v)) return undefined;
  const state = oneOf(v.state, DRIFT_STATES);
  // `blocksCommit` is deprecated (a newer CLI may stop sending it): missing reads as false, a non-boolean is malformed.
  if (!state || (v.blocksCommit !== undefined && typeof v.blocksCommit !== 'boolean')) return undefined;
  return { state, blocksCommit: v.blocksCommit === true, message: str(v.message) ?? FALLBACK_MESSAGE[state] };
}

const FALLBACK_MESSAGE: Record<DriftState, string> = {
  none: 'The base model has not changed since this changeset was created.',
  'content-free': 'The base model changed, but nothing this changeset was staged against did.',
  drifted: 'The base model changed since this changeset was created, under what it stages.',
  'not-applicable': 'Base drift does not apply to this changeset.',
  unknown: 'Drift could not be checked.',
};

/** An overlap's `consequence` / `resolve`, each only when it is a non-empty string. */
function explained(v: Record<string, unknown>): Explained {
  const consequence = str(v.consequence);
  const resolve = str(v.resolve);
  return { ...(consequence ? { consequence } : {}), ...(resolve ? { resolve } : {}) };
}

function toOverlaps(v: unknown): DriftOverlaps | undefined {
  if (!isObject(v)) return undefined;
  const elements: ElementOverlap[] = [];
  for (const e of Array.isArray(v.elements) ? v.elements : []) {
    if (!isObject(e)) continue;
    const id = str(e.id);
    const reason = str(e.reason);
    if (id && reason) elements.push({ id, reason, ...explained(e) });
  }
  const rels: RelationshipOverlap[] = [];
  for (const r of Array.isArray(v.relationships) ? v.relationships : []) {
    if (!isObject(r)) continue;
    const base = relationship(r);
    const reason = str(r.reason);
    if (!base || !reason) continue;
    const endpoints = strings(r.endpoints);
    rels.push({ ...base, reason, ...(endpoints.length ? { endpoints } : {}), ...explained(r) });
  }
  return { elements, relationships: rels };
}

function listCounts(v: Record<string, unknown>): ListCounts {
  return {
    elementsAdded: count(v.elementsAdded),
    elementsRemoved: count(v.elementsRemoved),
    elementsChanged: count(v.elementsChanged),
    relationshipsAdded: count(v.relationshipsAdded),
    relationshipsRemoved: count(v.relationshipsRemoved),
  };
}

/** The page the base-change lists are, when well formed (a newer dr CLI); else undefined. */
function toPage(v: unknown): DriftPage | undefined {
  if (!isObject(v) || !isObject(v.totals) || !isObject(v.returned)) return undefined;
  if (typeof v.offset !== 'number' || typeof v.limit !== 'number') return undefined;
  const nextOffset = typeof v.nextOffset === 'number' && v.nextOffset >= 0 ? Math.floor(v.nextOffset) : undefined;
  const more = str(v.more);
  return {
    offset: count(v.offset),
    limit: count(v.limit),
    totals: listCounts(v.totals),
    returned: listCounts(v.returned),
    ...(nextOffset !== undefined ? { nextOffset } : {}),
    ...(more ? { more } : {}),
  };
}

/** What couldn't be checked for overlaps, when the server says (a newer dr CLI). */
function toNotChecked(v: unknown): NotChecked | undefined {
  if (!isObject(v)) return undefined;
  const sentence = str(v.sentence);
  if (!sentence) return undefined;
  return { elements: strings(v.elements), relationships: count(v.relationships), sentence };
}

/** When and how often the changeset was re-baselined, when well formed; else undefined. */
function toRebaselined(v: unknown): DriftRebaselined | undefined {
  if (!isObject(v)) return undefined;
  const at = str(v.at);
  const from = str(v.from);
  const to = str(v.to);
  const times = count(v.times);
  if (!at || !from || times < 1) return undefined;
  return { at, from, times, ...(to ? { to } : {}) };
}

function toBaseChanges(v: unknown): DriftBaseChanges | undefined {
  if (!isObject(v) || !isObject(v.counts)) return undefined;
  const page = toPage(v.page);
  return {
    counts: listCounts(v.counts),
    elementsAdded: strings(v.elementsAdded),
    elementsRemoved: strings(v.elementsRemoved),
    elementsChanged: strings(v.elementsChanged),
    relationshipsAdded: relationships(v.relationshipsAdded),
    relationshipsRemoved: relationships(v.relationshipsRemoved),
    layers: strings(v.layers),
    truncated: v.truncated === true,
    ...(page ? { page } : {}),
  };
}

/**
 * The detail's drift: the summary, plus (when the server sent them) its
 * warnings, whether a base index was recorded, the overlaps, what couldn't be
 * checked for them and the base changes. Undefined when the summary itself is missing or malformed.
 */
export function toDrift(v: unknown): ChangesetDrift | undefined {
  const summary = toDriftSummary(v);
  if (!summary || !isObject(v)) return undefined;
  const warnings = strings(v.warnings);
  const baseIndex = oneOf(v.baseIndex, BASE_INDEX);
  const overlapping = toOverlaps(v.overlapping);
  const notChecked = toNotChecked(v.notChecked);
  const baseChanges = toBaseChanges(v.baseChanges);
  const rebaselined = toRebaselined(v.rebaselined);
  return {
    ...summary,
    ...(warnings.length ? { warnings } : {}),
    ...(baseIndex ? { baseIndex } : {}),
    ...(rebaselined ? { rebaselined } : {}),
    ...(overlapping ? { overlapping } : {}),
    ...(notChecked ? { notChecked } : {}),
    ...(baseChanges ? { baseChanges } : {}),
  };
}

/**
 * The drift a commit's result carries (a newer dr CLI, when it landed over
 * drift): a message and, when there were overlaps, each with its consequence.
 * Undefined when absent or without a message.
 */
export function toCommitDrift(v: unknown): CommitDrift | undefined {
  if (!isObject(v)) return undefined;
  const message = str(v.message);
  if (!message) return undefined;
  const overlapping = toOverlaps(v.overlapping);
  return { message, ...(overlapping && overlapping.elements.length + overlapping.relationships.length > 0 ? { overlapping } : {}) };
}

/**
 * The next page of the base-change lists folded into what is already shown.
 * The lists append; the page becomes the one just read, with `returned` the
 * running total, so `nextOffset` (absent on the last page) says whether more
 * remains. `layers` and `counts` are exact in every page, so they are kept.
 */
export function mergeBaseChanges(shown: DriftBaseChanges, next: DriftBaseChanges): DriftBaseChanges {
  const add = (a: ListCounts, b: ListCounts): ListCounts => ({
    elementsAdded: a.elementsAdded + b.elementsAdded,
    elementsRemoved: a.elementsRemoved + b.elementsRemoved,
    elementsChanged: a.elementsChanged + b.elementsChanged,
    relationshipsAdded: a.relationshipsAdded + b.relationshipsAdded,
    relationshipsRemoved: a.relationshipsRemoved + b.relationshipsRemoved,
  });
  const key = (r: BaseRelationship) => `${r.source}\u0000${r.predicate}\u0000${r.target}`;
  const unique = (a: string[], b: string[]) => [...new Set([...a, ...b])];
  const rels = (a: BaseRelationship[], b: BaseRelationship[]) => {
    const seen = new Set<string>();
    return [...a, ...b].filter((r) => (seen.has(key(r)) ? false : (seen.add(key(r)), true)));
  };
  const page: DriftPage | undefined = next.page
    ? {
        ...next.page,
        offset: shown.page?.offset ?? next.page.offset,
        returned: shown.page ? add(shown.page.returned, next.page.returned) : next.page.returned,
      }
    : undefined;
  return {
    ...next,
    elementsAdded: unique(shown.elementsAdded, next.elementsAdded),
    elementsRemoved: unique(shown.elementsRemoved, next.elementsRemoved),
    elementsChanged: unique(shown.elementsChanged, next.elementsChanged),
    relationshipsAdded: rels(shown.relationshipsAdded, next.relationshipsAdded),
    layers: unique(shown.layers, next.layers),
    relationshipsRemoved: rels(shown.relationshipsRemoved, next.relationshipsRemoved),
    truncated: page ? page.nextOffset !== undefined : next.truncated,
    ...(page ? { page } : {}),
  };
}

// ─── Reading it ───────────────────────────────────────────────────────────────

/**
 * How the viewer treats a drift report:
 * - `blocks`: a commit would be refused (an older dr CLI: badge it, warn before
 *   Apply and in its dialog that the server will likely refuse it).
 * - `overlaps`: drifted, but a commit lands anyway (a newer dr CLI): badge it,
 *   and show each overlap's consequence before Apply and in its dialog.
 * - `quiet`: content-free drift, a note at most, never a warning.
 * - `unchecked`: drift couldn't be checked; say so plainly, block nothing.
 * - `settled`: not-applicable (a verification record, a settled changeset):
 *   never a problem; its message may be shown as information.
 * - undefined: nothing to show (no drift, or an older dr CLI that sends none).
 */
export type DriftTone = 'blocks' | 'overlaps' | 'quiet' | 'unchecked' | 'settled';

export function driftTone(drift: ChangesetDriftSummary | undefined): DriftTone | undefined {
  if (!drift) return undefined;
  if (drift.blocksCommit) return 'blocks';
  switch (drift.state) {
    case 'drifted':
      // A newer dr CLI: without `blocksCommit` the plan lands over its overlaps.
      return 'overlaps';
    case 'content-free':
      return 'quiet';
    case 'unknown':
      return 'unchecked';
    case 'not-applicable':
      return 'settled';
    default:
      // `none`: nothing to flag.
      return undefined;
  }
}

/** Whether Apply would be refused for drift, by the server's own word (only an older dr CLI says so). */
export function driftBlocksCommit(drift: ChangesetDriftSummary | undefined): boolean {
  return drift?.blocksCommit === true;
}

export const DRIFT_BADGE_LABEL = 'Base changed since this was staged';

/** The way forward for a drifted plan: the viewer can't force a commit (the route takes no force). */
export const DRIFT_WAY_FORWARD =
  'Your decisions are kept. Ask DrBot to restage it against the current model, then review only what moved. ' +
  'Landing it anyway, over the drift, isn’t something the viewer can do: the apply route takes no force.';

/** Before Apply, for a plan that lands over its overlaps (a newer dr CLI). */
export const DRIFT_OVERLAPS_APPLY =
  'Apply lands it over what the base changed: see what that does to each overlap under Base drift in the ' +
  'inspector. To revise it first instead, ask DrBot to restage it against the current model.';

/**
 * Before Apply, for a drifted plan the server lists no overlaps for (it has no
 * base index to tell, so what the base changed under it can't be listed).
 */
export const DRIFT_UNLISTED_APPLY =
  'Apply lands it all the same, but what the base changed under it couldn’t be listed. To be sure first, ask ' +
  'DrBot to restage it against the current model.';

/** Whether the drift lists any overlap (a drifted plan with no base index lists none). */
export function hasOverlaps(drift: Pick<ChangesetDrift, 'overlapping'> | undefined): boolean {
  const o = drift?.overlapping;
  return !!o && o.elements.length + o.relationships.length > 0;
}

/** Element changes the base made, as one line ("2 added · 1 removed · 3 changed"). */
export function baseChangeCountsLabel(changes: DriftBaseChanges): string {
  const c = changes.counts;
  const parts = [
    c.elementsAdded && `${c.elementsAdded} added`,
    c.elementsRemoved && `${c.elementsRemoved} removed`,
    c.elementsChanged && `${c.elementsChanged} changed`,
  ].filter(Boolean);
  const rels = [
    c.relationshipsAdded && `${c.relationshipsAdded} added`,
    c.relationshipsRemoved && `${c.relationshipsRemoved} removed`,
  ].filter(Boolean);
  const out: string[] = [];
  if (parts.length) out.push(`elements: ${parts.join(', ')}`);
  if (rels.length) out.push(`links: ${rels.join(', ')}`);
  return out.join(' · ') || 'no element or link changes recorded';
}

/** What an overlap's reason means, for the inspector. */
const OVERLAP_REASON: Record<string, string> = {
  'already-in-base': 'the base already has it',
  'already-removed': 'the base already removed it',
  'changed-in-base': 'the base changed it',
  'removed-in-base': 'the base removed it',
  'linked-in-base': 'the base linked it since, and deleting it would remove that link',
  // Only an older dr CLI reports an edited end; a newer one doesn't count it as an overlap.
  'endpoint-changed-in-base': 'the base changed an end',
  'endpoint-removed-in-base': 'the base removed an end',
};

/** An overlap's reason in words; a reason this viewer doesn't know shows as sent. */
export function overlapReasonLabel(reason: string): string {
  return Object.prototype.hasOwnProperty.call(OVERLAP_REASON, reason) ? OVERLAP_REASON[reason] : reason;
}

/** The layer slug of a dotted id (`layer.type.slug`). */
export function layerOfId(id: string): string {
  return id.split('.')[0] ?? id;
}

/**
 * Elements the base changed or removed, counted per layer from the cut lists
 * (exact unless `truncated`), in the order the server lists `layers`.
 */
export function baseChangesByLayer(changes: DriftBaseChanges): { layer: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const id of [...changes.elementsAdded, ...changes.elementsRemoved, ...changes.elementsChanged]) {
    const layer = layerOfId(id);
    counts.set(layer, (counts.get(layer) ?? 0) + 1);
  }
  const order = [...changes.layers, ...[...counts.keys()].filter((l) => !changes.layers.includes(l))];
  return order.map((layer) => ({ layer, count: counts.get(layer) ?? 0 }));
}
