/**
 * navMapSearch — Find on the Navigation map (#736): which cards match a name, and which pages hold a match.
 *
 * Uses the viewer's own search conventions (`data/search.ts`): the same tiers (exact, prefix, word start, substring,
 * fuzzy), the same rule that fuzzy matches only fill in when fewer than `FUZZY_WHEN_FEWER_THAN` match better, and the
 * same highlight pieces. A page that holds a matching sub-view is to be expanded so the match shows. Pure: no store,
 * no React.
 */

import { FUZZY_WHEN_FEWER_THAN, MatchTier, matchName, type MatchRange } from '../search';
import type { NavMapGraph } from './navMapGraph';

export interface NavMapSearchResult {
  /** True when the query has something to search for. */
  active: boolean;
  /** The matching nodes (pages, sub-view instances, nodes not in the tree), with the ranges of their label to highlight. */
  matches: ReadonlyMap<string, readonly MatchRange[]>;
  /** Pages that hold a matching sub-view instance: expand these so the match is drawn. */
  expand: ReadonlySet<string>;
}

export const NO_NAV_MAP_SEARCH: NavMapSearchResult = { active: false, matches: new Map(), expand: new Set() };

export function navMapSearch(graph: NavMapGraph, query: string): NavMapSearchResult {
  const q = query.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!q) return NO_NAV_MAP_SEARCH;

  const hits: { id: string; pageId?: string; tier: number; ranges: readonly MatchRange[] }[] = [];
  for (const node of graph.nodes) {
    const match = matchName(node.label.toLowerCase(), q);
    if (match) hits.push({ id: node.id, pageId: node.pageId, tier: match.tier, ranges: match.ranges });
  }
  const better = hits.filter((h) => h.tier < MatchTier.fuzzy).length;
  const kept = better >= FUZZY_WHEN_FEWER_THAN ? hits.filter((h) => h.tier < MatchTier.fuzzy) : hits;

  const matches = new Map<string, readonly MatchRange[]>();
  const expand = new Set<string>();
  for (const h of kept) {
    matches.set(h.id, h.ranges);
    if (h.pageId) expand.add(h.pageId);
  }
  return { active: true, matches, expand };
}
