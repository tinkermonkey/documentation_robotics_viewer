/**
 * dynamicExport — the Dynamic diagram on screen, taken out of the viewer. Pure
 * (the PNG is `c4Export`'s `toPng`, from the SVG made here).
 *
 *  - `toDynamicSvg`: a self-contained SVG drawn from the laid-out scenario (not a
 *    DOM capture): the participants' cards in their row, each step's
 *    square-cornered arrow along its lane with its `N. text` label, every
 *    colour and font inlined.
 *  - `toDynamicStructurizr`: a Structurizr DSL workspace: the participants, one
 *    relationship per distinct step, and ONE `dynamic` view whose relationships
 *    are ordered `1:` … `n:` (the step numbers).
 *  - `toDynamicPlantUml`: C4-PlantUML with the `C4_Dynamic.puml` include: the
 *    participants (containers in a system boundary) and a `Rel` per step with
 *    its number as `$index`.
 *
 * Each holds exactly the participants and steps drawn. The diagram on screen
 * has no per-card marks (a scenario's issues are a notice above it), so the
 * issues travel as the SVG's description and as comments in the text formats.
 */

import { edgeLabelLineOffset, edgeLabelSize, wrapEdgeLabel } from '@tinkermonkey/heimdall-ui';
import {
  EXPORT_EXTENSIONS,
  LIGHT_PALETTE,
  MARGIN,
  MONO,
  NO_MARKS,
  identifiers,
  plantUmlMacro,
  quoted,
  slug,
  svgCard,
  xmlEscape,
  type C4ExportFormat,
  type C4ExportPalette,
} from './c4Export';
import type { C4Element } from './c4Model';
import type { C4ViewElement } from './c4Views';
import { DYNAMIC_EDGE_LABEL_MAX_WIDTH, type DynamicLayout } from './dynamicLayout';
import type { DynamicModel } from './dynamicModel';
import { dynamicArrowLabel, type DynamicParticipant, type DynamicView } from './dynamicViews';

export type DynamicExportFormat = C4ExportFormat;

/** `dynamic-explore-the-model-flow.svg`. */
export function dynamicFileName(view: Pick<DynamicView, 'scenario'>, format: DynamicExportFormat): string {
  return `dynamic-${slug(view.scenario.name)}.${EXPORT_EXTENSIONS[format]}`;
}

/** The diagram's title, as its accessible name says it. */
export const dynamicExportTitle = (view: Pick<DynamicView, 'scenario'>): string => `Dynamic diagram of ${view.scenario.name}`;

const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim();

/** What the mapping left open, one line each, for the SVG's description and the text formats' comments. */
const issuesOf = (view: DynamicView): string[] => view.scenario.issues.map(oneLine).filter(Boolean);

/** An arrow's text in the text formats: what the arrow carries, without its number. */
const stepText = (step: DynamicView['arrows'][number]): string => step.shortLabel || 'Interacts with';

/* ---- SVG ------------------------------------------------------------------- */

export function toDynamicSvg(view: DynamicView, layout: DynamicLayout, palette: C4ExportPalette = LIGHT_PALETTE): string {
  const c = (token: string) => palette[token] ?? LIGHT_PALETTE[token] ?? '#000000';
  const width = Math.ceil(layout.width + MARGIN * 2);
  const height = Math.ceil(layout.height + MARGIN * 2);
  const issues = issuesOf(view);
  const arrowOf = new Map(view.arrows.map((a) => [a.id, a]));
  const out: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${-MARGIN} ${-MARGIN} ${width} ${height}" role="img" aria-labelledby="dyn-title"${issues.length > 0 ? ' aria-describedby="dyn-desc"' : ''}>`,
    `<title id="dyn-title">${xmlEscape(dynamicExportTitle(view))}</title>`,
    ...(issues.length > 0 ? [`<desc id="dyn-desc">${xmlEscape(issues.join(' '))}</desc>`] : []),
    `<rect x="${-MARGIN}" y="${-MARGIN}" width="${width}" height="${height}" fill="${c('--canvas-bg')}"/>`,
    '<defs>',
    `<marker id="dyn-arrow" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 z" fill="${c('--canvas-fg-3')}"/></marker>`,
    '</defs>',
  ];

  for (const edge of layout.edges) {
    const arrow = arrowOf.get(edge.id);
    if (!arrow) continue;
    const label = dynamicArrowLabel(arrow);
    out.push(
      `<g data-dynamic="edge" data-sequence="${arrow.sequence}"><title>${xmlEscape(arrow.label || label)}</title>`,
      `<polyline points="${edge.points.map((p) => `${p.x},${p.y}`).join(' ')}" fill="none" stroke="${c('--canvas-fg-3')}" stroke-width="1.25" stroke-linejoin="round" marker-end="url(#dyn-arrow)"/>`,
    );
    if (edge.label) {
      const lines = wrapEdgeLabel(label, DYNAMIC_EDGE_LABEL_MAX_WIDTH);
      const size = edgeLabelSize(label, DYNAMIC_EDGE_LABEL_MAX_WIDTH);
      const cx = edge.label.x + edge.label.width / 2;
      const cy = edge.label.y + edge.label.height / 2;
      out.push(
        `<rect x="${cx - size.width / 2}" y="${cy - size.height / 2}" width="${size.width}" height="${size.height}" rx="4" fill="${c('--canvas-bg')}" fill-opacity="0.92"/>`,
        `<text text-anchor="middle" font-family="${MONO}" font-size="10" fill="${c('--canvas-fg-2')}">${lines
          .map((line, i) => `<tspan x="${cx}" y="${cy + edgeLabelLineOffset(i, lines.length)}">${xmlEscape(line)}</tspan>`)
          .join('')}</text>`,
      );
    }
    out.push('</g>');
  }

  view.participants.forEach((participant, index) => {
    const box = layout.boxes.get(participant.id);
    if (!box) return;
    const item: C4ViewElement = { id: participant.id, element: participant.element, inScope: true, drillable: false, childCount: 0 };
    out.push(svgCard(item, box, index, NO_MARKS, c));
  });
  out.push('</svg>');
  return out.join('\n');
}

/* ---- shared by the text formats --------------------------------------------------- */

/** The enclosing software system's name: the model's own system box, else a plain one. */
const systemNameOf = (model: DynamicModel): string => model.c4.byId.get(model.c4.systemId)?.name || 'Software system';

const SYSTEM_KEY = '__system__';

/** A participant is a person, an external system or (the system's own) a container; a component stands in as one. */
const holdsInSystem = (element: C4Element): boolean => element.kind === 'container' || element.kind === 'component';

/** The distinct relationships the steps use: one per source, target and text. */
function relationshipsOf(view: DynamicView): { sourceId: string; targetId: string; text: string }[] {
  const seen = new Map<string, { sourceId: string; targetId: string; text: string }>();
  for (const step of view.arrows) {
    const text = stepText(step);
    // keyed on the text as written (`quoted` merges quote marks and spacing), so two steps that print alike are one relationship
    seen.set(`${step.sourceId}\n${step.targetId}\n${quoted(text)}`, { sourceId: step.sourceId, targetId: step.targetId, text });
  }
  return [...seen.values()];
}

/* ---- Structurizr DSL ---------------------------------------------------------- */

/**
 * The drawn scenario as a Structurizr DSL workspace. `model` names the system
 * that holds the containers. A scenario with only people and external systems
 * has no system to scope to, so its view is the enterprise-level `*`.
 */
export function toDynamicStructurizr(view: DynamicView, model: DynamicModel): string {
  const ids = identifiers([SYSTEM_KEY, ...view.participants.map((p) => p.id)], ['workspace', 'model', 'views']);
  const system = ids.get(SYSTEM_KEY)!;
  const idOf = (participantId: string): string | undefined => ids.get(participantId);

  const names = new Map<string, Set<string>>();
  const unique = (parent: string, name: string) => {
    let seen = names.get(parent);
    if (!seen) names.set(parent, (seen = new Set()));
    let out = name;
    for (let n = 2; seen.has(out.toLowerCase()); n++) out = `${name} (${n})`;
    seen.add(out.toLowerCase());
    return out;
  };
  const TOP = '__top__';
  const declare = (keyword: string, p: DynamicParticipant, parent: string, extra: string[] = []) =>
    `${ids.get(p.id)} = ${keyword} ${[quoted(unique(parent, p.element.name)), quoted(p.element.description), ...extra].join(' ')}`;

  const inSystem = view.participants.filter((p) => holdsInSystem(p.element));
  const lines: string[] = [...issuesOf(view).map((issue) => `// ${issue}`), `workspace ${quoted(view.scenario.name)} ${quoted(dynamicExportTitle(view))} {`, '', '  model {'];
  for (const p of view.participants) {
    if (p.element.kind === 'person') lines.push(`    ${declare('person', p, TOP)}`);
    else if (p.element.kind === 'external-system') lines.push(`    ${declare('softwareSystem', p, TOP, [quoted('External')])}`);
    // the model's own system box taking part is a system beside the one the containers sit in: Structurizr takes no relationship from a container to its parent
    else if (p.element.kind === 'system') lines.push(`    ${declare('softwareSystem', p, TOP)}`);
  }
  lines.push(`    ${system} = softwareSystem ${quoted(unique(TOP, systemNameOf(model)))} {`);
  for (const p of inSystem) lines.push(`      ${declare('container', p, SYSTEM_KEY, [quoted(p.element.technology)])}`);
  lines.push('    }');

  const rels = relationshipsOf(view).filter((r) => idOf(r.sourceId) && idOf(r.targetId));
  if (rels.length > 0) lines.push('');
  for (const r of rels) lines.push(`    ${idOf(r.sourceId)} -> ${idOf(r.targetId)} ${quoted(r.text)}`);
  lines.push('  }', '', '  views {');
  const key = quoted(dynamicFileName(view, 'structurizr').replace(/\.dsl$/, ''));
  lines.push(`    dynamic ${inSystem.length > 0 ? system : '*'} ${key} ${quoted(dynamicExportTitle(view))} {`);
  for (const step of view.arrows) {
    const from = idOf(step.sourceId);
    const to = idOf(step.targetId);
    if (from && to) lines.push(`      ${step.sequence}: ${from} -> ${to} ${quoted(stepText(step))}`);
  }
  lines.push('      autoLayout', '    }', '', '    styles {', '      element "Person" {', '        shape Person', '      }', '      element "External" {', '        background #999999', '      }', '    }', '  }', '}', '');
  return lines.join('\n');
}

/* ---- C4-PlantUML --------------------------------------------------------------- */

export function toDynamicPlantUml(view: DynamicView, model: DynamicModel): string {
  const ids = identifiers([SYSTEM_KEY, ...view.participants.map((p) => p.id)]);
  const lines: string[] = [
    '@startuml',
    '!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Dynamic.puml',
    '',
    `title ${dynamicExportTitle(view).replace(/\s+/g, ' ')}`,
    ...issuesOf(view).map((issue) => `' ${issue}`),
    '',
  ];
  const element = ({ element: e, id }: DynamicParticipant, indent: string) => {
    const macro = plantUmlMacro(e);
    const args = [ids.get(id)!, quoted(e.name)];
    if (macro.startsWith('Container') || macro.startsWith('Component')) args.push(quoted(e.technology));
    args.push(quoted(e.description));
    return `${indent}${macro}(${args.join(', ')})`;
  };
  const inside = view.participants.filter((p) => holdsInSystem(p.element));
  for (const p of view.participants.filter((p) => !holdsInSystem(p.element))) lines.push(element(p, ''));
  if (inside.length > 0) {
    lines.push(`System_Boundary(${ids.get(SYSTEM_KEY)}, ${quoted(systemNameOf(model))}) {`);
    for (const p of inside) lines.push(element(p, '  '));
    lines.push('}');
  }
  if (view.arrows.length > 0) lines.push('');
  for (const step of view.arrows) {
    const from = ids.get(step.sourceId);
    const to = ids.get(step.targetId);
    if (from && to) lines.push(`Rel(${from}, ${to}, ${quoted(stepText(step))}, $index=${quoted(String(step.sequence))})`);
  }
  lines.push('', 'SHOW_LEGEND()', '@enduml', '');
  return lines.join('\n');
}
