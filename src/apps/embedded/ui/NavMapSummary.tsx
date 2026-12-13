/**
 * NavMapSummary — the strip under the Navigation map (#736): what was drawn (pages, roots, sub-views, views not in the
 * tree, shared sub-views, routes), a legend, and, when the model is thin, why. The numbers are `buildNavMapGraph`'s
 * `summary`; the words are `data/navMap/navMapSummary.ts`'s. A model with no route hierarchy is a flat row of roots
 * and the strip says so rather than letting it pass as a working tree (design: "Degenerate" board).
 */

import type { NavMapSummary as Summary } from '../data/navMap/navMapGraph';
import { degenerateNotes, summaryChips } from '../data/navMap/navMapSummary';

export type RouteMode = 'demand' | 'all' | 'off';

const ROUTE_STATE: Record<RouteMode, string> = { demand: 'on demand', all: 'all shown', off: 'hidden' };

export function NavMapSummary({ summary, routeMode }: { summary: Summary; routeMode: RouteMode }) {
  const notes = degenerateNotes(summary);
  return (
    <div className="navmap-summary" data-testid="navmap-summary" role="group" aria-label="Summary of the map">
      <ul className="navmap-summary__chips">
        {summaryChips(summary).map((chip) => (
          <li
            key={chip.key}
            className={`navmap-summary__chip${chip.count === 0 ? ' navmap-summary__chip--none' : ''}`}
            data-testid={`navmap-summary-${chip.key}`}
            title={chip.detail}
          >
            <b>{chip.count}</b> {chip.label}
            {chip.key === 'routes' && summary.routes > 0 && <span className="navmap-summary__state"> · {ROUTE_STATE[routeMode]}</span>}
          </li>
        ))}
      </ul>
      <ul className="navmap-summary__legend" aria-label="Legend">
        <li>
          <span className="navmap-swatch navmap-swatch--root" aria-hidden="true" />
          Root
        </li>
        <li>
          <span className="navmap-swatch navmap-swatch--page" aria-hidden="true" />
          Page
        </li>
        <li>
          <span className="navmap-swatch navmap-swatch--view" aria-hidden="true" />
          View
        </li>
        <li>
          <span className="navmap-swatch navmap-swatch--route" aria-hidden="true" />
          Route
        </li>
      </ul>
      {notes.length > 0 && (
        <p className="navmap-summary__notes" data-testid="navmap-summary-notes">
          {notes.map((n) => (
            <span key={n}>{n} </span>
          ))}
        </p>
      )}
    </div>
  );
}

export default NavMapSummary;
