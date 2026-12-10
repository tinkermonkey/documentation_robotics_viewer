// @vitest-environment happy-dom
/**
 * coverage.spec.ts — what the spec allows between layers against what the model has (#718): the baseline from the
 * relationship schemas, a model link matched to its link type by both ends' node types and the predicate, the pair
 * states and the cross-layer totals.
 */
import { describe, it, expect } from 'vitest';
import { buildCoverage, hasBaseline, pairKey, pairState, parsePairKey, usedShare } from '@/apps/embedded/data/coverage';
import { buildModelIndex } from '@/apps/embedded/data/modelGraph';
import type { SpecPayload } from '@/apps/embedded/data/specGraph';
import type { ModelDerived, ModelLink, ModelNode } from '@/apps/embedded/data/useModel';
import specFixture from '../fixtures/spec.json';
import modelFixture from '../fixtures/model.json';

const node = (id: string, layer_id: string, type: string): ModelNode =>
  ({ id, spec_node_id: `${layer_id}.${type}`, type, layer_id, name: id, attributes: {} }) as unknown as ModelNode;
const link = (id: string, source: string, target: string, type: string): ModelLink => ({ id, source, target, type }) as ModelLink;
const derive = (nodes: ModelNode[], links: ModelLink[]): ModelDerived => ({ nodes, links, countsByLayer: {}, nodesByLayer: {}, relCount: links.length });

const rel = (source: string, predicate: string, destination: string) => {
  const [sl] = source.split('.');
  const [dl] = destination.split('.');
  return { id: `${source}.${predicate}.${destination}`, source_spec_node_id: source, source_layer: sl, destination_spec_node_id: destination, destination_layer: dl, predicate };
};

/** A spec with three cross-layer link types (two in testing → application) and one inside application. */
const spec = {
  schemas: {
    'testing.json': {
      layer: { id: 'testing' },
      relationshipSchemas: {
        a: rel('testing.testcase', 'tests', 'application.applicationservice'),
        b: rel('testing.testcase', 'covers', 'application.applicationservice'),
      },
    },
    'application.json': {
      layer: { id: 'application' },
      relationshipSchemas: {
        c: rel('application.applicationservice', 'serves', 'api.operation'),
        d: rel('application.applicationservice', 'uses', 'application.applicationcomponent'),
      },
    },
    'api.json': { layer: { id: 'api' }, relationshipSchemas: {} },
  },
} as unknown as SpecPayload;

const nodes = [node('t1', 'testing', 'testcase'), node('t2', 'testing', 'testcase'), node('s1', 'application', 'applicationservice'), node('c1', 'application', 'applicationcomponent'), node('o1', 'api', 'operation')];

describe('coverage', () => {
  it('reads the baseline from the relationship schemas: link types by layer pair', () => {
    const c = buildCoverage(spec, derive(nodes, []), buildModelIndex(derive(nodes, [])));
    expect(hasBaseline(spec)).toBe(true);
    expect(c.pairs.get('testing:application')!.allowed).toBe(2);
    expect(c.pairs.get('application:api')!.allowed).toBe(1);
    expect(c.pairs.get('application:application')!.allowed).toBe(1);
    expect(c.totals).toMatchObject({ typesAllowed: 3, typesUsed: 0, pairsAllowed: 2, pairsUsed: 0, links: 0 });
  });

  it('has no baseline when the spec sends no relationship schemas', () => {
    expect(hasBaseline({ schemas: {} } as SpecPayload)).toBe(false);
    expect(hasBaseline(undefined)).toBe(false);
  });

  it('puts a link on the link type of its two ends and its predicate, and counts the type used', () => {
    const links = [link('l1', 't1', 's1', 'tests'), link('l2', 't2', 's1', 'tests'), link('l3', 's1', 'o1', 'serves')];
    const model = derive(nodes, links);
    const c = buildCoverage(spec, model, buildModelIndex(model));
    const pair = c.pairs.get('testing:application')!;
    expect(pair).toMatchObject({ allowed: 2, used: 1, offSpec: 0 });
    expect(pair.links).toHaveLength(2);
    expect(pair.types.find((t) => t.predicate === 'tests')!.linkIds).toEqual(['l1', 'l2']);
    expect(pair.types.find((t) => t.predicate === 'covers')!.linkIds).toEqual([]);
    expect(usedShare(pair)).toBe(0.5);
    expect(pairState(pair)).toBe('partial');
    expect(pairState(c.pairs.get('application:api'))).toBe('full');
    expect(c.totals).toMatchObject({ typesAllowed: 3, typesUsed: 2, pairsAllowed: 2, pairsUsed: 2, links: 3, offSpec: 0 });
  });

  it('reads a link by its dotted-id ends too', () => {
    const named = [{ ...node('uuid-1', 'testing', 'testcase'), name: 'Login Works' }, node('s1', 'application', 'applicationservice')];
    const model = derive(named, [link('l1', 'testing.testcase.login-works', 's1', 'tests')]);
    const c = buildCoverage(spec, model, buildModelIndex(model));
    expect(c.pairs.get('testing:application')!.links[0]).toMatchObject({ sourceId: 'uuid-1', typeId: 'testing.testcase.tests.application.applicationservice' });
  });

  it('counts a link no link type allows as off-spec, and one in a pair the spec has nothing for as off-spec state', () => {
    const links = [link('l1', 't1', 's1', 'invented'), link('l2', 'o1', 't1', 'tests')];
    const model = derive(nodes, links);
    const c = buildCoverage(spec, model, buildModelIndex(model));
    expect(c.pairs.get('testing:application')).toMatchObject({ used: 0, offSpec: 1 });
    expect(pairState(c.pairs.get('testing:application'))).toBe('gap');
    expect(pairState(c.pairs.get('api:testing'))).toBe('off-spec');
    expect(c.totals).toMatchObject({ links: 2, offSpec: 2, typesUsed: 0 });
  });

  it('leaves the diagonal out of the totals and counts links with a missing end as unresolved', () => {
    const links = [link('l1', 's1', 'c1', 'uses'), link('l2', 's1', 'ghost', 'serves')];
    const model = derive(nodes, links);
    const c = buildCoverage(spec, model, buildModelIndex(model));
    expect(c.pairs.get('application:application')).toMatchObject({ allowed: 1, used: 1 });
    expect(c.totals).toMatchObject({ typesAllowed: 3, typesUsed: 0, links: 0 });
    expect(c.unresolved).toBe(1);
  });

  it('orders layers as the spec does and appends one it does not know', () => {
    const odd = [...nodes, node('x1', 'zzz', 'thing')];
    const model = derive(odd, [link('l1', 'x1', 's1', 'tests')]);
    const c = buildCoverage(spec, model, buildModelIndex(model));
    expect(c.layers.indexOf('motivation')).toBeLessThan(c.layers.indexOf('testing'));
    expect(c.layers[c.layers.length - 1]).toBe('zzz');
    expect(pairState(c.pairs.get('zzz:application'))).toBe('off-spec');
  });

  it('is consistent over the real fixtures: every matched link sits in a pair with that link type', () => {
    const model = derive((modelFixture as unknown as { nodes: ModelNode[] }).nodes, (modelFixture as unknown as { links: ModelLink[] }).links);
    const c = buildCoverage(specFixture as unknown as SpecPayload, model, buildModelIndex(model));
    let typed = 0;
    for (const pair of c.pairs.values()) {
      expect(pair.allowed).toBe(pair.types.length);
      expect(pair.used).toBeLessThanOrEqual(pair.allowed);
      typed += pair.links.filter((l) => l.typeId !== null).length;
      for (const l of pair.links.filter((x) => x.typeId !== null)) expect(pair.types.some((t) => t.id === l.typeId)).toBe(true);
    }
    expect(typed).toBeGreaterThan(0);
    expect(c.totals.typesAllowed).toBeGreaterThan(c.totals.typesUsed);
  });
});

describe('pair keys', () => {
  it('round-trips and refuses what is not one', () => {
    expect(parsePairKey(pairKey('data-model', 'api'))).toEqual({ source: 'data-model', target: 'api' });
    for (const bad of [null, undefined, '', 'api', ':api', 'api:', 'a:b:c']) expect(parsePairKey(bad)).toBeNull();
  });
});
