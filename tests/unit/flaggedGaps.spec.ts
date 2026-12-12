/**
 * flaggedGaps — an element's flagged accepted gaps: which entries count, and when a link clears one (#694).
 */
import { describe, it, expect } from 'vitest';
import { describeGap, flaggedGapsOf, openFlaggedGaps } from '@/apps/embedded/data/flaggedGaps';
import { buildModelIndex } from '@/apps/embedded/data/modelGraph';
import type { ModelDerived, ModelNode } from '@/apps/embedded/data/useModel';

const entry = (over: Record<string, unknown> = {}) => ({
  direction: 'outgoing',
  predicate: 'serves',
  other_spec_node_id: 'business.businessservice',
  reason: 'The loader serves a service nobody modelled yet',
  decided_by: 'agent',
  decided_at: '2026-12-01T10:00:00Z',
  changeset: 'cs-1',
  disposition: 'flagged',
  ...over,
});

const svc = (accepted_gaps?: unknown): ModelNode => ({
  id: 'svc', spec_node_id: 'application.applicationservice', type: 'applicationservice',
  layer_id: 'application', name: 'Loader', ...(accepted_gaps ? { accepted_gaps } : {}),
});
const biz: ModelNode = {
  id: 'biz', spec_node_id: 'business.businessservice', type: 'businessservice', layer_id: 'business', name: 'Loading',
};
const other: ModelNode = {
  id: 'cap', spec_node_id: 'business.capability', type: 'capability', layer_id: 'business', name: 'Cap',
};

function model(nodes: ModelNode[], links: ModelDerived['links'] = []): ModelDerived {
  return { nodes, links, countsByLayer: {}, nodesByLayer: {}, relCount: links.length };
}

describe('flaggedGapsOf', () => {
  it('keeps flagged entries and reads their fields', () => {
    expect(flaggedGapsOf(svc([entry()]))).toEqual([
      {
        direction: 'outgoing', predicate: 'serves', otherSpecNodeId: 'business.businessservice',
        reason: 'The loader serves a service nobody modelled yet', decidedBy: 'agent',
        decidedAt: '2026-12-01T10:00:00Z', changeset: 'cs-1',
      },
    ]);
  });

  it('leaves not-applicable entries alone, whether the disposition is named or absent', () => {
    expect(flaggedGapsOf(svc([entry({ disposition: 'not-applicable' }), entry({ disposition: undefined })]))).toEqual([]);
  });

  it('skips malformed entries and non-arrays', () => {
    expect(flaggedGapsOf(svc([entry({ direction: 'sideways' }), entry({ reason: '' }), null, 'x']))).toEqual([]);
    expect(flaggedGapsOf({ accepted_gaps: 'nope' })).toEqual([]);
    expect(flaggedGapsOf(null)).toEqual([]);
    expect(flaggedGapsOf(svc())).toEqual([]);
  });
});

describe('openFlaggedGaps', () => {
  it('is open while no link matches, with the reason', () => {
    const node = svc([entry()]);
    const m = model([node, biz]);
    expect(openFlaggedGaps(node, m, buildModelIndex(m)).map((g) => g.reason)).toEqual([
      'The loader serves a service nobody modelled yet',
    ]);
  });

  it('clears when the link appears', () => {
    const node = svc([entry()]);
    const links = [{ id: 'l', source: 'svc', target: 'biz', type: 'serves' }];
    const m = model([node, biz], links);
    expect(openFlaggedGaps(node, m, buildModelIndex(m))).toEqual([]);
  });

  it('stays open for a link of another predicate, another end type, or the wrong direction', () => {
    const node = svc([entry()]);
    for (const link of [
      { id: 'a', source: 'svc', target: 'biz', type: 'realizes' },
      { id: 'b', source: 'svc', target: 'cap', type: 'serves' },
      { id: 'c', source: 'biz', target: 'svc', type: 'serves' },
    ]) {
      const m = model([node, biz, other], [link]);
      expect(openFlaggedGaps(node, m, buildModelIndex(m))).toHaveLength(1);
    }
  });

  it('clears an incoming gap from a link into the element', () => {
    const node = svc([entry({ direction: 'incoming', predicate: 'serves', other_spec_node_id: 'business.businessservice' })]);
    const m = model([node, biz], [{ id: 'l', source: 'biz', target: 'svc', type: 'serves' }]);
    expect(openFlaggedGaps(node, m, buildModelIndex(m))).toEqual([]);
  });

  it('resolves link ends written as dotted ids', () => {
    const node = svc([entry()]);
    const m = model([node, biz], [{ id: 'l', source: 'application.applicationservice.loader', target: 'business.businessservice.loading', type: 'serves' }]);
    expect(openFlaggedGaps(node, m, buildModelIndex(m))).toEqual([]);
  });
});

describe('describeGap', () => {
  it('reads from the element outward or inward', () => {
    const [out] = flaggedGapsOf(svc([entry()]));
    expect(describeGap(out)).toBe('serves → business.businessservice');
    const [inc] = flaggedGapsOf(svc([entry({ direction: 'incoming' })]));
    expect(describeGap(inc)).toBe('business.businessservice → serves this');
  });
});
