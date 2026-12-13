/**
 * The dr CLI's `c4-dynamic` mapping, replayed. The viewer holds no Dynamic rule: the answer is the CLI's engine's,
 * recorded from a scratch `dr serve` over this repo's own model (CLI 0.17.0) and cut to three navigation flows
 * with the model elements they cite (`tests/fixtures/README.md` says how). `recordedAnswer()` returns copies, so a
 * test can change one to make a variant.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { ModelDerived } from '@/apps/embedded/data/useModel';
import type { MappedGraph } from '@/apps/embedded/data/mapping/mappedGraph';
import { dynamicFromMapped, type DynamicModel } from '@/apps/embedded/data/c4/dynamicModel';

interface Recording {
  recordedWith: { cli: string; specVersion: string };
  model: Pick<ModelDerived, 'nodes' | 'links'>;
  answer: MappedGraph;
}

const recording: Recording = JSON.parse(readFileSync(path.join(__dirname, '../fixtures/c4-dynamic-mapping.json'), 'utf8'));

export const recordedModel = (): Pick<ModelDerived, 'nodes' | 'links'> => structuredClone(recording.model);
export const recordedAnswer = (): MappedGraph => structuredClone(recording.answer);
export const recordedDynamic = (): DynamicModel => dynamicFromMapped(recordedAnswer(), recordedModel());

/** The recorded flows, in the answer's order. */
export const FLOW = {
  explore: 'navigation.navigationflow.explore-the-model-flow',
  pickCheckout: 'navigation.navigationflow.pick-a-checkout-flow',
  askDrBot: 'navigation.navigationflow.ask-dr-bot-flow',
} as const;
export const VIEWER = 'ux.uxapplication.embedded-architecture-viewer';
