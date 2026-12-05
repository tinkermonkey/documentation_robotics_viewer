/**
 * useDeploymentModel — the loaded model as a C4 Deployment model.
 *
 * The reading is the dr CLI's `c4-deployment` spec mapping: the checkout's
 * model read with `GET .../mappings/c4-deployment` (the active changeset
 * projected) and adapted by `deploymentFromMapped`, once per answer and model
 * payload. A CLI released before that mapping answers 404: `state` says
 * `unavailable`, and the Architecture view says so and offers the other
 * diagrams, never an error.
 */

import { useMemo } from 'react';
import { useModel, type ModelDerived } from '../useModel';
import { useMappedGraph } from '../mapping/useMappedGraph';
import { isMappingMissing, type MappedGraph } from '../mapping/mappedGraph';
import { EMPTY_DEPLOYMENT_MODEL, deploymentFromMapped, type DeploymentModel } from './deploymentModel';
import { layoutDeploymentView, type DeploymentLayout } from './deploymentLayout';
import type { DeploymentView } from './deploymentViews';

/** The mapping the Deployment diagram reads. */
export const DEPLOYMENT_MAPPING_ID = 'c4-deployment';

/** Keyed on the mapped graph: the deployment model of it, for one model payload. */
const built = new WeakMap<MappedGraph, { nodes: object; model: DeploymentModel }>();

export function deploymentModelFor(graph: MappedGraph, model: Pick<ModelDerived, 'nodes' | 'links'>): DeploymentModel {
  const hit = built.get(graph);
  if (hit && hit.nodes === model.nodes) return hit.model;
  const deployment = deploymentFromMapped(graph, model);
  built.set(graph, { nodes: model.nodes, model: deployment });
  return deployment;
}

export type DeploymentState = 'loading' | 'ready' | 'unavailable' | 'error';

export function useDeploymentModel(): { model: DeploymentModel; state: DeploymentState } {
  const { derived, isLoading: modelLoading, isError: modelError } = useModel();
  const { graph, isLoading, error } = useMappedGraph(DEPLOYMENT_MAPPING_ID);
  const model = useMemo(() => (graph ? deploymentModelFor(graph, derived) : EMPTY_DEPLOYMENT_MODEL), [graph, derived]);
  const state: DeploymentState = error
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
export function useDeploymentLayout(view: DeploymentView | null): DeploymentLayout | null {
  return useMemo(() => (view ? layoutDeploymentView(view) : null), [view]);
}
