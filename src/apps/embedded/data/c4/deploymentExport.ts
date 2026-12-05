/**
 * deploymentExport — the Deployment diagram on screen, taken out of the
 * viewer. Pure (the PNG is `c4Export`'s `toPng`, from the SVG made here).
 *
 *  - `toDeploymentSvg`: a self-contained SVG drawn from the laid-out view (not
 *    a DOM capture): the environment and nested node boxes, instance and
 *    infrastructure cards, right-angle arrows and their labels, every colour
 *    and font inlined.
 *  - `toDeploymentStructurizr`: a Structurizr DSL workspace: one software
 *    system holding the containers that have instances here, a
 *    `deploymentEnvironment` with the nodes nested as drawn and a
 *    `containerInstance` for each instance, the arrows as relationships, and
 *    ONE deployment view of the environment.
 *  - `toDeploymentPlantUml`: C4-PlantUML (`C4_Deployment.puml`): nodes nested
 *    as `Deployment_Node`, instances as `Container`, an arrow per drawn arrow.
 *
 * Each holds exactly the boxes and arrows drawn. A node's kind says what the
 * format can: Structurizr has `infrastructureNode`, PlantUML draws it as a
 * node of technology "Infrastructure".
 */

import { edgeLabelLineOffset, edgeLabelSize, wrapEdgeLabel } from '@tinkermonkey/heimdall-ui';
import { C4_EDGE_LABEL_MAX_WIDTH } from './c4Layout';
import {
  LIGHT_PALETTE,
  MARGIN,
  MONO,
  SANS,
  cut,
  identifiers,
  quoted,
  wrap,
  xmlEscape,
  type C4ExportPalette,
} from './c4Export';
import { DEPLOYMENT_CARD, type DeploymentLayout } from './deploymentLayout';
import { deploymentKindLine, deploymentTitle, type DeploymentView, type DeploymentViewItem } from './deploymentViews';
import type { DeploymentModel } from './deploymentModel';

export type DeploymentExportFormat = 'svg' | 'png' | 'structurizr' | 'plantuml';

const EXTENSIONS: Record<DeploymentExportFormat, string> = { svg: 'svg', png: 'png', structurizr: 'dsl', plantuml: 'puml' };

const slug = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'environment';

/** `deployment-production.svg`. */
export function deploymentFileName(view: Pick<DeploymentView, 'environment'>, format: DeploymentExportFormat): string {
  return `deployment-${slug(view.environment.name)}.${EXTENSIONS[format]}`;
}

/** The diagram's title, as its accessible name says it. */
export const deploymentExportTitle = (view: Pick<DeploymentView, 'environment'>): string =>
  `Deployment diagram of the ${view.environment.name} environment`;

const ACCENT: Record<string, string> = {
  'deployment-node': '--status-cyan',
  'infrastructure-node': '--status-amber',
  'container-instance': '--status-emerald',
};

/* ---- SVG ------------------------------------------------------------------- */

export function toDeploymentSvg(view: DeploymentView, layout: DeploymentLayout, palette: C4ExportPalette = LIGHT_PALETTE): string {
  const c = (token: string) => palette[token] ?? LIGHT_PALETTE[token] ?? '#000000';
  const width = Math.ceil(layout.width + MARGIN * 2);
  const height = Math.ceil(layout.height + MARGIN * 2);
  const title = deploymentExportTitle(view);
  const arrowOf = new Map(view.arrows.map((a) => [a.id, a]));
  const out: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${-MARGIN} ${-MARGIN} ${width} ${height}" role="img" aria-labelledby="dep-title">`,
    `<title id="dep-title">${xmlEscape(title)}</title>`,
    `<rect x="${-MARGIN}" y="${-MARGIN}" width="${width}" height="${height}" fill="${c('--canvas-bg')}"/>`,
    '<defs>',
    `<marker id="dep-arrow" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 z" fill="${c('--canvas-fg-3')}"/></marker>`,
    '</defs>',
  ];

  // Groups outermost first, so an inner box is drawn over the one around it.
  const depthOf = new Map<string, number>([[view.environment.id, -1], ...view.items.map((i) => [i.id, i.depth] as [string, number])]);
  const titleOf = new Map<string, string>([[view.environment.id, deploymentTitle(view.environment)], ...view.items.map((i) => [i.id, deploymentTitle(i.element)] as [string, string])]);
  [...layout.groups.entries()]
    .sort((a, b) => (depthOf.get(a[0]) ?? 0) - (depthOf.get(b[0]) ?? 0))
    .forEach(([id, b]) => {
      const dashed = id === view.environment.id ? ' stroke-dasharray="7 5"' : '';
      out.push(
        `<g data-deployment="group" data-id="${xmlEscape(id)}"><rect x="${b.x}" y="${b.y}" width="${b.width}" height="${b.height}" rx="10" fill="${c('--canvas-surface')}" fill-opacity="0.55" stroke="${c('--canvas-fg-3')}" stroke-width="1.25"${dashed}/>`,
        `<text x="${b.x + 14}" y="${b.y + 20}" font-family="${SANS}" font-size="12.5" font-weight="600" fill="${c('--canvas-fg-2')}">${xmlEscape(cut(titleOf.get(id) ?? id, Math.max(8, Math.floor(b.width / 7.2))))}</text></g>`,
      );
    });

  for (const edge of layout.edges) {
    const arrow = arrowOf.get(edge.id);
    if (!arrow) continue;
    const label = arrow.labels.slice(0, 2).join(', ') + (arrow.labels.length > 2 ? ', …' : '');
    const directed = arrow.relation === 'uses';
    out.push(
      `<g data-deployment="edge" data-relation="${arrow.relation}"><title>${xmlEscape(label)}</title>`,
      `<polyline points="${edge.points.map((p) => `${p.x},${p.y}`).join(' ')}" fill="none" stroke="${c('--canvas-fg-3')}" stroke-width="1.25" stroke-linejoin="round"${directed ? '' : ' stroke-dasharray="6 4"'}${directed ? ' marker-end="url(#dep-arrow)"' : ''}/>`,
    );
    if (edge.label && label) {
      const lines = wrapEdgeLabel(label, C4_EDGE_LABEL_MAX_WIDTH);
      const size = edgeLabelSize(label, C4_EDGE_LABEL_MAX_WIDTH);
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

  view.items
    .filter((i) => !i.isGroup)
    .forEach((item, index) => {
      const box = layout.boxes.get(item.id);
      if (box) out.push(svgCard(item, box, index, c));
    });
  out.push('</svg>');
  return out.join('\n');
}

function svgCard(item: DeploymentViewItem, box: { x: number; y: number }, index: number, c: (token: string) => string): string {
  const { element } = item;
  const { width: w, height: h } = DEPLOYMENT_CARD;
  const { x, y } = box;
  const clip = `dep-clip-${index}`;
  const parts: string[] = [
    `<g data-deployment="card" data-id="${xmlEscape(item.id)}" data-kind="${element.kind}">`,
    `<title>${xmlEscape(`${element.name}, ${deploymentKindLine(element)}`)}</title>`,
    `<clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath>`,
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c('--canvas-card')}" stroke="${c('--canvas-border')}" stroke-width="1"/>`,
    `<rect x="${x}" y="${y}" width="${w}" height="4" fill="${c(ACCENT[element.kind] ?? '--canvas-fg-4')}" clip-path="url(#${clip})"/>`,
  ];
  let ty = y + 22;
  for (const line of wrap(element.name, 27, 2)) {
    parts.push(`<text x="${x + 12}" y="${ty}" font-family="${SANS}" font-size="13" font-weight="600" fill="${c('--canvas-fg-1')}">${xmlEscape(line)}</text>`);
    ty += 16;
  }
  parts.push(`<text x="${x + 12}" y="${ty}" font-family="${MONO}" font-size="10" fill="${c('--canvas-fg-2')}">${xmlEscape(cut(`[${deploymentKindLine(element)}]`, 34))}</text>`);
  ty += 16;
  if (element.description) {
    const room = Math.max(1, Math.floor((y + h - 6 - ty) / 15) + 1);
    for (const line of wrap(element.description, 36, room)) {
      parts.push(`<text x="${x + 12}" y="${ty}" font-family="${SANS}" font-size="11" fill="${c('--canvas-fg-2')}">${xmlEscape(line)}</text>`);
      ty += 15;
    }
  }
  parts.push('</g>');
  return parts.join('');
}

/* ---- Structurizr DSL ---------------------------------------------------------- */

/**
 * The drawn environment as a Structurizr DSL workspace. `model` gives each
 * instance's container (the software system's containers are those that have an
 * instance here).
 */
export function toDeploymentStructurizr(view: DeploymentView, model: DeploymentModel): string {
  const containers = new Map<string, DeploymentViewItem['element']>();
  for (const item of view.items) {
    if (item.element.kind !== 'container-instance' || !item.element.instanceOf) continue;
    const container = model.byId.get(item.element.instanceOf);
    if (container) containers.set(container.id, container);
  }
  const ids = identifiers(
    ['__system__', ...containers.keys(), ...view.items.map((i) => i.id)],
    ['workspace', 'model', 'views'],
  );
  const system = ids.get('__system__')!;
  const childrenOf = new Map<string, DeploymentViewItem[]>();
  for (const item of view.items) {
    let list = childrenOf.get(item.parentId);
    if (!list) childrenOf.set(item.parentId, (list = []));
    list.push(item);
  }
  const lines: string[] = [
    `workspace ${quoted(view.environment.name)} ${quoted(deploymentExportTitle(view))} {`,
    '',
    '  model {',
    `    ${system} = softwareSystem "Software system" {`,
  ];
  for (const container of containers.values()) {
    lines.push(`      ${ids.get(container.id)} = container ${quoted(container.name)} ${quoted(container.description)} ${quoted(container.technology)}`);
  }
  lines.push('    }');
  const arrows = view.arrows.filter((a) => ids.has(a.sourceId) && ids.has(a.targetId));
  // Instance arrows are relationships between their containers (Structurizr draws them between the instances).
  const pairs = new Map<string, string>();
  for (const a of arrows.filter((x) => x.relation === 'uses')) {
    const from = view.items.find((i) => i.id === a.sourceId)?.element.instanceOf;
    const to = view.items.find((i) => i.id === a.targetId)?.element.instanceOf;
    if (from && to && ids.has(from) && ids.has(to)) pairs.set(`${from}>${to}`, `    ${ids.get(from)} -> ${ids.get(to)} ${quoted(a.labels.join(', '))}`);
  }
  // Container relationships come before the environment: Structurizr copies them onto the instances it creates.
  if (pairs.size > 0) lines.push('', ...pairs.values());
  lines.push('', `    deploymentEnvironment ${quoted(view.environment.name)} {`);
  const names = new Map<string, Set<string>>();
  const unique = (parent: string, name: string) => {
    let seen = names.get(parent);
    if (!seen) names.set(parent, (seen = new Set()));
    let out = name;
    for (let n = 2; seen.has(out.toLowerCase()); n++) out = `${name} (${n})`;
    seen.add(out.toLowerCase());
    return out;
  };
  const emit = (parentId: string, indent: string) => {
    for (const item of childrenOf.get(parentId) ?? []) {
      const { element } = item;
      const id = ids.get(item.id)!;
      if (element.kind === 'container-instance') {
        const target = element.instanceOf ? ids.get(element.instanceOf) : undefined;
        if (target) lines.push(`${indent}${id} = containerInstance ${target}`);
        continue;
      }
      const args = [quoted(unique(parentId, element.name)), quoted(element.description), quoted(element.technology)];
      if (element.kind === 'infrastructure-node') {
        lines.push(`${indent}${id} = infrastructureNode ${args.join(' ')}`);
        continue;
      }
      const kids = childrenOf.get(item.id) ?? [];
      if (kids.length === 0) lines.push(`${indent}${id} = deploymentNode ${args.join(' ')}`);
      else {
        lines.push(`${indent}${id} = deploymentNode ${args.join(' ')} {`);
        emit(item.id, `${indent}  `);
        lines.push(`${indent}}`);
      }
    }
  };
  emit(view.environment.id, '      ');
  const nodeArrows = arrows.filter((a) => a.relation === 'connects');
  if (nodeArrows.length > 0) lines.push('');
  for (const a of nodeArrows) lines.push(`      ${ids.get(a.sourceId)} -> ${ids.get(a.targetId)} ${quoted(a.labels.join(', '))}`);
  lines.push('    }');

  lines.push('  }', '', '  views {');
  lines.push(
    `    deployment ${system} ${quoted(view.environment.name)} ${quoted(deploymentFileName(view, 'structurizr').replace(/\.dsl$/, ''))} ${quoted(deploymentExportTitle(view))} {`,
    '      include *',
    '      autoLayout',
    '    }',
    '  }',
    '}',
    '',
  );
  return lines.join('\n');
}

/* ---- C4-PlantUML --------------------------------------------------------------- */

export function toDeploymentPlantUml(view: DeploymentView): string {
  const ids = identifiers(view.items.map((i) => i.id));
  const childrenOf = new Map<string, DeploymentViewItem[]>();
  for (const item of view.items) {
    let list = childrenOf.get(item.parentId);
    if (!list) childrenOf.set(item.parentId, (list = []));
    list.push(item);
  }
  const lines: string[] = [
    '@startuml',
    '!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Deployment.puml',
    '',
    `title ${deploymentExportTitle(view).replace(/\s+/g, ' ')}`,
    '',
  ];
  const emit = (parentId: string, indent: string) => {
    for (const item of childrenOf.get(parentId) ?? []) {
      const { element } = item;
      const id = ids.get(item.id)!;
      if (element.kind === 'container-instance') {
        lines.push(`${indent}Container(${id}, ${quoted(element.name)}, ${quoted(element.technology)}, ${quoted(element.description)})`);
        continue;
      }
      const tech = element.kind === 'infrastructure-node' ? ['Infrastructure', element.technology].filter(Boolean).join(': ') : element.technology;
      const macro = parentId === view.environment.id ? 'Deployment_Node' : 'Node';
      const args = `${id}, ${quoted(element.name)}, ${quoted(tech)}, ${quoted(element.description)}`;
      if (item.isGroup) {
        lines.push(`${indent}${macro}(${args}) {`);
        emit(item.id, `${indent}  `);
        lines.push(`${indent}}`);
      } else lines.push(`${indent}${macro}(${args})`);
    }
  };
  emit(view.environment.id, '');
  const arrows = view.arrows.filter((a) => ids.has(a.sourceId) && ids.has(a.targetId));
  if (arrows.length > 0) lines.push('');
  for (const a of arrows) {
    const macro = a.relation === 'connects' ? 'BiRel' : 'Rel';
    lines.push(`${macro}(${ids.get(a.sourceId)}, ${ids.get(a.targetId)}, ${quoted(a.labels.join(', '))})`);
  }
  lines.push('', 'SHOW_LEGEND()', '@enduml', '');
  return lines.join('\n');
}

export { svgSize } from './c4Export';
