/**
 * The Dynamic diagram's data: the recorded `c4-dynamic` answer (three navigation flows, a person opening views in
 * one container) adapted, turned into a view and laid out. The rules are the CLI's; these tests hold the viewer to
 * presenting them: scenarios, numbered steps in order, an external system at the end of a call, issues kept, a
 * scenario with no steps, a malformed answer never drawn half.
 */
import { describe, it, expect } from 'vitest';
import { FLOW, VIEWER, recordedAnswer, recordedDynamic, recordedModel } from '../../helpers/dynamicMapped';
import { dynamicFromMapped, isEmptyDynamic, shortStepLabel, STEP_LABEL_MAX, EMPTY_DYNAMIC_MODEL } from '@/apps/embedded/data/c4/dynamicModel';
import { buildDynamicView, dynamicArrowLabel, dynamicKindLine, resolveScenario, stepCountLabel } from '@/apps/embedded/data/c4/dynamicViews';
import { DYNAMIC_EXTENT_ID, DYNAMIC_LANE_PITCH, dynamicGraph, layoutDynamicView, routePath } from '@/apps/embedded/data/c4/dynamicLayout';
import type { MappedElement, MappedSequence } from '@/apps/embedded/data/mapping/mappedGraph';

const model = recordedDynamic();

/** The recorded answer with an external system, and a scenario that calls it twice, once back. */
function withExternalSystem() {
  const answer = recordedAnswer();
  const payments = { id: 'external:payments', kind: 'external-system', name: 'Payments', parentId: null, sources: [], folded: {} } as unknown as MappedElement;
  answer.elements.push(payments);
  const step = (sequence: number, sourceId: string, targetId: string, label: string) => ({
    sequence,
    sourceId,
    targetId,
    label,
    rule: 'interaction.calls-service',
    linkIds: [],
  });
  const scenario: MappedSequence = {
    id: 'navigation.navigationflow.pay-flow',
    name: 'Pay Flow',
    rule: 'sequence.navigation-flow',
    sources: [],
    participants: ['person:user', VIEWER, 'external:payments'],
    steps: [
      step(1, 'person:user', VIEWER, 'Opens the checkout'),
      step(2, VIEWER, 'external:payments', 'Charges the card'),
      step(3, VIEWER, 'external:payments', 'Reads the receipt'),
      step(4, 'external:payments', VIEWER, 'Confirms'),
    ],
    issues: [],
  };
  answer.sequences = [...(answer.sequences ?? []), scenario];
  return dynamicFromMapped(answer, recordedModel());
}

describe('dynamic model', () => {
  it('reads each sequence as a scenario, in the answer’s order', () => {
    expect(model.scenarios.map((s) => s.id)).toEqual([FLOW.explore, FLOW.pickCheckout, FLOW.askDrBot]);
    expect(model.unreadable).toEqual({ scenarios: 0, steps: 0 });
    expect(isEmptyDynamic(model)).toBe(false);
  });

  it('numbers a scenario’s steps in order, each between two known elements', () => {
    const explore = model.scenarios[0];
    expect(explore.steps.map((s) => s.sequence)).toEqual([1, 2, 3, 4, 5]);
    for (const step of explore.steps) {
      expect(model.c4.byId.has(step.sourceId)).toBe(true);
      expect(model.c4.byId.has(step.targetId)).toBe(true);
      expect(step.rule).toBe('interaction.opens-view');
      expect(step.stepId).toMatch(/^navigation\.flowstep\./);
    }
    expect(explore.participants).toEqual(['person:user', VIEWER]);
  });

  it('keeps the mapping’s issues with the scenario, and names the flow’s model element', () => {
    const [explore] = model.scenarios;
    expect(explore.issues.join(' ')).toMatch(/stand-in User/);
    expect(explore.sources).toHaveLength(1);
    expect(explore.sources[0]).toMatchObject({ name: 'Explore the Model Flow', layerId: 'navigation' });
  });

  it('cuts an arrow’s text from the step’s whole description: no ordinal, the first clause, one line', () => {
    expect(shortStepLabel('First step: the checkout shell opens the Model view (model/graph); the first layer is selected.')).toBe(
      'The checkout shell opens the Model view (model/graph)',
    );
    expect(shortStepLabel('Third step, from inside the shell: the Inspector opens beside the graph. Then more.')).toBe('The Inspector opens beside the graph');
    expect(shortStepLabel('Opens the checkout')).toBe('Opens the checkout');
    // Only an ordinal prefix goes: a label that happens to name a step keeps its words.
    expect(shortStepLabel('Open the step editor: then save')).toBe('Open the step editor');
    const long = shortStepLabel(`Last step: ${'word '.repeat(40)}`);
    expect(long.length).toBeLessThanOrEqual(STEP_LABEL_MAX);
    expect(long.endsWith('…')).toBe(true);
    // The whole text stays on the step.
    expect(model.scenarios[0].steps[0].label).toMatch(/^First step:/);
  });

  it('leaves out, and counts, what is not well formed instead of drawing it half', () => {
    const answer = recordedAnswer();
    const good = answer.sequences![0];
    answer.sequences = [
      good,
      { ...good, id: good.id }, // a repeated id
      { id: 'x' } as unknown as MappedSequence, // no name or steps
      { ...good, id: 'bad-steps', name: 'Bad', steps: [good.steps[0], { sequence: 'two' }, { ...good.steps[1], targetId: 'nowhere' }] } as unknown as MappedSequence,
    ];
    const read = dynamicFromMapped(answer, recordedModel());
    expect(read.scenarios.map((s) => s.id)).toEqual([good.id, 'bad-steps']);
    expect(read.scenarios[1].steps).toHaveLength(1);
    expect(read.unreadable).toEqual({ scenarios: 2, steps: 2 });
  });

  it('counts a repeated step number as unreadable: two arrows must never be drawn as one', () => {
    const answer = recordedAnswer();
    const good = answer.sequences![0];
    answer.sequences = [{ ...good, steps: [good.steps[0], { ...good.steps[1], sequence: good.steps[0].sequence }, good.steps[2]] }];
    const read = dynamicFromMapped(answer, recordedModel());
    expect(read.scenarios[0].steps.map((s) => s.sequence)).toEqual([good.steps[0].sequence, good.steps[2].sequence]);
    expect(read.unreadable.steps).toBe(1);
  });

  it('is empty for an answer with no sequences (a model with no flows), and for the loading placeholder', () => {
    const answer = recordedAnswer();
    answer.sequences = [];
    expect(isEmptyDynamic(dynamicFromMapped(answer, recordedModel()))).toBe(true);
    delete answer.sequences;
    expect(isEmptyDynamic(dynamicFromMapped(answer, recordedModel()))).toBe(true);
    expect(isEmptyDynamic(EMPTY_DYNAMIC_MODEL)).toBe(true);
  });
});

describe('dynamic view', () => {
  it('draws a scenario’s participants in the order it names them, and each step once, numbered', () => {
    const view = buildDynamicView(model, FLOW.explore)!;
    expect(view.participants.map((p) => p.id)).toEqual(['person:user', VIEWER]);
    expect(view.arrows.map((a) => a.id)).toEqual(['step:1', 'step:2', 'step:3', 'step:4', 'step:5']);
    expect(view.participants[0]).toMatchObject({ outgoing: [1, 2, 3, 4, 5], incoming: [] });
    expect(view.participants[1]).toMatchObject({ outgoing: [], incoming: [1, 2, 3, 4, 5] });
    // The step's own description runs on: the arrow carries its first words, cut on a word.
    expect(dynamicArrowLabel(view.arrows[0])).toMatch(/^1\. The checkout shell opens the Model view \(model\/graph\).*…$/);
    expect(dynamicKindLine(view.participants[1].element)).toMatch(/^Container/);
    expect(stepCountLabel(1)).toBe('1 step');
    expect(stepCountLabel(5)).toBe('5 steps');
  });

  it('opens on the first scenario when none is named, or the one named is unknown', () => {
    expect(resolveScenario(model, null)!.id).toBe(FLOW.explore);
    expect(resolveScenario(model, 'nope')!.id).toBe(FLOW.explore);
    expect(resolveScenario(model, FLOW.askDrBot)!.id).toBe(FLOW.askDrBot);
    expect(buildDynamicView(EMPTY_DYNAMIC_MODEL, null)).toBeNull();
  });

  it('draws a call that ends at an external system, and two steps on one pair as two arrows', () => {
    const read = withExternalSystem();
    const view = buildDynamicView(read, 'navigation.navigationflow.pay-flow')!;
    expect(view.participants.map((p) => [p.id, p.element.kind])).toEqual([
      ['person:user', 'person'],
      [VIEWER, 'container'],
      ['external:payments', 'external-system'],
    ]);
    const onPair = view.arrows.filter((a) => a.sourceId === VIEWER && a.targetId === 'external:payments');
    expect(onPair.map((a) => a.sequence)).toEqual([2, 3]);
    expect(new Set(view.arrows.map((a) => a.id)).size).toBe(4);
    expect(view.participants[2]).toMatchObject({ outgoing: [4], incoming: [2, 3] });
  });

  it('keeps a scenario with no steps, drawing nothing but its notice', () => {
    const answer = recordedAnswer();
    answer.sequences = [{ id: 'navigation.navigationflow.empty-flow', name: 'Empty Flow', rule: 'sequence.navigation-flow', sources: [], participants: [], steps: [], issues: ['this flow has no steps'] }];
    const read = dynamicFromMapped(answer, recordedModel());
    const view = buildDynamicView(read, null)!;
    expect(view.arrows).toEqual([]);
    expect(view.participants).toEqual([]);
    expect(view.scenario.issues).toEqual(['this flow has no steps']);
  });
});

describe('dynamic layout', () => {
  const view = buildDynamicView(model, FLOW.explore)!;
  const layout = layoutDynamicView(view);

  it('puts the participants in a row and every arrow on its own lane under it', () => {
    const [a, b] = view.participants.map((p) => layout.boxes.get(p.id)!);
    expect(a.y).toBe(b.y);
    expect(b.x).toBeGreaterThan(a.x + a.width);
    const lanes = view.arrows.map((arrow) => layout.edges.find((e) => e.id === arrow.id)!.points[1].y);
    expect(lanes.every((y) => y > a.y + a.height)).toBe(true);
    expect(lanes.slice(1).map((y, i) => y - lanes[i])).toEqual(lanes.slice(1).map(() => DYNAMIC_LANE_PITCH));
  });

  it('leaves and arrives on the cards’ bottom edges, each arrow at its own port, so parallel arrows never overlap', () => {
    const [a, b] = view.participants.map((p) => layout.boxes.get(p.id)!);
    const bottom = a.y + a.height;
    const starts = new Set<number>();
    for (const edge of layout.edges) {
      const [from, , , to] = edge.points;
      expect(from.y).toBe(bottom);
      expect(to.y).toBe(bottom);
      expect(from.x).toBeGreaterThanOrEqual(a.x);
      expect(from.x).toBeLessThanOrEqual(a.x + a.width);
      expect(to.x).toBeGreaterThanOrEqual(b.x);
      expect(to.x).toBeLessThanOrEqual(b.x + b.width);
      starts.add(from.x);
    }
    expect(starts.size).toBe(view.arrows.length);
  });

  it('keeps every label inside the page, and the page around every box and lane', () => {
    for (const edge of layout.edges) {
      expect(edge.label!.x).toBeGreaterThanOrEqual(0);
      expect(edge.label!.x + edge.label!.width).toBeLessThanOrEqual(layout.width);
      expect(edge.label!.y + edge.label!.height).toBeLessThanOrEqual(layout.height);
    }
    for (const box of layout.boxes.values()) expect(box.x + box.width).toBeLessThanOrEqual(layout.width);
  });

  it('gives the canvas the cards, an invisible extent that keeps the lanes in its fit, and an edge per step', () => {
    const { nodes, edges } = dynamicGraph(view, layout);
    expect(nodes.map((n) => n.id)).toEqual(['person:user', VIEWER, DYNAMIC_EXTENT_ID]);
    expect(edges.map((e) => e.id)).toEqual(['step:1', 'step:2', 'step:3', 'step:4', 'step:5']);
    const extent = nodes.find((n) => n.id === DYNAMIC_EXTENT_ID)!;
    expect(extent.y).toBeGreaterThan(layout.boxes.get(VIEWER)!.y + layout.boxes.get(VIEWER)!.height);
    expect(routePath(layout.edges[0].points)).toMatch(/^M [\d.]+ [\d.]+ L [\d.]+ [\d.]+ L [\d.]+ [\d.]+ L [\d.]+ [\d.]+$/);
  });

  it('lays a step that comes back (right to left) out on the other side of its card', () => {
    const read = withExternalSystem();
    const v = buildDynamicView(read, 'navigation.navigationflow.pay-flow')!;
    const l = layoutDynamicView(v);
    const back = l.edges.find((e) => e.id === 'step:4')!;
    expect(back.points[3].x).toBeLessThan(back.points[0].x);
    // Four steps, four lanes, none shared.
    expect(new Set(l.edges.map((e) => e.points[1].y)).size).toBe(4);
  });
});
