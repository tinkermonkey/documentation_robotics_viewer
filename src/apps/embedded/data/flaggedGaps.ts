/**
 * flaggedGaps — an element's flagged accepted gaps, as red flags (#694).
 *
 * The spec (0.21.0) lets an `accepted_gaps` entry on an element carry a
 * `disposition`: `not-applicable` (the default, and what absent means) says the
 * connection does not apply, `flagged` says it applies and is missing: a known
 * open gap. The dr CLI shows the second as a RED FLAG and clears it when the
 * connection appears; this is the viewer's side of that. `not-applicable`
 * entries are not read here at all: they stay as they were (nothing shown).
 *
 * One entry names one triple seen from the element: its direction (`outgoing`
 * when the element would be the source, `incoming` when it would be the
 * target), the predicate and the other end's spec node type. A flag is open
 * until a link matching the triple exists, in the model (element view) or in
 * the model as a changeset leaves it (changeset review).
 *
 * Pure: element / `ModelDerived` in, flags out.
 */

import type { ModelDerived, ModelNode } from './useModel';
import { resolveEndpoint, type ModelIndex } from './modelGraph';

export type GapDirection = 'outgoing' | 'incoming';

/** One flagged accepted gap, as the element records it. */
export interface FlaggedGap {
  direction: GapDirection;
  predicate: string;
  /** Spec node type of the other end, `layer.type`. */
  otherSpecNodeId: string;
  reason: string;
  decidedBy?: string;
  decidedAt?: string;
  /** The changeset the gap was staged in. */
  changeset?: string;
}

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.length > 0 ? value : undefined;
}

/**
 * The flagged gaps an element (or a changeset's `before` / `after` snapshot of
 * one) records. Entries that are not well-formed (a hand-edited model may have
 * them), and every `not-applicable` entry, are left out.
 */
export function flaggedGapsOf(element: object | null | undefined): FlaggedGap[] {
  const raw = (element as { accepted_gaps?: unknown } | null | undefined)?.accepted_gaps;
  if (!Array.isArray(raw)) return [];
  const gaps: FlaggedGap[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const e = entry as Record<string, unknown>;
    if (e.disposition !== 'flagged') continue;
    const direction = e.direction === 'outgoing' || e.direction === 'incoming' ? e.direction : undefined;
    const predicate = str(e.predicate);
    const otherSpecNodeId = str(e.other_spec_node_id);
    const reason = str(e.reason);
    if (!direction || !predicate || !otherSpecNodeId || !reason) continue;
    gaps.push({
      direction,
      predicate,
      otherSpecNodeId,
      reason,
      decidedBy: str(e.decided_by),
      decidedAt: str(e.decided_at),
      changeset: str(e.changeset),
    });
  }
  return gaps;
}

/** A node's spec node type (`layer.type`). */
function specTypeOf(node: ModelNode): string {
  return node.spec_node_id ?? `${node.layer_id}.${node.type}`;
}

/** Whether one link of `node` satisfies the gap's triple. */
function isSatisfiedBy(gap: FlaggedGap, node: ModelNode, model: ModelDerived, index: ModelIndex): boolean {
  for (const link of model.links) {
    if (link.type !== gap.predicate) continue;
    const src = resolveEndpoint(index, link.source);
    const tgt = resolveEndpoint(index, link.target);
    if (!src || !tgt) continue;
    const other = gap.direction === 'outgoing' ? (src.id === node.id ? tgt : undefined) : tgt.id === node.id ? src : undefined;
    if (other && specTypeOf(other) === gap.otherSpecNodeId) return true;
  }
  return false;
}

/**
 * The element's red flags: its flagged gaps with no matching link in `model`.
 * A flag clears as soon as the link appears, with nothing to remove by hand
 * here (the entry itself is the CLI's to drop, with `gap_reopen`).
 */
export function openFlaggedGaps(node: ModelNode, model: ModelDerived, index: ModelIndex): FlaggedGap[] {
  return flaggedGapsOf(node).filter((gap) => !isSatisfiedBy(gap, node, model, index));
}

/** The gap as a sentence: "outgoing serves → business.business-service". */
export function describeGap(gap: FlaggedGap): string {
  return gap.direction === 'outgoing'
    ? `${gap.predicate} → ${gap.otherSpecNodeId}`
    : `${gap.otherSpecNodeId} → ${gap.predicate} this`;
}
