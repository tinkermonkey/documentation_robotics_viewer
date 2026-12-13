/**
 * dynamicModel — a DR model read as C4 Dynamic scenarios: one scenario per
 * navigation flow, the people, containers and external systems taking part in
 * it, and its numbered interactions in order. Pure: a mapped graph in,
 * `DynamicModel` out.
 *
 * The reading is the dr CLI's: the `c4-dynamic` spec mapping (rules as data in
 * documentation_robotics' `spec/mappings/c4-dynamic`), applied by the CLI's
 * engine, whose `sequences` rule kind makes one scenario of each flow. This
 * module only adapts the answer to what the diagram draws, as `c4Model.ts` does
 * for `c4`; the viewer holds no Dynamic rule.
 *
 * What the answer carries:
 *  - `elements`: the same elements the `c4` mapping gives, under the same ids
 *    (a participant is the Container diagram's box of that id).
 *  - `sequences[]`: id, name, `participants` (element ids, order of first
 *    appearance), `steps` (`sequence` is the gap-free number to print,
 *    `sourceId` / `targetId` element ids, `label`) and `issues` (a stand-in
 *    User, a stand-in container, interactions inside one container that are
 *    not drawn, a flow with no steps).
 *  - Two steps between the same pair are two steps: each is its own arrow.
 *
 * Nothing from the wire is trusted past its shape: a scenario or a step that
 * isn't well formed is left out and counted (`unreadable`), never drawn half.
 */

import type { ModelDerived } from '../useModel';
import type { MappedGraph } from '../mapping/mappedGraph';
import { buildModelIndex } from '../modelGraph';
import { c4FromMapped, sourceOf, type C4Element, type C4Model, type C4Source } from './c4Model';

export interface DynamicStep {
  /** `step:<sequence>`: unique within the scenario, so two steps on one pair are two arrows. */
  id: string;
  /** The number printed on the arrow. */
  sequence: number;
  sourceId: string;
  targetId: string;
  /** The mapping's text, whole. */
  label: string;
  /** What the arrow carries: the label's first clause, cut short. */
  shortLabel: string;
  /** The flow step's dotted id, when the answer names it. */
  stepId?: string;
  /** The interaction rule that made it (`interaction.opens-view`, `interaction.calls-service`). */
  rule?: string;
  linkIds: string[];
}

export interface DynamicScenario {
  /** The flow's dotted id. */
  id: string;
  name: string;
  description?: string;
  /** The model elements behind it (the flow). */
  sources: C4Source[];
  /** Element ids in order of first appearance. */
  participants: string[];
  steps: DynamicStep[];
  /** What the mapping left open or did not draw. */
  issues: string[];
}

export interface DynamicModel {
  scenarios: DynamicScenario[];
  /** The mapped elements, adapted as the Container diagram adapts them. */
  c4: C4Model;
  /** The graph's own issues (a placement the model left open). */
  issues: string[];
  /** What the answer held that could not be read, counted. */
  unreadable: { scenarios: number; steps: number };
}

const EMPTY_MODEL: Pick<ModelDerived, 'nodes' | 'links'> = { nodes: [], links: [] };

const isObject = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
const strings = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []);

/** The longest an arrow's own text runs before it is cut. */
export const STEP_LABEL_MAX = 56;

/**
 * An arrow's text from the mapping's label. The CLI writes a flow step's whole description ("Third step: the
 * Deployment level draws one environment at a time …"): the ordinal prefix goes (the number is printed beside
 * it), the first clause stays, cut at `STEP_LABEL_MAX` on a word. The whole text is in the details and the list.
 */
export function shortStepLabel(label: string): string {
  let text = label.replace(/\s+/g, ' ').trim();
  // "First step: …", "Third step, from inside the shell: …", "Last step of the link flow: …"
  text = text.replace(/^(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|next|last|final|\d+(?:st|nd|rd|th))\s+step\b[^:.]{0,48}:\s*/i, '');
  const clause = text.search(/[.;:](\s|$)/);
  if (clause > 0) text = text.slice(0, clause);
  if (text.length > STEP_LABEL_MAX) {
    const cut = text.lastIndexOf(' ', STEP_LABEL_MAX - 1);
    text = `${text.slice(0, cut > STEP_LABEL_MAX / 2 ? cut : STEP_LABEL_MAX - 1).replace(/[\s,]+$/, '')}…`;
  }
  return text ? text[0].toUpperCase() + text.slice(1) : label.trim();
}

/** The scenarios of a mapped graph. `model` is the one the graph was read from (it names each source). */
export function dynamicFromMapped(graph: MappedGraph, model: Pick<ModelDerived, 'nodes' | 'links'> = EMPTY_MODEL): DynamicModel {
  const c4 = c4FromMapped(graph, model);
  const { byUuid } = buildModelIndex(model as ModelDerived);
  const unreadable = { scenarios: 0, steps: 0 };
  const scenarios: DynamicScenario[] = [];
  const seen = new Set<string>();

  const raw: unknown = graph.sequences;
  for (const entry of Array.isArray(raw) ? raw : []) {
    if (!isObject(entry) || typeof entry.id !== 'string' || typeof entry.name !== 'string' || !Array.isArray(entry.steps) || seen.has(entry.id)) {
      unreadable.scenarios += 1;
      continue;
    }
    seen.add(entry.id);
    const steps: DynamicStep[] = [];
    const numbered = new Set<number>();
    for (const s of entry.steps) {
      if (
        !isObject(s) ||
        typeof s.sequence !== 'number' ||
        !Number.isFinite(s.sequence) ||
        typeof s.sourceId !== 'string' ||
        typeof s.targetId !== 'string' ||
        !c4.byId.has(s.sourceId) ||
        !c4.byId.has(s.targetId) ||
        numbered.has(s.sequence) // the CLI numbers steps gap-free: a repeat would draw two arrows as one
      ) {
        unreadable.steps += 1;
        continue;
      }
      numbered.add(s.sequence);
      const label = typeof s.label === 'string' ? s.label : '';
      steps.push({
        id: `step:${s.sequence}`,
        sequence: s.sequence,
        sourceId: s.sourceId,
        targetId: s.targetId,
        label,
        shortLabel: shortStepLabel(label),
        ...(typeof s.stepId === 'string' ? { stepId: s.stepId } : {}),
        ...(typeof s.rule === 'string' ? { rule: s.rule } : {}),
        linkIds: strings(s.linkIds),
      });
    }
    steps.sort((a, b) => a.sequence - b.sequence);
    // A participant is a known element, in the answer's order; one only a step names joins at the end.
    const participants = [...new Set([...strings(entry.participants), ...steps.flatMap((s) => [s.sourceId, s.targetId])])].filter((id) => c4.byId.has(id));
    scenarios.push({
      id: entry.id,
      name: entry.name,
      ...(typeof entry.description === 'string' && entry.description ? { description: entry.description } : {}),
      sources: strings(entry.sources).map((id) => sourceOf(id, byUuid.get(id))),
      participants,
      steps,
      issues: strings(entry.issues),
    });
  }

  return { scenarios, c4, issues: [...c4.issues], unreadable };
}

/** What is drawn while the mapped graph is on its way: nothing. */
export const EMPTY_DYNAMIC_MODEL: DynamicModel = dynamicFromMapped({
  mapping: 'c4-dynamic',
  rootId: null,
  elements: [],
  relationships: [],
  elementOf: {},
  anchorsOf: {},
  unplaced: { total: 0, byType: {} },
  unresolvedLinks: [],
  fired: {},
  issues: [],
  specVersion: null,
  sourceIssues: [],
  sequences: [],
});

/** True when the model holds no scenario (no navigation flow reads as one). */
export const isEmptyDynamic = (model: DynamicModel): boolean => model.scenarios.length === 0;

/** The element a participant id names. */
export const participantOf = (model: DynamicModel, id: string): C4Element | undefined => model.c4.byId.get(id);
