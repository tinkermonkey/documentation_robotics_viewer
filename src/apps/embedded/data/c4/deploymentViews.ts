/**
 * deploymentViews — one C4 Deployment diagram out of a `DeploymentModel`: an
 * environment in, the boxes and arrows to draw out. Pure.
 *
 * The environment is the outer boundary. Inside it, a node that holds other
 * nodes or instances is a group (a labelled rectangle); a node with nothing in
 * it, an infrastructure node and a container instance are cards. Containers
 * themselves are never drawn: their instances are. Arrows keep the mapping's
 * two kinds: `connects` between nodes (no direction) and `uses` between
 * instances (from the caller to the callee).
 */

import {
  UNASSIGNED_ENVIRONMENT_ID,
  deploymentAncestors,
  type DeploymentArrow,
  type DeploymentElement,
  type DeploymentModel,
} from './deploymentModel';

export interface DeploymentViewItem {
  id: string;
  element: DeploymentElement;
  /** The id of the group holding it (the environment for a top-level node). */
  parentId: string;
  /** Holds other boxes, so it is drawn as a group. */
  isGroup: boolean;
  /** Boxes directly in it. */
  childCount: number;
  /** Nesting below the environment: 0 for a top-level node. */
  depth: number;
}

export interface DeploymentView {
  environment: DeploymentElement;
  /** Every box below the environment, parents before children, A–Z among siblings. */
  items: DeploymentViewItem[];
  arrows: DeploymentArrow[];
  /** Containers deployed nowhere in the model (not in any environment). */
  notDeployed: DeploymentElement[];
}

/** The environment a diagram opens on when none is given or the one given is unknown: the first. */
export function resolveEnvironment(model: DeploymentModel, id: string | null): DeploymentElement | null {
  return (id ? model.environments.find((e) => e.id === id) : undefined) ?? model.environments[0] ?? null;
}

export function buildDeploymentView(model: DeploymentModel, environmentId: string | null): DeploymentView | null {
  const environment = resolveEnvironment(model, environmentId);
  if (!environment) return null;
  const items: DeploymentViewItem[] = [];
  const seen = new Set<string>([environment.id]);
  const walk = (parentId: string, depth: number) => {
    for (const id of model.childrenOf.get(parentId) ?? []) {
      const element = model.byId.get(id);
      if (!element || seen.has(id)) continue;
      seen.add(id);
      const childCount = (model.childrenOf.get(id) ?? []).length;
      items.push({ id, element, parentId, isGroup: childCount > 0, childCount, depth });
      walk(id, depth + 1);
    }
  };
  walk(environment.id, 0);
  const drawn = new Set(items.map((i) => i.id));
  return {
    environment,
    items,
    arrows: model.arrows.filter((a) => drawn.has(a.sourceId) && drawn.has(a.targetId)),
    notDeployed: model.notDeployed,
  };
}

/** The environment whose diagram draws `id` (a node or instance), or null (a container, or unknown). */
export function environmentOf(model: DeploymentModel, id: string): string | null {
  const chain = deploymentAncestors(model, id);
  const root = chain[chain.length - 1];
  return model.byId.get(root)?.kind === 'deployment-environment' ? root : null;
}

/** The kind written beside a name: `Deployment node`, `Container instance`. */
export const DEPLOYMENT_KIND_LABELS: Record<DeploymentElement['kind'], string> = {
  'deployment-environment': 'Deployment environment',
  'deployment-node': 'Deployment node',
  'infrastructure-node': 'Infrastructure node',
  container: 'Container',
  'container-instance': 'Container instance',
};

/** The line under a box's name: `Deployment node: eu-west-1`. */
export function deploymentKindLine(element: DeploymentElement): string {
  const label = DEPLOYMENT_KIND_LABELS[element.kind];
  return element.technology ? `${label}: ${element.technology}` : label;
}

/** A group's title: `VM A [Deployment node: eu-west-1]`. */
export function deploymentTitle(element: DeploymentElement): string {
  return `${element.name} [${deploymentKindLine(element)}]`;
}

/** The environment nodes with no `environment` value sit in. */
export const isUnassignedEnvironment = (element: DeploymentElement): boolean => element.id === UNASSIGNED_ENVIRONMENT_ID;
