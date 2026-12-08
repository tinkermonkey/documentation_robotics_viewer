import { describe, it, expect } from 'vitest';
import {
  layerReportTables,
  toLayerReport,
  RELATIONSHIPS_MORE_ID,
  type LayerReport,
} from '@/apps/embedded/data/layerReport';
import { buildModelIndex } from '@/apps/embedded/data/modelGraph';
import type { ModelDerived, ModelNode } from '@/apps/embedded/data/useModel';

const node = (_dotted: string, layer: string, type: string, name: string): ModelNode => ({
  id: `uuid-${name}`,
  spec_node_id: `${layer}.${type}`,
  type,
  layer_id: layer,
  name,
} as ModelNode);

const nodes = [
  node('business.businessservice.support', 'business', 'businessservice', 'Support'),
  node('business.businessprocess.billing', 'business', 'businessprocess', 'Billing'),
  node('data-model.objectschema.customer', 'data-model', 'objectschema', 'Customer'),
];
const model: ModelDerived = { nodes, links: [], countsByLayer: {}, nodesByLayer: {}, relCount: 0 };
const index = buildModelIndex(model);

const report = (over: Partial<LayerReport> = {}): LayerReport => ({
  layer: 'business',
  upstreamLayers: ['application'],
  downstreamLayers: [],
  relationships: {
    total: 2,
    intraLayerCount: 1,
    interLayerCount: 1,
    byCategory: { structural: 1, behavioral: 1 },
    byPredicate: { realizes: 2 },
    circularDependencies: [],
    items: [
      {
        id: 'a',
        source: 'business.businessprocess.billing',
        target: 'business.businessservice.support',
        predicate: 'realizes',
        category: 'structural',
        archimateAlignment: 'realization',
        directionality: 'unidirectional',
        sourceLayer: 'business',
        targetLayer: 'business',
        isCrossLayer: false,
        isSpecCompliant: true,
      },
    ],
    page: { total: 2, offset: 0, limit: 1, nextOffset: 1 },
  },
  quality: {
    elementCount: 2,
    documentedElements: 1,
    documentationCoverage: 50,
    orphanedElements: ['business.businessservice.gone'],
    unknownPredicateCount: 0,
    specCompliance: 100,
    archimateCompliance: 100,
  },
  dataModel: null,
  ...over,
});

describe('toLayerReport', () => {
  it('accepts a report and rejects anything else', () => {
    expect(toLayerReport(report())).not.toBeNull();
    expect(toLayerReport(null)).toBeNull();
    expect(toLayerReport('<html>')).toBeNull();
    expect(toLayerReport({ layer: 'business' })).toBeNull();
  });
});

describe('layerReportTables', () => {
  it('lists quality, layer dependencies, categories and the classified relationships', () => {
    const titles = layerReportTables(report(), index).map((t) => t.title);
    expect(titles).toEqual([
      'Report quality',
      'Layer dependencies',
      'Relationship categories',
      'Classified relationships',
      'Orphaned elements',
    ]);
  });

  it('makes each relationship endpoint a link to its element, and the layer rows links to the layer', () => {
    const tables = layerReportTables(report(), index);
    const rel = tables.find((t) => t.title === 'Classified relationships')!;
    expect(rel.rows[0].cells[0].text).toBe('Billing');
    expect(rel.rows[0].cells[0].target).toEqual({ kind: 'element', elementId: 'uuid-Billing', layerId: 'business' });
    expect(rel.rows[0].cells[2].target).toEqual({ kind: 'element', elementId: 'uuid-Support', layerId: 'business' });
    const deps = tables.find((t) => t.title === 'Layer dependencies')!;
    expect(deps.rows[0].target).toEqual({ kind: 'layer', view: 'model', layerId: 'application' });
  });

  it('shows the true total with a way to ask for more only while a page is left', () => {
    const rel = (r: LayerReport) => layerReportTables(r, index).find((t) => t.title === 'Classified relationships')!;
    expect(rel(report()).more).toEqual({ id: RELATIONSHIPS_MORE_ID, shown: 1, total: 2 });
    const last = report();
    last.relationships.page = { total: 1, offset: 0, limit: 100, nextOffset: null };
    expect(rel(last).more).toBeUndefined();
  });

  it('keeps an element the model does not have as plain text', () => {
    const orphans = layerReportTables(report(), index).find((t) => t.title === 'Orphaned elements')!;
    expect(orphans.rows[0].target).toBeUndefined();
    expect(orphans.rows[0].cells[0].text).toBe('business.businessservice.gone');
  });

  it('adds the data-model notes for the data-model layer', () => {
    const dm = report({
      layer: 'data-model',
      dataModel: {
        entityCount: 1,
        attributeCount: 2,
        entities: [
          { id: 'data-model.objectschema.customer', name: 'Customer', attributes: ['a', 'b'], relatedEntities: [], isReferenced: true },
        ],
        entitiesPage: { total: 1, offset: 0, limit: 100, nextOffset: null },
        entityCoverage: 100,
        attributeCoverage: 100,
        avgAttributesPerEntity: 2,
        maxAttributesPerEntity: 2,
        referencedEntities: 1,
        orphanedEntities: [],
      },
    });
    const tables = layerReportTables(dm, index);
    const ents = tables.find((t) => t.title === 'Data model entities')!;
    expect(ents.rows[0].target).toEqual({ kind: 'element', elementId: 'uuid-Customer', layerId: 'data-model' });
    const quality = tables.find((t) => t.title === 'Report quality')!;
    expect(quality.rows.map((r) => r.cells[0].text)).toContain('entities referenced from other layers');
  });

  it('lists a cycle by element name, linking to its first element', () => {
    const cyc = report();
    cyc.relationships.circularDependencies = [
      { elements: ['business.businessprocess.billing', 'business.businessservice.support'], predicates: ['a', 'b'], pathLength: 2 },
    ];
    const t = layerReportTables(cyc, index).find((x) => x.title === 'Circular dependencies')!;
    expect(t.rows[0].cells[0].text).toBe('Billing → Support');
    expect(t.rows[0].target).toEqual({ kind: 'element', elementId: 'uuid-Billing', layerId: 'business' });
  });
});
