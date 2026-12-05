/**
 * The dr CLI's `c4-deployment` mapping, replayed. The viewer holds no deployment rule: the answer is the
 * CLI's engine's, recorded from a scratch `dr serve` on a small model (`tests/fixtures/README.md` says how),
 * with the model it read. `recordedAnswer()` returns copies, so a test can change one to make a variant.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { ModelDerived } from '@/apps/embedded/data/useModel';
import type { MappedGraph } from '@/apps/embedded/data/mapping/mappedGraph';
import { deploymentFromMapped, type DeploymentModel } from '@/apps/embedded/data/c4/deploymentModel';

interface Recording {
  recordedWith: { cli: string; specVersion: string };
  model: Pick<ModelDerived, 'nodes' | 'links'>;
  answer: MappedGraph;
}

const recording: Recording = JSON.parse(readFileSync(path.join(__dirname, '../fixtures/c4-deployment-mapping.json'), 'utf8'));

export const recordedModel = (): Pick<ModelDerived, 'nodes' | 'links'> => structuredClone(recording.model);
export const recordedAnswer = (): MappedGraph => structuredClone(recording.answer);
export const recordedDeployment = (): DeploymentModel => deploymentFromMapped(recordedAnswer(), recordedModel());
