/**
 * useDynamicModel — the loaded model as C4 Dynamic scenarios.
 *
 * The reading is the dr CLI's `c4-dynamic` spec mapping: the checkout's model
 * read with `GET .../mappings/c4-dynamic` (the active changeset projected) and
 * adapted by `dynamicFromMapped`, once per answer and model payload. A CLI
 * released before that mapping answers 404: `state` says `unavailable`, and the
 * Architecture view says so and offers the other diagrams, never an error.
 */

import { useMemo } from 'react';
import { useModel, type ModelDerived } from '../useModel';
import { useMappedGraph } from '../mapping/useMappedGraph';
import { isMappingMissing, type MappedGraph } from '../mapping/mappedGraph';
import { EMPTY_DYNAMIC_MODEL, dynamicFromMapped, type DynamicModel } from './dynamicModel';
import { layoutDynamicView, type DynamicLayout } from './dynamicLayout';
import type { DynamicView } from './dynamicViews';

/** The mapping the Dynamic diagram reads. */
export const DYNAMIC_MAPPING_ID = 'c4-dynamic';

/** Keyed on the mapped graph: the dynamic model of it, for one model payload. */
const built = new WeakMap<MappedGraph, { nodes: object; model: DynamicModel }>();

export function dynamicModelFor(graph: MappedGraph, model: Pick<ModelDerived, 'nodes' | 'links'>): DynamicModel {
  const hit = built.get(graph);
  if (hit && hit.nodes === model.nodes) return hit.model;
  const dynamic = dynamicFromMapped(graph, model);
  built.set(graph, { nodes: model.nodes, model: dynamic });
  return dynamic;
}

export type DynamicState = 'loading' | 'ready' | 'unavailable' | 'error';

export function useDynamicModel(): { model: DynamicModel; state: DynamicState } {
  const { derived, isLoading: modelLoading, isError: modelError } = useModel();
  const { graph, isLoading, error } = useMappedGraph(DYNAMIC_MAPPING_ID);
  const model = useMemo(() => (graph ? dynamicModelFor(graph, derived) : EMPTY_DYNAMIC_MODEL), [graph, derived]);
  // Data in hand is ready (#636): a refetch that fails after `model.updated` keeps the diagram on screen.
  const state: DynamicState = error && !graph
    ? isMappingMissing(error)
      ? 'unavailable'
      : 'error'
    : modelError
      ? 'error'
      : modelLoading || isLoading
        ? 'loading'
        : 'ready';
  return { model, state };
}

/** `view` laid out (pure, so one pass per drawn view). */
export function useDynamicLayout(view: DynamicView | null): DynamicLayout | null {
  return useMemo(() => (view ? layoutDynamicView(view) : null), [view]);
}
