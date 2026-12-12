/**
 * FlaggedGaps — the red flags on one element (#694): each of its flagged accepted gaps
 * that is still open, as a rose-bordered alert saying what connection is missing and why.
 * Nothing renders when there are none, so an element with no flagged gap, or whose flagged
 * gaps have all been cleared by a link, shows exactly what it showed before.
 * `not-applicable` gaps never reach here (`data/flaggedGaps.ts`).
 */

import { describeGap, type FlaggedGap } from '../data/flaggedGaps';
import './flagged-gaps.css';

export function FlaggedGaps({ gaps }: { gaps: FlaggedGap[] }) {
  if (gaps.length === 0) return null;
  return (
    <section className="drv-flags" aria-label="Red flags" data-testid="flagged-gaps">
      <span className="drv-flags__eyebrow">
        <span aria-hidden="true">⚑ </span>Red flag{gaps.length === 1 ? '' : 's'} · {gaps.length}
      </span>
      {gaps.map((gap) => (
        <div key={`${gap.direction}|${gap.predicate}|${gap.otherSpecNodeId}`} className="drv-flags__item" data-testid="flagged-gap">
          <span className="drv-flags__triple">
            Missing: {describeGap(gap)}
          </span>
          <span className="drv-flags__reason">{gap.reason}</span>
          {gap.decidedBy && (
            <span className="drv-flags__by">
              flagged by {gap.decidedBy}
            </span>
          )}
        </div>
      ))}
    </section>
  );
}
