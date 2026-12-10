/**
 * useCoverage — the spec's link types against the model's links (data/coverage.ts), from the two reads the viewer
 * already holds (`/api/spec`, `/api/model`: the React Query cache is shared, so this asks for nothing new).
 * `state` is the reads' first-load state: a heat map is only drawn from both.
 */

import { useMemo } from 'react';
import { useModel } from './useModel';
import { useSpec } from './useSpec';
import { buildModelIndex } from './modelGraph';
import { buildCoverage, hasBaseline, type Coverage } from './coverage';
import { combineLoadStates, loadStateOf, type LoadState } from './loadState';

export function useCoverage(): { coverage: Coverage | null; state: LoadState; baseline: boolean } {
  const model = useModel();
  const spec = useSpec();
  const state = combineLoadStates(loadStateOf(model), loadStateOf(spec));
  const coverage = useMemo(
    () => (state === 'ready' ? buildCoverage(spec.raw, model.derived, buildModelIndex(model.derived)) : null),
    [state, spec.raw, model.derived],
  );
  return { coverage, state, baseline: hasBaseline(spec.raw) };
}
