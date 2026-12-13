/**
 * The Dynamic diagram's export writers over the recorded `c4-dynamic` answer: the SVG drawn from the lane layout (a card per
 * participant, an arrow and its numbered label per step, the canvas's palette), the Structurizr `dynamic` view with ordered
 * relationships and the C4-PlantUML `C4_Dynamic` diagram with numbered `Rel`s.
 */
import { describe, it, expect } from 'vitest';
import { FLOW, VIEWER, recordedAnswer, recordedDynamic, recordedModel } from '../../helpers/dynamicMapped';
import { dynamicFromMapped } from '@/apps/embedded/data/c4/dynamicModel';
import { buildDynamicView, dynamicArrowLabel } from '@/apps/embedded/data/c4/dynamicViews';
import { layoutDynamicView } from '@/apps/embedded/data/c4/dynamicLayout';
import { dynamicExportTitle, dynamicFileName, toDynamicPlantUml, toDynamicStructurizr, toDynamicSvg } from '@/apps/embedded/data/c4/dynamicExport';
import { LIGHT_PALETTE } from '@/apps/embedded/data/c4/c4Export';
import type { MappedElement, MappedSequence } from '@/apps/embedded/data/mapping/mappedGraph';

const model = recordedDynamic();
const view = buildDynamicView(model, FLOW.explore)!;
const layout = layoutDynamicView(view);

/** The recorded answer plus an external system, and a scenario that calls it twice, once back, with a quote in a label and an issue. */
function withExternalSystem() {
  const answer = recordedAnswer();
  answer.elements.push({ id: 'external:payments', kind: 'external-system', name: 'Payments & "Co"', parentId: null, sources: [], folded: {} } as unknown as MappedElement);
  const step = (sequence: number, sourceId: string, targetId: string, label: string) => ({ sequence, sourceId, targetId, label, rule: 'interaction.calls-service', linkIds: [] });
  const scenario: MappedSequence = {
    id: 'navigation.navigationflow.pay-flow',
    name: 'Pay <Flow>',
    rule: 'sequence.navigation-flow',
    sources: [],
    participants: ['person:user', VIEWER, 'external:payments'],
    steps: [
      step(1, 'person:user', VIEWER, 'Opens the "checkout"'),
      step(2, VIEWER, 'external:payments', 'Charges the card'),
      step(3, VIEWER, 'external:payments', 'Charges the card'),
      step(4, 'external:payments', VIEWER, 'Confirms'),
    ],
    issues: ['A stand-in User was drawn:\n the flow names none.'],
  };
  answer.sequences = [...(answer.sequences ?? []), scenario];
  const withExternal = dynamicFromMapped(answer, recordedModel());
  const v = buildDynamicView(withExternal, scenario.id)!;
  return { model: withExternal, view: v, layout: layoutDynamicView(v) };
}
const pay = withExternalSystem();

const count = (text: string, pattern: RegExp) => (text.match(pattern) ?? []).length;

describe('dynamicExport: names', () => {
  it('names a file after the scenario', () => {
    expect(dynamicFileName(view, 'svg')).toBe(`dynamic-${view.scenario.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.svg`);
    expect(dynamicFileName(pay.view, 'png')).toBe('dynamic-pay-flow.png');
    expect(dynamicFileName(pay.view, 'structurizr')).toBe('dynamic-pay-flow.dsl');
    expect(dynamicFileName(pay.view, 'plantuml')).toBe('dynamic-pay-flow.puml');
    expect(dynamicExportTitle(pay.view)).toBe('Dynamic diagram of Pay <Flow>');
  });
});

describe('dynamicExport: SVG', () => {
  const svg = toDynamicSvg(view, layout);

  it('draws a card per participant and an arrow with its numbered label per step, nothing more', () => {
    expect(svg.startsWith('<svg xmlns=')).toBe(true);
    expect(count(svg, /data-c4="card"/g)).toBe(view.participants.length);
    expect(count(svg, /data-dynamic="edge"/g)).toBe(view.arrows.length);
    for (const step of view.arrows) {
      expect(svg).toContain(`data-sequence="${step.sequence}"`);
      // the arrow's own group holds its label, which opens with the step's number
      expect(svg).toMatch(new RegExp(`data-sequence="${step.sequence}"[\\s\\S]*?<tspan[^>]*>${step.sequence}\\. `));
      expect(dynamicArrowLabel(step)).toMatch(new RegExp(`^${step.sequence}\\. `));
    }
    for (const p of view.participants) expect(svg).toContain(`data-c4-id="${p.id}"`);
    expect(svg).toContain(dynamicExportTitle(view));
  });

  it('is sized to the layout and its margin', () => {
    expect(svg).toContain(`width="${Math.ceil(layout.width + 48)}"`);
    expect(svg).toContain(`height="${Math.ceil(layout.height + 48)}"`);
  });

  it('takes the canvas’s palette: a dark canvas exports dark', () => {
    expect(svg).toContain(`fill="${LIGHT_PALETTE['--canvas-bg']}"`);
    const dark = toDynamicSvg(view, layout, { ...LIGHT_PALETTE, '--canvas-bg': '#0b1220', '--canvas-card': '#1e293b' });
    expect(dark).toContain('fill="#0b1220"');
    expect(dark).toContain('fill="#1e293b"');
    expect(dark).not.toContain(`<rect x="-24" y="-24" width="${Math.ceil(layout.width + 48)}" height="${Math.ceil(layout.height + 48)}" fill="#ffffff"`);
  });

  it('escapes the text it draws, and carries the scenario’s issues as its description', () => {
    const text = toDynamicSvg(pay.view, pay.layout);
    expect(text).toContain('Pay &lt;Flow&gt;');
    expect(text).toContain('Payments &amp; &quot;Co&quot;');
    expect(text).not.toContain('Pay <Flow>');
    expect(text).toContain('<desc id="dyn-desc">A stand-in User was drawn: the flow names none.</desc>');
    expect(text).toContain('aria-describedby="dyn-desc"');
    // The recorded scenario has issues of its own; one with none has no description.
    expect(svg).toContain('<desc id="dyn-desc">');
    const clean = structuredClone(view);
    clean.scenario = { ...clean.scenario, issues: [] };
    expect(toDynamicSvg(clean, layout)).not.toContain('<desc');
  });

  it('draws two steps on one pair as two arrows on their own lanes', () => {
    const text = toDynamicSvg(pay.view, pay.layout);
    expect(count(text, /data-dynamic="edge"/g)).toBe(4);
    const lanes = [...text.matchAll(/<polyline points="([^"]+)"/g)].map((m) => m[1]);
    expect(new Set(lanes).size).toBe(4);
  });
});

describe('dynamicExport: Structurizr DSL', () => {
  it('writes the people, containers and external systems and one dynamic view with the steps in order', () => {
    const dsl = toDynamicStructurizr(pay.view, pay.model);
    expect(dsl).toContain('workspace "Pay <Flow>" "Dynamic diagram of Pay <Flow>" {');
    expect(dsl).toMatch(/= person "/);
    expect(dsl).toMatch(/= softwareSystem "Payments & 'Co'" "" "External"/);
    expect(dsl).toMatch(/= container "/);
    const view = dsl.slice(dsl.indexOf('views {'));
    // containers take part, so the view is scoped to the system that holds them: the identifier a software system declares
    const scope = view.match(/dynamic (\w+) "dynamic-pay-flow"/);
    expect(scope).not.toBeNull();
    expect(dsl).toContain(`${scope![1]} = softwareSystem "`);
    const steps = [...view.matchAll(/^ {6}(\d+): (\w+) -> (\w+) "(.*)"$/gm)];
    expect(steps.map((m) => Number(m[1]))).toEqual([1, 2, 3, 4]);
    expect(steps.map((m) => m[4])).toEqual(["Opens the 'checkout'", 'Charges the card', 'Charges the card', 'Confirms']);
    expect(view).toContain('autoLayout');
  });

  it('declares each distinct relationship once, before the view uses it', () => {
    const dsl = toDynamicStructurizr(pay.view, pay.model);
    const model = dsl.slice(0, dsl.indexOf('views {'));
    // Steps 2 and 3 are one relationship between the same pair with the same text.
    expect(count(model, /"Charges the card"/g)).toBe(1);
    expect(count(model, / -> /g)).toBe(3);
  });

  it('uses only relationships the model declares: every step of the view is one, with the same text', () => {
    const dsl = toDynamicStructurizr(pay.view, pay.model);
    const declared = new Set([...dsl.slice(0, dsl.indexOf('views {')).matchAll(/^ {4}(\w+) -> (\w+) (".*")$/gm)].map((m) => `${m[1]} ${m[2]} ${m[3]}`));
    const steps = [...dsl.slice(dsl.indexOf('views {')).matchAll(/^ {6}\d+: (\w+) -> (\w+) (".*")$/gm)];
    expect(steps).toHaveLength(pay.view.arrows.length);
    for (const m of steps) expect(declared.has(`${m[1]} ${m[2]} ${m[3]}`)).toBe(true);
  });

  it('scopes a scenario with no container to the enterprise (*)', () => {
    const noContainers = { ...pay.view, participants: pay.view.participants.filter((p) => p.element.kind !== 'container'), arrows: [] };
    expect(toDynamicStructurizr(noContainers, pay.model)).toMatch(/dynamic \* "dynamic-pay-flow"/);
  });

  it('declares two steps whose text differs only in quote marks or spacing as one relationship', () => {
    const [first] = pay.view.arrows;
    const arrows = [
      { ...first, sequence: 1, shortLabel: 'Opens "Model"' },
      { ...first, sequence: 2, shortLabel: "Opens   'Model'" },
    ];
    const dsl = toDynamicStructurizr({ ...pay.view, arrows }, pay.model);
    const model = dsl.slice(0, dsl.indexOf('views {'));
    expect(count(model, /"Opens 'Model'"/g)).toBe(1);
  });

  it('writes the system box taking part as a system of its own, never a relationship from a container to its parent', () => {
    const [first] = pay.view.arrows;
    const container = pay.view.participants.find((p) => p.element.kind === 'container')!;
    const platform = { id: 'platform', element: { ...container.element, id: 'platform', kind: 'system', name: 'Platform' } } as typeof container;
    const arrows = [{ ...first, sequence: 1, sourceId: container.id, targetId: 'platform', shortLabel: 'Calls' }];
    const withSystem = { ...pay.view, participants: [...pay.view.participants, platform], arrows };
    const dsl = toDynamicStructurizr(withSystem, pay.model);
    expect(dsl).toMatch(/^ {4}platform = softwareSystem "Platform"/m);
    const scope = dsl.match(/dynamic (\w+) "dynamic-pay-flow"/)![1];
    expect(scope).not.toBe('platform');
    expect(dsl).not.toContain(`-> ${scope} "Calls"`);
    expect(toDynamicPlantUml(withSystem, pay.model)).toMatch(/^System\(platform, "Platform"/m);
  });

  it('keeps identifiers valid and unique, and carries the issues as comments', () => {
    const dsl = toDynamicStructurizr(pay.view, pay.model);
    const ids = [...dsl.matchAll(/^\s+(\w+) = (?:person|softwareSystem|container)/gm)].map((m) => m[1]);
    expect(ids.length).toBeGreaterThanOrEqual(4);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[A-Za-z_]\w*$/);
    expect(dsl.startsWith('// A stand-in User was drawn: the flow names none.')).toBe(true);
  });

  it('writes the recorded scenario: its steps are numbered as the arrows are', () => {
    const dsl = toDynamicStructurizr(view, model);
    const steps = [...dsl.matchAll(/^ {6}(\d+): /gm)].map((m) => Number(m[1]));
    expect(steps).toEqual(view.arrows.map((a) => a.sequence));
  });
});

describe('dynamicExport: C4-PlantUML', () => {
  it('includes C4_Dynamic and writes a numbered Rel per step, in order', () => {
    const puml = toDynamicPlantUml(pay.view, pay.model);
    expect(puml).toContain('C4_Dynamic.puml');
    expect(puml).toContain('title Dynamic diagram of Pay <Flow>');
    expect(puml).toContain("' A stand-in User was drawn: the flow names none.");
    const rels = [...puml.matchAll(/^Rel\((\w+), (\w+), "(.*)", \$index="(\d+)"\)$/gm)];
    expect(rels.map((m) => Number(m[4]))).toEqual([1, 2, 3, 4]);
    expect(rels[0][3]).toBe("Opens the 'checkout'");
    expect(puml).toMatch(/^Person\(/m);
    expect(puml).toMatch(/^System_Ext\(\w+, "Payments & 'Co'"/m);
    expect(puml).toMatch(/^System_Boundary\(/m);
    expect(puml).toMatch(/^ {2}Container\(\w+, ".*", ".*", ".*"\)$/m);
    expect(puml.trimEnd().endsWith('@enduml')).toBe(true);
  });

  it('references only declared aliases', () => {
    const puml = toDynamicPlantUml(view, model);
    const declared = new Set([...puml.matchAll(/^\s*(?:Person|System_Ext|System|Container|ContainerDb|Component)\w*\((\w+),/gm)].map((m) => m[1]));
    for (const m of puml.matchAll(/^Rel\((\w+), (\w+),/gm)) {
      expect(declared.has(m[1])).toBe(true);
      expect(declared.has(m[2])).toBe(true);
    }
    expect(count(puml, /^Rel\(/gm)).toBe(view.arrows.length);
  });
});
