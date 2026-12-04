/**
 * ChangesetReviewPanel — the Review tab of a changeset: decide each change
 * (Keep / Drop / Ask DrBot) and apply what you kept.
 *
 * - A summary card: how many still need a decision, the tally, pills, a
 *   progress bar, and Discard / Keep the other N / Apply. Apply lands the
 *   undecided changes as kept (#573) and waits only where a decision is
 *   required: a delete still in use, a change asked about, a drop conflict.
 * - A Show filter (Since your review · Needs decision · Decided · All) and a
 *   Group by (Review weight · Layer · Sequence) over the change rows. A row
 *   opens the change in the inspector column (`uiStore.changeSeq`).
 * - Who decided each change (codebase_extract's `origin`): a badge under the
 *   op chip (Tier 0 / Tier 1 / Agent, details on hover) and a Decided by
 *   filter, offered only when some change carries an origin.
 * - "Since your review" (when DrBot restaged after your last decision): the
 *   revised changes (earlier vs now), new ones, withdrawn ones and a fold of
 *   the decisions that carry over.
 * - A folded "Cancel out" section: adds removed again within the changeset.
 *
 * A committed changeset shows what landed instead (`AppliedResult`); a
 * discarded one, a note. Both keep the read-only change list.
 *
 * Apply and Discard are offered as the server's `actions` allow (`canDo`; an
 * older dr CLI without them: both while staged). A verification record
 * offers Discard and never Apply; were a commit of one refused anyway (409),
 * the refusal is explained inline. A current dr CLI deletes a discarded
 * changeset, so a discard here hands back to the canvas (`onGone`).
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Button,
  Chip,
  ConfirmDialog,
  ProgressBar,
  SegmentedControl,
  Toast,
  type ToastVariant,
} from '@tinkermonkey/heimdall-ui';
import { useQueryClient } from '@tanstack/react-query';
import { useUiStore } from './uiStore';
import { LAYER_ORDER } from './domain';
import { ApplyConfirm, AppliedResult } from './ApplyReview';
import {
  ChangeSummary,
  LayerSwatch,
  LinkChain,
  LinkEndChip,
  OpChip,
  OriginBadge,
  OutcomeChip,
  RecordedChip,
  VerdictChip,
  chipTone,
  linkEndsLabel,
  plural,
} from './reviewParts';
import {
  usePostapiprojectsprojectcheckoutscheckoutchangesetschangesetIdcommit,
  usePostapiprojectsprojectcheckoutscheckoutchangesetschangesetIddiscard,
} from '../../../core/services/generatedApiClient';
import {
  changesetActionErrorMessage,
  commitBlockers,
  isDriftError,
  isVerificationRecordRefusal,
  type ChangesetActionResult,
  toActionResult,
  useChangesets,
  useRefreshChangeset,
  type ChangesetDetail,
} from '../data/useChangesets';
import { mutateWithBody, type ChangesetReviewState } from '../data/useChangesetReview';
import { SCOPED_QUERY, scopedKey, useCheckoutRef } from '../data/checkoutScope';
import { useLocalReviewStore } from '../stores/localReviewStore';
import {
  conflictPartners,
  countKinds,
  describeChange,
  groupReviewItems,
  kindCountsLabel,
  leftOutAtCommit,
  outcomeOf,
  reviewCounts,
  reviewHeadline,
  type ChangeOutcome,
  type GroupBy,
  type ReviewGroup,
  type ReviewItem,
  type ReviewModel,
  type ShowFilter,
} from '../data/changesetReview';
import { originFilterOptions, originOf, passesOriginFilter, type OriginFilter } from '../data/tier1';
import { canDo } from '../data/changesetPurpose';
import { DriftApplyNote } from './DriftNotice';
import { StillWritingNote } from './StillWriting';
import { CommitProgressBar } from './CommitProgressBar';
import { markOwnCommit, useCommitProgress } from '../data/commitProgress';
import { useChangesetAnnotations } from '../data/useAnnotations';

/**
 * The bulk keep's label: "Keep all N" before anything is decided, "Keep the
 * other N" after. Blocked deletes are never in it (keeping one deletes its
 * links too), so before anything is decided it says they're left out.
 */
export function keepRestLabel(rest: number, decided: number, blocked: number): string {
  if (rest === 0) return 'Nothing left';
  if (decided > 0) return `Keep the other ${rest}`;
  if (blocked > 0) return `Keep ${rest}, not the ${plural(blocked, 'blocked delete')}`;
  return `Keep all ${rest}`;
}

// ─── Rows ─────────────────────────────────────────────────────────────────────

function ReviewRow({ item, model, outcome }: { item: ReviewItem; model: ReviewModel; outcome: ChangeOutcome | null }) {
  const changeSeq = useUiStore((s) => s.changeSeq);
  const selectChange = useUiStore((s) => s.selectChange);
  const state = model.stateOf(item.seq);
  const selected = changeSeq === item.seq;
  const dropped = !outcome && (state === 'drop' || state === 'cascaded');
  const conflictsWith = conflictPartners(model.conflicts).get(item.seq);
  return (
    <button
      type="button"
      className={`drv-row${dropped ? ' drv-row--dropped' : ''}`}
      aria-pressed={selected}
      onClick={() => selectChange(selected ? null : item.seq)}
      data-testid="review-row"
      data-seq={item.seq}
      data-state={outcome ?? state}
    >
      <span className="drv-row__seq">{item.seq}</span>
      <span className="drv-row__op">
        <OpChip item={item} />
        <OriginBadge origin={originOf(item.record)} />
      </span>
      <span className="drv-row__element">
        {item.ends && item.link ? (
          <LinkChain ends={item.ends} predicate={item.link.predicate} />
        ) : (
          <>
            <LayerSwatch layerId={item.layerId} />
            <span className="drv-row__name">
              <span style={{ fontWeight: 500 }}>{item.name}</span>
              <span className="drv-row__type">{item.typeLabel}</span>
            </span>
          </>
        )}
      </span>
      <span className="drv-row__change">
        {item.ends ? (
          <span className="drv-row__summary drv-row__type">{linkEndsLabel(item.ends)}</span>
        ) : (
          <ChangeSummary item={item} />
        )}
        {(item.chips.length > 0 || conflictsWith) && (
          <span className="drv-pills">
            {item.chips.map((c) => (
              <Chip key={c} variant={chipTone(c)}>
                {c}
              </Chip>
            ))}
            {conflictsWith && (
              <Chip variant="rose" data-testid="review-conflict-chip">
                conflicts with {conflictsWith.join(', ')}
              </Chip>
            )}
          </span>
        )}
      </span>
      <span className="drv-row__verdict">
        {outcome ? <OutcomeChip outcome={outcome} /> : <VerdictChip state={state} />}
      </span>
    </button>
  );
}

/** What the two chip shapes mean: the change (filled) and your decision, or once settled its outcome (outlined). */
function ReviewLegend({ outcome }: { outcome: ChangeOutcome | null }) {
  return (
    <div className="drv-legend" data-testid="review-legend">
      <span className="drv-legend__item">
        <span className="drv-toolbar__label">CHANGE</span>
        <OpChip item={{ kind: 'add' }} />
        <OpChip item={{ kind: 'link-add' }} />
        <OpChip item={{ kind: 'update' }} />
        <OpChip item={{ kind: 'delete' }} />
        what the changeset does
      </span>
      {outcome ? (
        <span className="drv-legend__item">
          <span className="drv-toolbar__label">OUTCOME</span>
          <OutcomeChip outcome={outcome} />
          {outcome === 'landed' ? 'in the model' : outcome === 'as-built' ? 'what was built' : 'never reached the model'}
        </span>
      ) : (
        <span className="drv-legend__item">
          <span className="drv-toolbar__label">YOUR DECISION</span>
          <VerdictChip state="keep" />
          <VerdictChip state="drop" />
          <VerdictChip state="ask" />
          <VerdictChip state="undecided" />
          what lands on Apply
        </span>
      )}
      <span className="drv-legend__item">
        <span className="drv-toolbar__label">LINK ENDS</span>
        <LinkEndChip end={{ id: '', name: 'added here', layerId: '', type: '', typeName: '', isNew: true }} />
        <LinkEndChip end={{ id: '', name: 'in the model', layerId: '', type: '', typeName: '', isNew: false }} />
      </span>
      <span className="drv-legend__item">
        <span className="drv-field">amber</span> marks the field an update changes
      </span>
    </div>
  );
}

function GroupSection({
  group,
  model,
  onBulk,
  outcome,
}: {
  group: ReviewGroup;
  model: ReviewModel;
  onBulk: (seqs: number[]) => void;
  /** Set once the changeset is settled: rows show it, and nothing is left to decide. */
  outcome: ChangeOutcome | null;
}) {
  const readOnly = outcome !== null;
  const headingId = `review-group-${group.key}`;
  return (
    <section className="drv-group" aria-labelledby={headingId} data-testid="review-group" data-group={group.key}>
      <div className="drv-group__head">
        {group.layerId && <LayerSwatch layerId={group.layerId} height={14} />}
        <h3 className="drv-group__title" id={headingId}>
          {group.title}
        </h3>
        <span className="drv-mono drv-muted" style={{ fontSize: 12 }}>
          {group.items.length}
        </span>
        {group.hint && !readOnly && <span className="drv-group__hint">{group.hint}</span>}
        {!readOnly && group.bulkSeqs && (
          <span className="drv-group__bulk">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onBulk(group.bulkSeqs!)}
              data-testid="review-bulk-keep"
            >
              Keep {group.bulkSeqs.length} routine
            </Button>
          </span>
        )}
      </div>
      <div className="drv-row drv-row--head" aria-hidden="true">
        <span>#</span>
        <span>Change</span>
        <span>{group.items.every((i) => i.ends) ? 'Link: source → target' : 'Element'}</span>
        <span>What it says</span>
        <span style={{ justifySelf: 'end' }}>{outcome ? 'Outcome' : 'Your decision'}</span>
      </div>
      <div role="list" aria-label={group.title}>
        {group.items.map((item) => (
          <div role="listitem" key={item.seq}>
            <ReviewRow item={item} model={model} outcome={outcome} />
          </div>
        ))}
      </div>
    </section>
  );
}

function CancelOut({ model }: { model: ReviewModel }) {
  if (model.pairs.length === 0) return null;
  return (
    <details className="drv-group drv-fold" data-testid="review-cancel-out">
      <summary>
        <strong>Cancel out</strong> · {plural(model.pairs.length, 'pair')} · added, then removed later in the same
        changeset. Nothing to decide and nothing lands.
      </summary>
      <div className="drv-fold__body">
        {model.pairs.map((p) => (
          <PairRow key={p.addSeq} from={p.addSeq} to={p.deleteSeq} label={p.label} />
        ))}
      </div>
    </details>
  );
}

function PairRow({ from, to, label }: { from: number; to: number; label: string }) {
  return (
    <>
      <span className="drv-mono drv-muted">
        {from} → {to}
      </span>
      <span>{label}</span>
    </>
  );
}

// ─── Since your review ────────────────────────────────────────────────────────

function RevisionSection({ model, origin }: { model: ReviewModel; origin: OriginFilter }) {
  const selectChange = useUiStore((s) => s.selectChange);
  const diff = model.diff;
  if (!diff) return null;
  const revised = diff.revised.filter((r) => passesOriginFilter(r.item.record, origin));
  const added = diff.added.filter((i) => passesOriginFilter(i.record, origin));
  const withdrawn = diff.withdrawn.filter((w) => passesOriginFilter(w.tombstone.change, origin));
  const carried = diff.carried.filter((i) => passesOriginFilter(i.record, origin));
  const nothing = revised.length + added.length + withdrawn.length + carried.length === 0;
  const textOf = (item: ReviewItem) => describeChange(item.record, model.nameOf);
  return (
    <section className="drv-group" aria-label="Changed since your review" data-testid="review-since">
      <div className="drv-group__head">
        <h3 className="drv-group__title">Changed since your review</h3>
        <span className="drv-group__hint">
          {revised.length} revised · {withdrawn.length} withdrawn · {added.length} new · {carried.length} carried
          over
        </span>
      </div>
      {nothing && (
        <p className="drv-muted" style={{ margin: 0, padding: '10px 14px', fontSize: 13 }} data-testid="review-since-empty">
          Nothing changed since your review among the changes this filter shows.
        </p>
      )}
      {revised.map((r) => (
        <article className="drv-rev" key={`rev-${r.item.seq}`} data-testid="review-revised">
          <div className="drv-pills">
            <Chip variant="violet">revised</Chip>
            <OpChip item={r.item} />
            <OriginBadge origin={originOf(r.item.record)} />
            <button type="button" className="drv-linkbtn" onClick={() => selectChange(r.item.seq)}>
              {textOf(r.item)}
            </button>
            <span style={{ marginLeft: 'auto' }}>
              <VerdictChip state={model.stateOf(r.item.seq)} />
            </span>
          </div>
          <div className="drv-rev__compare">
            <span className="drv-eyebrow">before</span>
            <span className="drv-old">{r.previous ? describeChange(r.previous, model.nameOf) : '—'}</span>
            <span className="drv-eyebrow">now</span>
            <span>{r.item.kind === 'update' ? r.item.summary : textOf(r.item)}</span>
          </div>
          {r.earlier && (
            <span className="drv-muted" style={{ fontSize: 12 }}>
              You {r.earlier.verdict === 'ask' ? 'asked DrBot' : r.earlier.verdict === 'keep' ? 'kept' : 'dropped'} the
              earlier version{r.earlier.note ? `: "${r.earlier.note}"` : ''}.
            </span>
          )}
        </article>
      ))}
      {added.map((item) => (
        <article className="drv-rev" key={`new-${item.seq}`} data-testid="review-new">
          <div className="drv-pills">
            <Chip variant="cyan">new</Chip>
            <OpChip item={item} />
            <OriginBadge origin={originOf(item.record)} />
            <button type="button" className="drv-linkbtn" onClick={() => selectChange(item.seq)}>
              {textOf(item)}
            </button>
            <span style={{ marginLeft: 'auto' }}>
              <VerdictChip state={model.stateOf(item.seq)} />
            </span>
          </div>
        </article>
      ))}
      {withdrawn.map((w) => (
        <article className="drv-rev" key={`wd-${w.tombstone.sequence}`} data-testid="review-withdrawn">
          <div className="drv-pills">
            <Chip variant="neutral">withdrawn</Chip>
            <span className="drv-old">{w.label}</span>
          </div>
          <span className="drv-muted" style={{ fontSize: 12 }}>
            {w.decision?.verdict === 'drop'
              ? 'You dropped it. Nothing to decide.'
              : 'DrBot took it out. Nothing to decide.'}
          </span>
        </article>
      ))}
      {carried.length > 0 && (
        <details className="drv-fold">
          <summary>
            {carried.length} unchanged since your review · decisions carried over
          </summary>
          <div className="drv-fold__body">
            {carried.map((item) => (
              <CarriedRow key={item.seq} item={item} model={model} />
            ))}
          </div>
        </details>
      )}
    </section>
  );
}

function CarriedRow({ item, model }: { item: ReviewItem; model: ReviewModel }) {
  return (
    <>
      <span className="drv-mono drv-muted">{item.seq}</span>
      <span>
        {describeChange(item.record, model.nameOf)} · <VerdictChip state={model.stateOf(item.seq)} />
      </span>
    </>
  );
}

// ─── Summary card + actions ───────────────────────────────────────────────────

interface ToastState {
  open: boolean;
  variant: ToastVariant;
  title: string;
}

type Confirming = 'apply' | 'discard' | null;

function SummaryCard({
  detail,
  review,
  model,
  onResult,
}: {
  detail: ChangesetDetail;
  review: ChangesetReviewState;
  model: ReviewModel;
  onResult: (result: ChangesetActionResult, toast: string) => void;
}) {
  const queryClient = useQueryClient();
  const ref = useCheckoutRef();
  const refresh = useRefreshChangeset(detail.id);
  const commit = usePostapiprojectsprojectcheckoutscheckoutchangesetschangesetIdcommit(
    ref?.project ?? '',
    ref?.checkout ?? '',
    detail.id,
  );
  const discard = usePostapiprojectsprojectcheckoutscheckoutchangesetschangesetIddiscard(
    ref?.project ?? '',
    ref?.checkout ?? '',
    detail.id,
  );
  const [confirming, setConfirming] = useState<Confirming>(null);
  const [error, setError] = useState<string | null>(null);
  // Set once Apply or Discard succeeds. The refetch that turns this card into
  // the result lands a beat later (the dr CLI writes and broadcasts as it
  // goes, so a refetch mid-commit can even show the drops already gone);
  // until it does, keep both actions shut so the stale card can't be
  // applied twice. The card unmounts when the status changes.
  const [settled, setSettled] = useState<'apply' | 'discard' | null>(null);
  const { tally } = model;
  const busy = commit.isPending || discard.isPending || settled !== null;
  const applying = commit.isPending || settled === 'apply';
  const local = review.mode === 'local';
  // How far the commit has got (#628): the server's changeset.commit.progress
  // while the request runs; null on a dr CLI that sends none (the bar is then
  // indeterminate). Kept after a refusal, to show where it stopped.
  const commitProgress = useCommitProgress(detail.id, commit.isPending);
  // This card shows its own commit: the status bar leaves it out.
  useEffect(() => (commit.isPending ? markOwnCommit(detail.id) : undefined), [commit.isPending, detail.id]);
  // A refused commit's "Stopped at…" bar describes the decisions it was sent
  // with: once one changes, it goes (the refusal text stays until the next try).
  const decisionKey = model.items.map((i) => `${i.seq}:${model.stateOf(i.seq)}`).join(',');
  const lastDecisionKey = useRef(decisionKey);
  const resetCommit = commit.reset;
  useEffect(() => {
    if (lastDecisionKey.current === decisionKey) return;
    lastDecisionKey.current = decisionKey;
    resetCommit();
  }, [decisionKey, resetCommit]);
  // The moves the server allows (a verification record: Discard only).
  const canApply = canDo(detail, 'commit');
  const canDiscard = canDo(detail, 'discard');
  // Annotations staged in this changeset land with it (#649).
  const stagedAnnotations = useChangesetAnnotations(detail.id).data?.length ?? 0;

  // "Keep the other N": undecided changes, except blocked deletes (keeping
  // one deletes its links too, which wants its own look).
  const rest = model.items.filter((i) => model.stateOf(i.seq) === 'undecided' && i.blockers.length === 0);
  const blockedOpen = model.blockedUndecided;
  const undecidedLanding = model.apply.undecided.length;
  // The same counts the dr CLI's list reports (and the inbox shows).
  const counts = reviewCounts(model);
  const pct = counts.total ? Math.round((counts.decided / counts.total) * 100) : 100;
  const kindCounts = countKinds(model.items);
  const lands = model.apply.landing.length;
  // The commit bar's count before the server reports: the server's own measure
  // (what it writes, folded add-then-delete pairs included), so "Applying 30
  // changes…" doesn't become "3 of 32" on the first frame. Apply's label keeps
  // `lands`: the pairs cancel out, so nothing of theirs is in the model after.
  const commitExpected = lands + 2 * model.pairs.length;
  // Apply waits only on what must be decided; other undecided changes land as kept.
  const why = model.canApply
    ? undefined
    : blockedOpen.length > 0
      ? `${plural(blockedOpen.length, 'delete')} still in use need${blockedOpen.length === 1 ? 's' : ''} a decision`
      : tally.asked > 0
        ? `Waiting on DrBot for ${tally.asked}`
        : model.conflicts.length > 0
          ? `Dropping change ${model.conflicts.map((c) => c.linkSeq).join(', ')} keeps a link to an element change ${[...new Set(model.conflicts.map((c) => c.deleteSeq))].join(', ')} deletes: keep the link delete, or drop the element delete too`
          : 'Nothing would land: discard the changeset instead';

  const runApply = () => {
    setConfirming(null);
    setError(null);
    mutateWithBody(commit.mutate)(local ? undefined : model.apply.body, {
      onSuccess: (data) => {
        const result = toActionResult(data);
        setSettled('apply');
        onResult(result, `Applied ${plural(result.committed ?? lands, 'change')} to the model`);
      },
      onError: (err) => {
        if (isVerificationRecordRefusal(err)) {
          setError(
            `Nothing was written. This is a record, which is never applied: ${changesetActionErrorMessage(err)}`,
          );
          return;
        }
        if (isDriftError(err)) {
          setError(
            "Nothing was written. The model changed after this was staged. Your decisions are kept: ask DrBot to restage, then review only what moved.",
          );
          return;
        }
        const blockers = commitBlockers(err);
        if (blockers) {
          // The server sees links our copy didn't: refetch so they show.
          queryClient.invalidateQueries({ queryKey: scopedKey(SCOPED_QUERY.changeset, ref, detail.id) });
          const lines = Object.entries(blockers).map(([seq, list]) => {
            const item = model.bySeq.get(Number(seq));
            const links = list
              .map((b) => (b as { relationshipId?: string }).relationshipId)
              .filter(Boolean)
              .map((id) => id!.split('::').map((part, i) => (i === 1 ? part : (model.nameOf(part) ?? part))).join(' '));
            return `change ${seq} (${item?.name ?? 'delete'}): ${links.join('; ') || 'links still use it'}`;
          });
          setError(
            `Nothing was written. These deletes would leave links pointing at nothing:\n${lines.join('\n')}\nKeep the link deletes, choose Delete the links too, or keep the element.`,
          );
          return;
        }
        setError(changesetActionErrorMessage(err));
      },
    });
  };

  const runDiscard = () => {
    setConfirming(null);
    setError(null);
    mutateWithBody(discard.mutate)(undefined, {
      onSuccess: (data) => {
        setSettled('discard');
        onResult(toActionResult(data), `Discarded ${detail.name}`);
      },
      onError: (err) => setError(changesetActionErrorMessage(err)),
    });
  };

  const cardTone = tally.undecided > 0 ? 'drv-card--attention' : tally.asked > 0 ? 'drv-card--violet' : 'drv-card--ok';

  return (
    <section className={`drv-card ${cardTone} drv-summary`} aria-label="Review progress" data-testid="review-summary">
      <div className="drv-summary__top">
        <Chip variant="cyan">staged</Chip>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span className="drv-summary__headline" data-testid="review-headline">
            {reviewHeadline(tally)}
          </span>
          <span className="drv-mono drv-muted" style={{ fontSize: 12 }} data-testid="review-tally">
            {tally.kept} kept · {tally.dropped + tally.cascaded} dropped · {tally.asked} asked DrBot
          </span>
        </div>
        <span className="drv-mono drv-muted" style={{ fontSize: 12 }}>
          {kindCountsLabel(kindCounts)}
          {model.pairs.length > 0 && ` · ${plural(model.pairs.length, 'pair')} cancel out`}
        </span>
        <div className="drv-summary__actions">
          {canDiscard && (
            <Button
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => setConfirming('discard')}
              data-testid="changeset-discard-button"
            >
              {discard.isPending || settled === 'discard' ? 'Discarding…' : 'Discard changeset'}
            </Button>
          )}
          {canApply && (
            <>
              <Button
                variant="secondary"
                size="sm"
                disabled={busy || rest.length === 0}
                onClick={() => review.decide(rest.map((i) => ({ sequence: i.seq, verdict: 'keep' })))}
                data-testid="review-keep-rest"
              >
                {keepRestLabel(rest.length, counts.decided, blockedOpen.length)}
              </Button>
              <Button
                variant="accent"
                size="sm"
                disabled={busy || !model.canApply}
                title={why}
                onClick={() => {
                  setConfirming('apply');
                  // The evidence ages out in 30 s: never confirm against an older note.
                  if (detail.stillWriting) void refresh();
                }}
                data-testid="changeset-apply-button"
              >
                {applying
                  ? 'Applying…'
                  : model.canApply
                    ? undecidedLanding > 0
                      ? `Apply ${lands}${model.apply.dropped.length ? `, drop ${model.apply.dropped.length}` : ''} · ${undecidedLanding} undecided as kept`
                      : `Apply ${lands} kept${model.apply.dropped.length ? `, drop ${model.apply.dropped.length}` : ''}`
                    : 'Apply'}
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="drv-pills" role="group" aria-label="What needs a decision">
        {tally.undecided > 0 && <Chip variant="amber">{tally.undecided} need a decision</Chip>}
        {tally.asked > 0 && <Chip variant="violet">{tally.asked} waiting on DrBot</Chip>}
        {blockedOpen.length > 0 && (
          <Chip variant="amber">{plural(blockedOpen.length, 'delete')} still in use</Chip>
        )}
        {local && (
          <Chip variant="neutral" data-testid="review-local-pill">
            verdicts kept in this browser
          </Chip>
        )}
        {canApply && model.canApply && undecidedLanding > 0 && (
          <span className="drv-muted" style={{ fontSize: 12 }} data-testid="review-apply-undecided">
            Apply lands the {plural(undecidedLanding, 'undecided change')} as kept. Drop or ask about any you want held
            back first.
          </span>
        )}
        {why && canApply && (
          <span className="drv-muted" style={{ fontSize: 12 }} data-testid="review-apply-why">
            Apply: {why.charAt(0).toLowerCase() + why.slice(1)}.
          </span>
        )}
      </div>
      {applying ? (
        <CommitProgressBar progress={commitProgress} expected={commitExpected} />
      ) : (
        <>
          <ProgressBar
            percent={pct}
            color={tally.undecided > 0 ? 'amber' : 'emerald'}
            height={4}
            role="progressbar"
            aria-label={`${counts.decided} of ${counts.total} decided`}
            aria-valuemin={0}
            aria-valuemax={counts.total}
            aria-valuenow={counts.decided}
          />
          {/* A refused commit that had reported progress: where it stopped, above the refusal. */}
          {commit.isError && commitProgress && (
            <CommitProgressBar progress={commitProgress} expected={commitExpected} stopped />
          )}
        </>
      )}
      {canApply && <StillWritingNote stillWriting={detail.stillWriting} readAt={detail.readAt} onRecheck={() => void refresh()} />}
      {canApply && <DriftApplyNote drift={detail.drift} />}
      {local && (
        <p className="drv-note" style={{ margin: 0 }} data-testid="review-local-note">
          This dr CLI doesn&apos;t keep review verdicts or leave changes out, so they&apos;re kept in this browser
          and Drop isn&apos;t offered: Apply lands every change. Update the dr CLI to drop changes, or ask DrBot to
          unstage them.
        </p>
      )}
      {review.error && (
        <div role="alert" className="drv-alert" data-testid="review-decision-error">
          Couldn&apos;t record the verdict: {review.error}
        </div>
      )}
      {error && (
        <div role="alert" className="drv-alert" data-testid="changeset-action-error">
          {error}
        </div>
      )}

      <ApplyConfirm
        isOpen={confirming === 'apply'}
        onClose={() => setConfirming(null)}
        onConfirm={runApply}
        name={detail.name}
        plan={model.apply}
        pairs={model.pairs}
        local={local}
        drift={canApply ? detail.drift : undefined}
        annotations={stagedAnnotations}
        stillWriting={detail.stillWriting}
        readAt={detail.readAt}
      />
      <ConfirmDialog
        isOpen={confirming === 'discard'}
        onClose={() => setConfirming(null)}
        onConfirm={runDiscard}
        title="Discard changeset"
        message={`Throw away the ${plural(detail.changesCount, 'change')} in "${detail.name}"? The model is not changed, and this can't be undone.`}
        confirmLabel="Discard"
        variant="danger"
      />
    </section>
  );
}

// ─── A recorded changeset ─────────────────────────────────────────────────────

/**
 * A `recorded` changeset (#667): a verification record whose plan landed. It
 * is never applied, and Discard is the only move the server allows; it removes
 * the record, and the plan stays applied.
 */
function RecordedCard({
  detail,
  onResult,
}: {
  detail: ChangesetDetail;
  onResult: (result: ChangesetActionResult, toast: string) => void;
}) {
  const ref = useCheckoutRef();
  const { derived: registry } = useChangesets();
  const selectChangeset = useUiStore((s) => s.selectChangeset);
  const discard = usePostapiprojectsprojectcheckoutscheckoutchangesetschangesetIddiscard(
    ref?.project ?? '',
    ref?.checkout ?? '',
    detail.id,
  );
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const plan = detail.verifies ? registry.list.find((c) => c.id === detail.verifies) : undefined;
  const busy = discard.isPending;

  const runDiscard = () => {
    setConfirming(false);
    setError(null);
    mutateWithBody(discard.mutate)(undefined, {
      onSuccess: (data) => onResult(toActionResult(data), `Discarded ${detail.name}`),
      onError: (err) => setError(changesetActionErrorMessage(err)),
    });
  };

  return (
    <section className="drv-card drv-card--ok drv-summary" aria-label="Recorded" data-testid="review-recorded">
      <div className="drv-summary__top">
        <RecordedChip />
        <span className="drv-summary__headline">Recorded</span>
        {canDo(detail, 'discard') && (
          <div className="drv-summary__actions">
            <Button variant="secondary" size="sm" disabled={busy} onClick={() => setConfirming(true)} data-testid="changeset-discard-button">
              {busy ? 'Discarding…' : 'Discard record'}
            </Button>
          </div>
        )}
      </div>
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: 'rgb(var(--canvas-fg-2))' }}>
        Its plan,{' '}
        {plan ? (
          <button type="button" className="drv-linkbtn" onClick={() => selectChangeset(plan.id)} data-testid="recorded-plan-link">
            {plan.name}
          </button>
        ) : (
          <span className="drv-mono">{detail.verifies ?? 'a plan that is no longer listed'}</span>
        )}
        , landed. This record stays in git as what was built. It is never applied. Discard removes only the record;
        the plan stays applied.
      </p>
      {error && (
        <div role="alert" className="drv-alert" data-testid="changeset-action-error">
          {error}
        </div>
      )}
      <ConfirmDialog
        isOpen={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={runDiscard}
        title="Discard record"
        message={`Remove "${detail.name}"? Its plan stays applied, and the record of what was built is gone. This can't be undone.`}
        confirmLabel="Discard"
        variant="danger"
      />
    </section>
  );
}

// ─── Panel ────────────────────────────────────────────────────────────────────

function defaultFilter(model: ReviewModel, staged: boolean): ShowFilter {
  if (!staged) return 'all';
  if (model.diff && model.diff.changedCount > 0) return 'since';
  return model.tally.undecided + model.tally.asked > 0 ? 'needs' : 'all';
}

export function ChangesetReviewPanel({
  detail,
  review,
  onGone,
}: {
  detail: ChangesetDetail;
  review: ChangesetReviewState;
  /** Called after a discard on a dr CLI that deletes the changeset (it sends `actions`). */
  onGone?: (toast: string) => void;
}) {
  const model = review.model;
  const [result, setResult] = useState<ChangesetActionResult | null>(null);
  // The commit response says it landed: show that now, not once the refetch of
  // this changeset catches up (#665), so the card never sits on "Applying…".
  const appliedNow = result?.status === 'committed';
  const committed = detail.status === 'committed' || appliedNow;
  const staged = detail.status === 'staged' && !appliedNow;
  const outcome = outcomeOf(appliedNow ? 'committed' : detail.status);
  const [filter, setFilter] = useState<ShowFilter>(() => (model ? defaultFilter(model, staged) : 'all'));
  const [groupBy, setGroupBy] = useState<GroupBy>('weight');
  const [originFilter, setOriginFilter] = useState<OriginFilter>('all');
  const [toast, setToast] = useState<ToastState>({ open: false, variant: 'success', title: '' });
  const clearLocal = useLocalReviewStore((s) => s.clear);
  const landedAnnotations = useChangesetAnnotations(committed ? detail.id : null).data?.length ?? 0;

  // Who decided the changes (codebase_extract): empty when none says, and then no filter is offered.
  const originOptions = useMemo(() => (model ? originFilterOptions(model.items.map((i) => i.record)) : []), [model]);
  // A decider no change has any more (DrBot restaged) falls back to All.
  const origin: OriginFilter = originOptions.some((o) => o.value === originFilter) ? originFilter : 'all';

  const groups = useMemo(
    () => (model ? groupReviewItems(model, groupBy, filter === 'since' ? 'all' : filter, LAYER_ORDER, origin) : []),
    [model, groupBy, filter, origin],
  );

  if (!model) return null;

  const diff = model.diff;
  const showSince = staged && diff !== null && diff.changedCount > 0;
  const effectiveFilter: ShowFilter = filter === 'since' && !showSince ? 'needs' : filter;
  // Changes in a drop conflict are decided, but Apply waits on them too.
  const needs = model.tally.undecided + model.tally.asked + conflictPartners(model.conflicts).size;
  const filterOptions = [
    ...(showSince ? [{ value: 'since', label: `Since your review · ${diff!.changedCount}` }] : []),
    { value: 'needs', label: `Needs decision · ${needs}` },
    { value: 'decided', label: `Decided · ${model.tally.decided}` },
    { value: 'all', label: `All · ${model.tally.total}` },
  ];
  const shownGroups =
    effectiveFilter === filter ? groups : groupReviewItems(model, groupBy, effectiveFilter, LAYER_ORDER, origin);

  const onResult = (r: ChangesetActionResult, title: string) => {
    setResult(r);
    // The changeset is settled: verdicts kept in this browser have done their job.
    clearLocal(detail.id);
    // A dr CLI that sends actions deletes a discarded changeset: nothing is left to show here.
    if (r.status === 'discarded' && detail.actions && onGone) {
      onGone(title);
      return;
    }
    setToast({ open: true, variant: 'success', title });
  };

  const leftOut = result?.dropped
    ? result.dropped.map((seq) => {
        const t = detail.unstaged.find((u) => u.sequence === seq && !u.rewritten);
        return { seq, label: t?.change ? describeChange(t.change, model.nameOf) : `change ${seq}` };
      })
    : leftOutAtCommit(detail.unstaged, detail.review, model.nameOf);

  return (
    <div className="drv-review" data-testid="review-panel">
      {staged && <SummaryCard detail={detail} review={review} model={model} onResult={onResult} />}
      {committed && (
        <AppliedResult
          landed={model.items}
          leftOut={leftOut}
          linksDeleted={result?.linksDeleted}
          // Verdicts kept in this browser are cleared on Apply, so only the server's record can say.
          undecidedLanded={review.mode === 'server' ? model.apply.undecided.length : undefined}
          annotationsLanded={landedAnnotations}
          drift={result?.drift}
        />
      )}
      {detail.status === 'recorded' && <RecordedCard detail={detail} onResult={onResult} />}
      {detail.status === 'discarded' && (
        <div className="drv-card drv-summary" data-testid="review-discarded">
          <span className="drv-summary__headline">Discarded</span>
          <span className="drv-muted" style={{ fontSize: 13 }}>
            Nothing from this changeset reached the model.
          </span>
        </div>
      )}

      {model.items.length > 0 && (
        <div className="drv-toolbar">
          {staged && (
            <span className="drv-toolbar__item">
              <span className="drv-toolbar__label">SHOW</span>
              <SegmentedControl
                value={effectiveFilter}
                onChange={(v) => setFilter(v as ShowFilter)}
                options={filterOptions}
                aria-label="Show changes"
                data-testid="review-filter"
              />
            </span>
          )}
          {originOptions.length > 0 && (
            // Label and control wrap together, so a label never ends a line apart from its control.
            <span className="drv-toolbar__item">
              <span className="drv-toolbar__label">DECIDED BY</span>
              <SegmentedControl
                value={origin}
                onChange={(v) => setOriginFilter(v as OriginFilter)}
                options={originOptions.map((o) => ({ value: o.value, label: `${o.label} · ${o.count}` }))}
                aria-label="Show changes decided by"
                data-testid="review-origin-filter"
              />
            </span>
          )}
          <span className="drv-toolbar__item">
            <span className="drv-toolbar__label">GROUP BY</span>
            <SegmentedControl
              value={groupBy}
              onChange={(v) => setGroupBy(v as GroupBy)}
              options={[
                { value: 'weight', label: 'Review weight' },
                { value: 'layer', label: 'Layer' },
                { value: 'sequence', label: 'Sequence' },
              ]}
              aria-label="Group changes by"
              data-testid="review-group-by"
            />
          </span>
        </div>
      )}

      {model.items.length > 0 && <ReviewLegend outcome={outcome} />}

      {effectiveFilter === 'since' ? (
        <RevisionSection model={model} origin={origin} />
      ) : shownGroups.length > 0 ? (
        shownGroups.map((g) => (
          <GroupSection
            key={g.key}
            group={g}
            model={model}
            outcome={outcome}
            onBulk={(seqs) => review.decide(seqs.map((s) => ({ sequence: s, verdict: 'keep' })))}
          />
        ))
      ) : (
        <p className="drv-muted" style={{ margin: 0, fontSize: 13 }} data-testid="review-empty-filter">
          {staged && effectiveFilter === 'needs' && origin === 'all'
            ? 'Every change has a decision.'
            : 'No changes to show.'}
        </p>
      )}

      <CancelOut model={model} />

      <Toast
        isOpen={toast.open}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        variant={toast.variant}
        title={toast.title}
      />
    </div>
  );
}

export default ChangesetReviewPanel;
