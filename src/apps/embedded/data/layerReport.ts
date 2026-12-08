/**
 * layerReport — the layer report's analysis on the layer page (#1843).
 *
 * The dr CLI serves each layer's report as structured data
 * (`GET /api/projects/{project}/checkouts/{checkout}/layers/{layerName}/report`, #1853): true totals,
 * the layer's relationships classified (category, directionality, spec compliance), the cycles through
 * it, quality figures and, for the data-model layer, its entity notes. This module turns that payload
 * into the page's extra tables. It is pure (no store, no React): endpoint ids are resolved against the
 * model index so every element named in a row navigates to its page, as the other layer-page tables do.
 *
 * Elements, cross-layer references and node types are already on the layer page from the model and
 * spec, so the report's own copy of those is not repeated here.
 */

import type { ModelIndex } from './modelGraph';
import { resolveEndpoint } from './modelGraph';
import type { PageCell, PageCellKind, PageRow, PageTable } from './pageData';

export interface ReportPage {
  total: number;
  offset: number;
  limit: number;
  nextOffset: number | null;
}

export interface ReportRelationship {
  id: string;
  source: string;
  target: string;
  predicate: string;
  category: string;
  archimateAlignment: string | null;
  directionality: string;
  sourceLayer: string;
  targetLayer: string;
  isCrossLayer: boolean;
  isSpecCompliant: boolean;
}

export interface ReportDataModel {
  entityCount: number;
  attributeCount: number;
  entities: { id: string; name: string; attributes: string[]; relatedEntities: string[]; isReferenced: boolean }[];
  entitiesPage: ReportPage;
  entityCoverage: number;
  attributeCoverage: number;
  avgAttributesPerEntity: number;
  maxAttributesPerEntity: number;
  referencedEntities: number;
  orphanedEntities: string[];
}

export interface LayerReport {
  layer: string;
  upstreamLayers: string[];
  downstreamLayers: string[];
  relationships: {
    total: number;
    intraLayerCount: number;
    interLayerCount: number;
    byCategory: Record<string, number>;
    byPredicate: Record<string, number>;
    circularDependencies: { elements: string[]; predicates: string[]; pathLength: number }[];
    items: ReportRelationship[];
    page: ReportPage;
  };
  quality: {
    elementCount: number;
    documentedElements: number;
    documentationCoverage: number;
    orphanedElements: string[];
    unknownPredicateCount: number;
    specCompliance: number;
    archimateCompliance: number;
  };
  dataModel: ReportDataModel | null;
}

/** The report when `data` has its shape, else null (an older server, an HTML fallback page). */
export function toLayerReport(data: unknown): LayerReport | null {
  const r = data as Partial<LayerReport> | null | undefined;
  if (!r || typeof r !== 'object') return null;
  if (typeof r.layer !== 'string' || !r.relationships?.page || !r.quality) return null;
  if (!Array.isArray(r.relationships.items) || !Array.isArray(r.upstreamLayers)) return null;
  return r as LayerReport;
}

/** The id the "show more" button on the classified-relationships table reports. */
export const RELATIONSHIPS_MORE_ID = 'layer-report-relationships';

const cell = (text: unknown, kind: PageCellKind, target?: PageCell['target']): PageCell => ({
  text: String(text),
  kind,
  target,
});

const pct = (n: number): string => `${n}%`;

/** A report endpoint id as a cell: the element's name, linking to its page when the model has it. */
function endpointCell(id: string, index: ModelIndex): PageCell {
  const node = resolveEndpoint(index, id);
  return node
    ? cell(node.name, 'name', { kind: 'element', elementId: node.id, layerId: node.layer_id })
    : cell(id, 'mono');
}

function elementRow(id: string, index: ModelIndex): PageRow {
  const node = resolveEndpoint(index, id);
  return {
    target: node ? { kind: 'element', elementId: node.id, layerId: node.layer_id } : undefined,
    cells: [endpointCell(id, index), cell(node?.type ?? '', 'mono')],
  };
}

const SMALL = 'minmax(0,1.4fr) minmax(0,1fr)';

/** The extra tables of a layer page, from its report. */
export function layerReportTables(report: LayerReport, index: ModelIndex): PageTable[] {
  const { relationships: rels, quality: q } = report;
  const tables: PageTable[] = [];

  const measures: [string, string][] = [
    ['documentation coverage', `${pct(q.documentationCoverage)} (${q.documentedElements} of ${q.elementCount} elements)`],
    ['spec-compliant relationships', pct(q.specCompliance)],
    ['ArchiMate-aligned relationships', pct(q.archimateCompliance)],
    ['relationships with an unknown predicate', String(q.unknownPredicateCount)],
    ['orphaned elements', String(q.orphanedElements.length)],
    ['circular dependencies', String(rels.circularDependencies.length)],
    ['within the layer · to other layers', `${rels.intraLayerCount} · ${rels.interLayerCount}`],
  ];
  const dm = report.dataModel;
  if (dm) {
    measures.push(
      ['entities referenced from other layers', pct(Math.round(dm.entityCoverage))],
      ['entities with attributes', pct(Math.round(dm.attributeCoverage))],
      ['attributes per entity (mean · max)', `${dm.avgAttributesPerEntity} · ${dm.maxAttributesPerEntity}`],
    );
  }
  tables.push({
    title: 'Report quality',
    columns: ['measure', 'value'],
    widths: SMALL,
    rows: measures.map(([k, v]) => ({ cells: [cell(k, 'dim'), cell(v, 'mono')] })),
    emptyText: '',
  });

  const layerRows: PageRow[] = [
    ...report.upstreamLayers.map((l) => ['references this layer', l] as const),
    ...report.downstreamLayers.map((l) => ['referenced by this layer', l] as const),
  ].map(([dir, layerId]) => ({
    target: { kind: 'layer', view: 'model', layerId },
    cells: [cell(dir, 'dim'), cell(layerId, 'name')],
  }));
  tables.push({
    title: 'Layer dependencies',
    columns: ['direction', 'layer'],
    widths: SMALL,
    rows: layerRows,
    emptyText: 'No other layer has a relationship with this one.',
  });

  tables.push({
    title: 'Relationship categories',
    columns: ['category', 'relationships'],
    widths: SMALL,
    rows: Object.entries(rels.byCategory)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([category, n]) => ({ cells: [cell(category, 'name'), cell(n, 'num')] })),
    emptyText: 'This layer has no relationships.',
  });

  tables.push({
    title: 'Classified relationships',
    columns: ['from', 'predicate', 'to', 'category', 'in the spec'],
    widths: 'minmax(0,1fr) minmax(0,0.8fr) minmax(0,1fr) minmax(0,0.7fr) 84px',
    rows: rels.items.map((r) => ({
      cells: [
        endpointCell(r.source, index),
        cell(r.predicate, 'dim'),
        endpointCell(r.target, index),
        cell(r.category, 'dim'),
        cell(r.isSpecCompliant ? 'yes' : 'unknown', 'dim'),
      ],
    })),
    emptyText: 'This layer has no relationships.',
    more:
      rels.page.nextOffset === null
        ? undefined
        : { id: RELATIONSHIPS_MORE_ID, shown: rels.items.length, total: rels.page.total },
  });

  if (rels.circularDependencies.length > 0) {
    tables.push({
      title: 'Circular dependencies',
      columns: ['cycle', 'elements'],
      widths: 'minmax(0,3fr) 84px',
      rows: rels.circularDependencies.map((c) => {
        const first = resolveEndpoint(index, c.elements[0] ?? '');
        return {
          target: first ? { kind: 'element', elementId: first.id, layerId: first.layer_id } : undefined,
          cells: [
            cell(
              c.elements.map((e) => resolveEndpoint(index, e)?.name ?? e).join(' → '),
              'name',
            ),
            cell(c.pathLength, 'num'),
          ],
        };
      }),
      emptyText: '',
    });
  }

  if (q.orphanedElements.length > 0) {
    tables.push({
      title: 'Orphaned elements',
      columns: ['element', 'type'],
      widths: SMALL,
      rows: q.orphanedElements.map((id) => elementRow(id, index)),
      emptyText: '',
    });
  }

  if (dm) {
    tables.push({
      title: 'Data model entities',
      columns: ['entity', 'attributes', 'related', 'referenced'],
      widths: 'minmax(0,1.4fr) 84px 84px 84px',
      rows: dm.entities.map((e) => {
        const node = resolveEndpoint(index, e.id);
        return {
          target: node ? { kind: 'element', elementId: node.id, layerId: node.layer_id } : undefined,
          cells: [
            cell(e.name, 'name'),
            cell(e.attributes.length, 'num'),
            cell(e.relatedEntities.length, 'num'),
            cell(e.isReferenced ? 'yes' : 'no', 'dim'),
          ],
        };
      }),
      emptyText: 'The data-model layer has no entities.',
    });
  }

  return tables;
}
