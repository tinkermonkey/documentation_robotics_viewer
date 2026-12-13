/**
 * navMapSummary — the Navigation map's summary strip as words (#736): what `buildNavMapGraph` counted, and why a
 * thin model reads as thin. Nothing is recounted here: the numbers are `NavMapSummary`'s, and a model with no
 * route hierarchy says so from the `degenerate` list instead of passing as a working tree. Pure.
 */

import type { NavMapSummary } from './navMapGraph';

export interface SummaryChip {
  /** Stable key, also the test id suffix. */
  key: 'pages' | 'roots' | 'sub-views' | 'orphans' | 'shared' | 'routes';
  count: number;
  /** The word after the count, already singular or plural. */
  label: string;
  /** Said to a screen reader where the chip needs more than "3 roots". */
  detail?: string;
}

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

export function summaryChips(s: NavMapSummary): SummaryChip[] {
  return [
    { key: 'pages', count: s.pages, label: plural(s.pages, 'page', 'pages') },
    { key: 'roots', count: s.roots, label: plural(s.roots, 'root', 'roots'), detail: 'pages with no parent page' },
    { key: 'sub-views', count: s.subViews, label: plural(s.subViews, 'sub-view', 'sub-views') },
    { key: 'orphans', count: s.orphans, label: plural(s.orphans, 'not in tree', 'not in tree'), detail: 'views and sub-views with no page' },
    { key: 'shared', count: s.shared, label: plural(s.shared, 'shared', 'shared'), detail: 'sub-views composed by more than one page' },
    { key: 'routes', count: s.routes, label: plural(s.routes, 'route', 'routes') },
  ];
}

/** One sentence for each reason the model reads as degenerate, in the order they matter. */
export function degenerateNotes(s: NavMapSummary): string[] {
  const notes: string[] = [];
  if (s.degenerate.includes('no-page-bindings')) notes.push('No view is bound to a route, so there are no pages.');
  if (s.degenerate.includes('no-route-hierarchy')) {
    notes.push(
      `No route aggregates another, so ${s.pages === 1 ? 'the page is a root' : `the ${s.pages} pages are a flat row of roots`}: nothing here says which page leads to which.`,
    );
  }
  if (s.degenerate.includes('no-navigation-links')) notes.push('No route navigates to another, so there are no routes to show.');
  return notes;
}
