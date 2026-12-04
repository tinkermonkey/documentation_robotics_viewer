/**
 * useC4Model — the loaded model as a C4 model, and one view of it laid out.
 *
 * The C4 reading is the dr CLI's (the `c4` spec mapping): the checkout's model
 * is read with `GET .../mappings/c4` and adapted by `c4FromMapped`, once per
 * answer and model payload and shared by everything that reads it (the
 * Architecture canvas, the nav tree, DrBot's context). While the answer is on
 * its way the model is the system alone (`isLoading`).
 *
 * `useC4Overlay` lays a changeset (the view's `?changeset=`) over it: the
 * model with the changeset applied (staged) or reverted (applied) is built here
 * (`overlayModel`), read through the same mapping (`POST`), and diffed against
 * the other side (`c4Diff.ts`). Cached per base model and changeset revision, so
 * every caller shares one request and one diff.
 *
 * `useC4PlanComparison` compares a plan with an as-built changeset (the view's
 * `?changeset=` + `?built=`): the model as the plan leaves it with the as-built
 * laid over it, read the same way, and the dr CLI's plan verification lifted onto
 * it (`c4PlanCompare.ts`).
 */

import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useModel, type ModelDerived } from '../useModel';
import { useChangeset, type ChangesetDetail } from '../useChangesets';
import { overlayModel, type OverlayMode, type OverlayTrace } from '../modelOverlay';
import { useMappedGraph, useMappedModel } from '../mapping/useMappedGraph';
import type { MappedGraph } from '../mapping/mappedGraph';
import { EMPTY_C4_MODEL, c4FromMapped, type C4Model } from './c4Model';
import { diffC4, unionC4, type C4Diff } from './c4Diff';
import { c4ViewKey, type C4View } from './c4Views';
import { layoutC4View, type C4Layout } from './c4Layout';
import { compareC4Plan, type C4PlanComparison } from './c4PlanCompare';
import { usePlanVerification, type PlanVerificationView } from '../usePlanVerification';

/** The mapping the Architecture view reads. */
export const C4_MAPPING_ID = 'c4';

/** Keyed on the mapped graph: the C4 model of it, for one model payload. */
const built = new WeakMap<MappedGraph, { nodes: object; model: C4Model }>();

/** The C4 model of `graph` (read from `model`), built at most once per pair. */
export function c4ModelFor(graph: MappedGraph, model: Pick<ModelDerived, 'nodes' | 'links'>): C4Model {
  const hit = built.get(graph);
  if (hit && hit.nodes === model.nodes) return hit.model;
  const c4 = c4FromMapped(graph, model);
  built.set(graph, { nodes: model.nodes, model: c4 });
  return c4;
}

export function useC4Model() {
  const { derived, isLoading: modelLoading, isError: modelError } = useModel();
  const { graph, isLoading, error } = useMappedGraph(C4_MAPPING_ID);
  const model = useMemo(() => (graph ? c4ModelFor(graph, derived) : EMPTY_C4_MODEL), [graph, derived]);
  return { model, isLoading: modelLoading || isLoading, isError: modelError || !!error };
}

/**
 * `view` laid out. Keyed on the view's content (and `overlayKey`: the overlaid
 * changeset and its revision), so the same diagram is laid out once.
 */
export function useC4Layout(
  view: C4View,
  overlayKey = '',
): { layout: C4Layout | undefined; isLoading: boolean; error: unknown } {
  const key = useMemo(() => c4ViewKey(view), [view]);
  const query = useQuery({
    queryKey: ['c4-layout', overlayKey, key],
    queryFn: () => layoutC4View(view),
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
  });
  return { layout: query.data, isLoading: query.isLoading, error: query.error };
}

// ─── The changeset overlay ──────────────────────────────────────────────────

/** A changeset laid over the C4 model: both sides, what differs, and the model to draw. */
export interface C4Overlay {
  /** `apply`: a staged changeset, read base → after. `revert`: an applied one, read before → current. */
  mode: OverlayMode;
  /** The model before the changeset (staged: the model; applied: the model with it reverted). */
  base: C4Model;
  /** The model after it (staged: with it applied; applied: the model). */
  after: C4Model;
  diff: C4Diff;
  /** The after model plus the removed elements and arrows, in union ids: what is drawn. */
  union: C4Model;
  trace: OverlayTrace;
}

/** How a changeset's status reads as an overlay; null when it can't be shown (discarded, unknown). */
export function overlayModeOf(status: string | undefined): OverlayMode | null {
  if (status === 'staged') return 'apply';
  if (status === 'committed' || status === 'applied') return 'revert';
  return null;
}

/** The overlay of a changeset: `current` is the model as loaded, `other` the same model with the changeset applied or reverted. Pure. */
export function c4OverlayOf(mode: OverlayMode, current: C4Model, other: C4Model, trace: OverlayTrace): C4Overlay {
  const base = mode === 'apply' ? current : other;
  const after = mode === 'apply' ? other : current;
  const diff = diffC4(base, after, trace);
  return { mode, base, after, diff, union: unionC4(base, after, diff), trace };
}

/** Keyed on the model payload's `nodes`, then the changeset id; a hit needs the same changes payload. */
const overlayModels = new WeakMap<object, Map<string, { changes: object; mode: OverlayMode; result: ReturnType<typeof overlayModel> }>>();

/** `model` with `detail` laid over it (or reverted from it), built once per model payload and changeset payload. */
export function overlayModelFor(model: ModelDerived, detail: Pick<ChangesetDetail, 'id' | 'changes'>, mode: OverlayMode) {
  const byId = overlayModels.get(model.nodes) ?? overlayModels.set(model.nodes, new Map()).get(model.nodes)!;
  const hit = byId.get(detail.id);
  if (hit && hit.changes === detail.changes && hit.mode === mode) return hit.result;
  const result = overlayModel(model, detail.changes, mode);
  byId.set(detail.id, { changes: detail.changes, mode, result });
  return result;
}

export interface C4OverlayState {
  /** The overlaid changeset's id, or null. */
  changesetId: string | null;
  /** Its detail, once loaded. */
  detail: ChangesetDetail | null;
  /** The overlay; null with no changeset, while loading, on an error, or for a changeset that can't be shown. */
  overlay: C4Overlay | null;
  /** Waiting for the changeset (or the model) before the overlay can be drawn. */
  isLoading: boolean;
  error: unknown;
  /** A layout key for the overlay: the changeset and its revision. */
  key: string;
}

/** The changeset `changesetId` (the view's `uiStore.c4ChangesetId`) laid over the loaded model's C4 model. */
export function useC4Overlay(changesetId: string | null): C4OverlayState {
  const { derived, isLoading: modelLoading } = useModel();
  const { model: current, isLoading: currentLoading, isError: currentError } = useC4Model();
  const { detail, isLoading, error } = useChangeset(changesetId);
  // The query is per id: a new id has no detail until its own payload arrives.
  const loaded = changesetId ? detail : null;
  const mode = overlayModeOf(loaded?.status);
  const key = changesetId ? `${changesetId}@${loaded?.revision ?? ''}:${loaded?.modified ?? ''}` : '';

  const other = useMemo(
    () => (loaded && mode && !modelLoading ? overlayModelFor(derived, loaded, mode) : null),
    [loaded, mode, derived, modelLoading],
  );
  const mapped = useMappedModel(C4_MAPPING_ID, derived, other?.model ?? null, `overlay:${key}`);
  const overlay = useMemo(
    () => (other && mode && mapped.graph && !currentLoading ? c4OverlayOf(mode, current, c4ModelFor(mapped.graph, other.model), other.trace) : null),
    [other, mode, mapped.graph, current, currentLoading],
  );
  return {
    changesetId,
    detail: loaded,
    overlay,
    isLoading: !!changesetId && (isLoading || modelLoading || currentLoading || mapped.isLoading),
    error: changesetId ? (error ?? mapped.error ?? (currentError ? new Error('The model could not be read through the C4 mapping.') : null)) : null,
    key,
  };
}

// ─── A plan compared with what was built ────────────────────────────────────

/** A plan + as-built pair on the C4 diagrams: the model drawn, its C4 model and the verdicts on it. */
export interface C4PlanComparisonState {
  planId: string | null;
  asBuiltId: string | null;
  plan: ChangesetDetail | null;
  asBuilt: ChangesetDetail | null;
  /** The plan verification as the server reported it (or why there is none). */
  verification: PlanVerificationView;
  /** The model as the plan leaves it, with the as-built laid over it: what is drawn. */
  c4: C4Model | null;
  /** The verdicts lifted onto `c4`; null until the model, both changesets and the verification are in. */
  comparison: C4PlanComparison | null;
  isLoading: boolean;
  error: unknown;
  /** A layout key: both changesets and their revisions. */
  key: string;
}

/**
 * The model a comparison is drawn on: `model` with the plan applied (when it is
 * staged; an applied plan is already in it), then the as-built laid over that
 * (when staged). An element both add is one element.
 */
export function comparisonModel(
  model: ModelDerived,
  plan: Pick<ChangesetDetail, 'status' | 'changes'>,
  asBuilt: Pick<ChangesetDetail, 'status' | 'changes'>,
): ModelDerived {
  const planned = plan.status === 'staged' ? overlayModel(model, plan.changes, 'apply').model : model;
  return asBuilt.status === 'staged' ? overlayModel(planned, asBuilt.changes, 'apply').model : planned;
}

/** Keyed on the model payload's `nodes`; a hit needs both changeset payloads. */
const comparisonModels = new WeakMap<object, Map<string, { plan: object; built: object; model: ModelDerived }>>();

function comparisonModelFor(
  model: ModelDerived,
  plan: Pick<ChangesetDetail, 'id' | 'status' | 'changes'>,
  asBuilt: Pick<ChangesetDetail, 'id' | 'status' | 'changes'>,
): ModelDerived {
  const byPair = comparisonModels.get(model.nodes) ?? comparisonModels.set(model.nodes, new Map()).get(model.nodes)!;
  const key = `${plan.id}>${asBuilt.id}`;
  const hit = byPair.get(key);
  if (hit && hit.plan === plan.changes && hit.built === asBuilt.changes) return hit.model;
  const drawn = comparisonModel(model, plan, asBuilt);
  byPair.set(key, { plan: plan.changes, built: asBuilt.changes, model: drawn });
  return drawn;
}

/** The plan `planId` compared with the as-built `asBuiltId` (the view's `?changeset=` + `?built=`). */
export function useC4PlanComparison(planId: string | null, asBuiltId: string | null): C4PlanComparisonState {
  const { derived, isLoading: modelLoading } = useModel();
  const enabled = !!planId && !!asBuiltId;
  const planQuery = useChangeset(enabled ? planId : null);
  const builtQuery = useChangeset(enabled ? asBuiltId : null);
  const plan = enabled ? planQuery.detail : null;
  const asBuilt = enabled ? builtQuery.detail : null;
  const verification = usePlanVerification(enabled ? planId : null, enabled ? asBuiltId : null);
  const key = enabled
    ? `plan:${planId}@${plan?.revision ?? ''}:${plan?.modified ?? ''}>${asBuiltId}@${asBuilt?.revision ?? ''}:${asBuilt?.modified ?? ''}`
    : '';

  const drawnModel = useMemo(
    () => (plan && asBuilt && !modelLoading ? comparisonModelFor(derived, plan, asBuilt) : null),
    [plan, asBuilt, derived, modelLoading],
  );
  const mapped = useMappedModel(C4_MAPPING_ID, derived, drawnModel, `compare:${key}`);
  const c4 = useMemo(() => (drawnModel && mapped.graph ? c4ModelFor(mapped.graph, drawnModel) : null), [drawnModel, mapped.graph]);
  const comparison = useMemo(
    () => (drawnModel && c4 && verification.kind === 'ready' ? compareC4Plan(drawnModel, c4, verification.verification) : null),
    [drawnModel, c4, verification],
  );
  return {
    planId: enabled ? planId : null,
    asBuiltId: enabled ? asBuiltId : null,
    plan,
    asBuilt,
    verification,
    c4,
    comparison,
    isLoading: enabled && (planQuery.isLoading || builtQuery.isLoading || modelLoading || mapped.isLoading || verification.kind === 'loading'),
    error: enabled ? (planQuery.error ?? builtQuery.error ?? mapped.error ?? null) : null,
    key,
  };
}
