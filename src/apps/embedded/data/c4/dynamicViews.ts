/**
 * dynamicViews — one C4 Dynamic diagram out of a `DynamicModel`: a scenario in,
 * the participants and numbered arrows to draw out. Pure.
 *
 * A participant is the element the Container diagram draws under the same id
 * (a person, a container, an external system), in the order the scenario first
 * names it. An arrow is one step: from its source to its target, numbered.
 * Two steps between the same pair are two arrows. A scenario with no steps has
 * no participants and draws nothing but its notice.
 */

import { C4_KIND_LABELS } from './c4Layout';
import type { C4Element } from './c4Model';
import type { DynamicModel, DynamicScenario, DynamicStep } from './dynamicModel';

export interface DynamicParticipant {
  id: string;
  element: C4Element;
  /** The numbers of the steps leaving it and arriving at it. */
  outgoing: number[];
  incoming: number[];
}

export interface DynamicView {
  scenario: DynamicScenario;
  /** In order of first appearance. */
  participants: DynamicParticipant[];
  /** Step order. */
  arrows: DynamicStep[];
}

/** The scenario a diagram opens on when none is given or the one given is unknown: the first. */
export function resolveScenario(model: DynamicModel, id: string | null): DynamicScenario | null {
  return (id ? model.scenarios.find((s) => s.id === id) : undefined) ?? model.scenarios[0] ?? null;
}

export function buildDynamicView(model: DynamicModel, scenarioId: string | null): DynamicView | null {
  const scenario = resolveScenario(model, scenarioId);
  if (!scenario) return null;
  const participants: DynamicParticipant[] = [];
  for (const id of scenario.participants) {
    const element = model.c4.byId.get(id);
    if (!element) continue;
    participants.push({
      id,
      element,
      outgoing: scenario.steps.filter((s) => s.sourceId === id).map((s) => s.sequence),
      incoming: scenario.steps.filter((s) => s.targetId === id).map((s) => s.sequence),
    });
  }
  return { scenario, participants, arrows: scenario.steps };
}

/** The line under a card's name: `Container: web app`. */
export function dynamicKindLine(element: C4Element): string {
  const label = C4_KIND_LABELS[element.kind];
  return element.technology ? `${label}: ${element.technology}` : label;
}

/** The text an arrow is drawn with: `3. Opens the Model view`. */
export const dynamicArrowLabel = (step: DynamicStep): string => (step.shortLabel ? `${step.sequence}. ${step.shortLabel}` : String(step.sequence));

/** "5 steps": the scenario's size, in words. */
export const stepCountLabel = (count: number): string => `${count} ${count === 1 ? 'step' : 'steps'}`;
