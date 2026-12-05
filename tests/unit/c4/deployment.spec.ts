/**
 * The Deployment diagram's data: the recorded `c4-deployment` answer (a cluster of three VMs with a device and
 * a database nested in them, a load balancer joined to one VM by a path, one container on three hosts, a
 * staging box, a node with no environment, a container deployed nowhere) adapted, scoped to an environment,
 * laid out and exported. The rules are the CLI's; these tests hold the viewer to presenting them.
 */
import { describe, it, expect } from 'vitest';
import { recordedAnswer, recordedDeployment, recordedModel } from '../../helpers/deploymentMapped';
import { deploymentFromMapped, deploymentAncestors } from '@/apps/embedded/data/c4/deploymentModel';
import { buildDeploymentView, deploymentTitle, environmentOf, resolveEnvironment } from '@/apps/embedded/data/c4/deploymentViews';
import { DEPLOYMENT_CARD, deploymentGraph, layoutDeploymentView } from '@/apps/embedded/data/c4/deploymentLayout';
import {
  deploymentFileName,
  toDeploymentPlantUml,
  toDeploymentStructurizr,
  toDeploymentSvg,
} from '@/apps/embedded/data/c4/deploymentExport';
import type { C4Box } from '@/apps/embedded/data/c4/c4Layout';

const model = recordedDeployment();
const production = 'environment:production';
const view = buildDeploymentView(model, production)!;

const inside = (inner: C4Box, outer: C4Box) =>
  inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.width <= outer.x + outer.width && inner.y + inner.height <= outer.y + outer.height;

describe('deployment model', () => {
  it('lists the environments as the mapping gives them, Unassigned last', () => {
    expect(model.environments.map((e) => e.id)).toEqual(['environment:production', 'environment:staging', 'environment:unassigned']);
    expect(model.environments.every((e) => e.kind === 'deployment-environment' && e.synthetic)).toBe(true);
  });

  it('nests nodes by parentId and puts an instance in its host', () => {
    expect(model.byId.get('technology.node.vm-a')!.parentId).toBe('technology.node.prod-cluster');
    expect(model.byId.get('technology.device.edge-gateway')!.parentId).toBe('technology.node.vm-c');
    expect(model.byId.get('technology.systemsoftware.postgre-sql')!.parentId).toBe('technology.node.vm-b');
    const instance = model.byId.get('application.applicationcomponent.orders@technology.node.vm-b')!;
    expect(instance).toMatchObject({ kind: 'container-instance', parentId: 'technology.node.vm-b', instanceOf: 'application.applicationcomponent.orders' });
    expect(deploymentAncestors(model, instance.id)).toEqual([
      instance.id,
      'technology.node.vm-b',
      'technology.node.prod-cluster',
      production,
    ]);
    expect(environmentOf(model, instance.id)).toBe(production);
  });

  it('names each source by the model element behind it', () => {
    const lb = model.byId.get('technology.node.load-balancer')!;
    expect(lb.sources).toHaveLength(1);
    expect(lb.sources[0]).toMatchObject({ name: 'Load Balancer', layerId: 'technology', type: 'node', ref: 'technology.node.load-balancer' });
  });

  it('keeps instanceCount on the container, and lists a container with none as not deployed', () => {
    expect(model.byId.get('application.applicationcomponent.orders')!.instanceCount).toBe(3);
    expect(model.byId.get('application.applicationcomponent.auth')!.instanceCount).toBe(2);
    expect(model.notDeployed.map((e) => e.name)).toEqual(['Reports']);
  });

  it('reads connects as an undirected node arrow and uses as an instance arrow', () => {
    const connects = model.arrows.filter((a) => a.relation === 'connects');
    expect(connects).toHaveLength(1);
    expect(connects[0]).toMatchObject({ sourceId: 'technology.node.load-balancer', targetId: 'technology.node.vm-a', labels: ['connects'] });
    const uses = model.arrows.filter((a) => a.relation === 'uses');
    expect(uses).toHaveLength(3);
    expect(uses.every((a) => a.sourceId.includes('@') && a.targetId.includes('@') && a.labels[0] === 'uses')).toBe(true);
  });

  it('carries what the mapping left open as issues, and counts what no rule placed', () => {
    expect(model.issues.join(' ')).toMatch(/Unassigned/);
    expect(model.unplaced.total).toBe(1);
  });

  it('is empty when the model has no deployment node', () => {
    const answer = recordedAnswer();
    answer.elements = answer.elements.filter((e) => e.kind === 'container');
    answer.rootIds = [];
    answer.relationships = [];
    expect(deploymentFromMapped(answer, recordedModel()).environments).toEqual([]);
    expect(buildDeploymentView(deploymentFromMapped(answer), null)).toBeNull();
  });

  it('reads an older answer with no rootIds from the environments it holds', () => {
    const answer = recordedAnswer();
    delete answer.rootIds;
    expect(deploymentFromMapped(answer).environments).toHaveLength(3);
  });
});

describe('deployment view', () => {
  it('draws the environment its boxes sit in, parents before children', () => {
    expect(view.environment.id).toBe(production);
    const ids = view.items.map((i) => i.id);
    expect(ids).not.toContain('technology.node.staging-box');
    expect(ids).not.toContain('technology.node.lab-box');
    expect(ids).not.toContain('application.applicationcomponent.orders'); // a container is never drawn
    for (const item of view.items) {
      if (item.parentId !== production) expect(ids.indexOf(item.parentId)).toBeLessThan(ids.indexOf(item.id));
    }
  });

  it('makes a group of a node that holds boxes, a card of one that holds none', () => {
    const byId = new Map(view.items.map((i) => [i.id, i]));
    expect(byId.get('technology.node.prod-cluster')).toMatchObject({ isGroup: true, childCount: 3, depth: 0 });
    expect(byId.get('technology.node.vm-c')).toMatchObject({ isGroup: true, depth: 1 });
    expect(byId.get('technology.node.load-balancer')).toMatchObject({ isGroup: false, depth: 0 });
    expect(byId.get('application.applicationcomponent.orders@technology.node.vm-a')).toMatchObject({ isGroup: false, depth: 2 });
  });

  it('draws one instance of a container per host', () => {
    const orders = view.items.filter((i) => i.element.instanceOf === 'application.applicationcomponent.orders');
    expect(orders.map((i) => i.parentId).sort()).toEqual(['technology.node.vm-a', 'technology.node.vm-b', 'technology.node.vm-c']);
  });

  it('keeps only the arrows whose ends are drawn here', () => {
    const staging = buildDeploymentView(model, 'environment:staging')!;
    expect(staging.arrows).toEqual([]);
    expect(view.arrows).toHaveLength(4);
  });

  it('falls back to the first environment for an unknown one', () => {
    expect(resolveEnvironment(model, 'environment:nope')!.id).toBe(production);
    expect(resolveEnvironment(model, null)!.id).toBe(production);
  });

  it('puts a node with no environment in Unassigned, and titles a group with its kind and zone', () => {
    const unassigned = buildDeploymentView(model, 'environment:unassigned')!;
    expect(unassigned.items.map((i) => i.element.name)).toEqual(['Lab Box']);
    expect(deploymentTitle(model.byId.get('technology.node.prod-cluster')!)).toBe('Prod Cluster [Deployment node: eu-west-1]');
  });
});

describe('deployment layout', () => {
  const layout = layoutDeploymentView(view);

  it('nests every box in its group, inside the environment, with no two cards overlapping', () => {
    const env = layout.groups.get(production)!;
    for (const item of view.items) {
      const own = item.isGroup ? layout.groups.get(item.id) : layout.boxes.get(item.id);
      expect(own, item.id).toBeDefined();
      expect(inside(own!, layout.groups.get(item.parentId)!), item.id).toBe(true);
      expect(inside(own!, env)).toBe(true);
    }
    for (const card of view.items.filter((i) => !i.isGroup)) {
      expect(layout.boxes.get(card.id)).toMatchObject({ width: DEPLOYMENT_CARD.width, height: DEPLOYMENT_CARD.height });
    }
    const cards = [...layout.boxes.values()];
    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        const [a, b] = [cards[i], cards[j]];
        expect(a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height).toBe(false);
      }
    }
  });

  it('routes every arrow, including the ones that end in a group', () => {
    expect(layout.edges.map((e) => e.id).sort()).toEqual(view.arrows.map((a) => a.id).sort());
    for (const edge of layout.edges) expect(edge.points.length).toBeGreaterThanOrEqual(2);
  });

  it('is the graph the canvas draws: the environment as the root group, groups with titles', () => {
    const { nodes, edges } = deploymentGraph(view);
    expect(nodes[0]).toMatchObject({ id: production, label: 'production [Deployment environment]' });
    expect(nodes.find((n) => n.id === 'technology.node.vm-a')).toMatchObject({ parentId: 'technology.node.prod-cluster', label: 'VM A [Deployment node]' });
    expect(edges).toHaveLength(view.arrows.length);
  });
});

describe('deployment export', () => {
  const layout = layoutDeploymentView(view);

  it('names the file after the environment', () => {
    expect(deploymentFileName(view, 'svg')).toBe('deployment-production.svg');
    expect(deploymentFileName(view, 'structurizr')).toBe('deployment-production.dsl');
    expect(deploymentFileName(view, 'plantuml')).toBe('deployment-production.puml');
  });

  it('draws an SVG with a group per nesting node, a card per box and an arrowhead only on instance arrows', () => {
    const svg = toDeploymentSvg(view, layout);
    expect(svg.startsWith('<svg')).toBe(true);
    expect((svg.match(/data-deployment="group"/g) ?? []).length).toBe(layout.groups.size);
    expect((svg.match(/data-deployment="card"/g) ?? []).length).toBe(view.items.filter((i) => !i.isGroup).length);
    expect((svg.match(/marker-end/g) ?? []).length).toBe(view.arrows.filter((a) => a.relation === 'uses').length);
    expect(svg).toContain('Deployment diagram of the production environment');
  });

  it('writes a Structurizr workspace: containers in a system, nodes nested, an instance per host', () => {
    const dsl = toDeploymentStructurizr(view, model);
    expect(dsl).toContain('deploymentEnvironment "production" {');
    expect(dsl).toContain('deploymentNode "Prod Cluster"');
    expect(dsl).toContain('infrastructureNode "Load Balancer"');
    expect((dsl.match(/containerInstance/g) ?? []).length).toBe(view.items.filter((i) => i.element.kind === 'container-instance').length);
    expect(dsl).toMatch(/container "Orders"/);
    expect(dsl).not.toMatch(/container "Reports"/);
    expect(dsl).toMatch(/-> \w+ "connects"/);
    expect(dsl).toMatch(/deployment \w+ "production"/);
    // Braces balance.
    expect((dsl.match(/{/g) ?? []).length).toBe((dsl.match(/}/g) ?? []).length);
  });

  it('writes C4-PlantUML: the deployment include, nested nodes, an arrow per drawn arrow', () => {
    const puml = toDeploymentPlantUml(view);
    expect(puml).toContain('C4_Deployment.puml');
    expect(puml).toContain('Deployment_Node(');
    expect((puml.match(/^\s*Container\(/gm) ?? []).length).toBe(view.items.filter((i) => i.element.kind === 'container-instance').length);
    expect((puml.match(/^(Rel|BiRel)\(/gm) ?? []).length).toBe(view.arrows.length);
    expect((puml.match(/{/g) ?? []).length).toBe((puml.match(/}/g) ?? []).length);
  });
});
