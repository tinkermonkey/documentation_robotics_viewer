import { describe, it, expect } from 'vitest';
import { buildChatContext, withChatContext } from '@/apps/embedded/data/chatContext';
import type { ModelNode } from '@/apps/embedded/data/useModel';

const alert: ModelNode = {
  id: '7c84e0d3-4126-4ac7-af5d-a30f4708e031',
  type: 'alert',
  layer_id: 'apm',
  name: 'WebSocket Disconnect Alert',
};

describe('buildChatContext', () => {
  it('names the selected element by display name, dotted id, type and uuid', () => {
    const ctx = buildChatContext({ view: 'model', mode: 'graph', layerId: 'apm', layerLabel: 'APM', selectedNode: alert })!;
    expect(ctx).toMatch(/^<viewer-context>/);
    expect(ctx).toMatch(/<\/viewer-context>$/);
    expect(ctx).toContain('View: Model (architecture element instances), graph view');
    expect(ctx).toContain('Layer: APM (apm)');
    expect(ctx).toContain(
      'Selected element: "WebSocket Disconnect Alert" (apm.alert.web-socket-disconnect-alert, type alert, uuid 7c84e0d3-4126-4ac7-af5d-a30f4708e031)',
    );
  });

  it('says when only a layer is open', () => {
    const ctx = buildChatContext({ view: 'model', mode: 'page', layerId: 'apm', layerLabel: 'APM' })!;
    expect(ctx).toContain('page view');
    expect(ctx).toContain('Nothing selected within the layer.');
  });

  it('describes a Schema node type and a relationship', () => {
    expect(
      buildChatContext({ view: 'spec', mode: 'graph', layerId: 'apm', selectedSpecNodeId: 'apm.alert' }),
    ).toContain('Selected node type: apm.alert');
    expect(
      buildChatContext({
        view: 'model',
        mode: 'graph',
        layerId: 'apm',
        selectedEdge: {
          predicate: 'monitors',
          source: { name: 'Alert', ref: 'apm.alert.alert' },
          target: { name: 'Gauge', ref: 'apm.metricinstrument.gauge' },
        },
      }),
    ).toContain('Selected relationship: "Alert" (apm.alert.alert) --monitors--> "Gauge" (apm.metricinstrument.gauge)');
  });

  it('describes the selected changeset in the Changesets view', () => {
    expect(
      buildChatContext({ view: 'changesets', mode: 'graph', layerId: 'apm', changeset: { id: 'cs-1', name: 'Add auth' } }),
    ).toContain('Selected changeset: "Add auth" (id cs-1)');
  });

  it('returns null when nothing is open beyond the view', () => {
    expect(buildChatContext({ view: 'model', mode: 'graph', layerId: null })).toBeNull();
    expect(buildChatContext({ view: 'changesets', mode: 'graph', layerId: 'apm' })).toBeNull();
  });
});

describe('buildChatContext in the Architecture view', () => {
  const base = { view: 'architecture' as const, mode: 'graph' as const, layerId: null };

  it('names the diagram and the selected box with the model elements behind it', () => {
    const context = buildChatContext({
      ...base,
      c4: {
        level: 'component',
        scopeName: 'Graph Canvas',
        selected: {
          name: 'Architecture Reviewer',
          kind: 'person',
          refs: ['business.businessrole.architecture-reviewer', 'product.persona.architecture-reviewer'],
        },
      },
    })!;
    expect(context).toContain('View: Architecture (C4 diagrams derived from the model)');
    expect(context).toContain('Diagram: Components of "Graph Canvas"');
    expect(context).toContain(
      'Selected box: "Architecture Reviewer" (C4 person; model elements: business.businessrole.architecture-reviewer, product.persona.architecture-reviewer)',
    );
    // No graph/page mode and no layer: neither applies to a C4 diagram.
    expect(context).not.toContain('graph view');
    expect(context).not.toContain('Layer:');
  });

  it('says when nothing is selected, and that a stand-in box has no model element', () => {
    expect(buildChatContext({ ...base, c4: { level: 'context' } })).toContain(
      'Diagram: System Context\nNothing selected on the diagram.',
    );
    expect(
      buildChatContext({ ...base, c4: { level: 'container', scopeName: 'S', selected: { name: 'S', kind: 'system', refs: [] } } }),
    ).toContain('Selected box: "S" (C4 system; model elements: no model element of its own)');
  });

  it('names the changeset laid over the diagram, how it is drawn, and the selected box under it', () => {
    const context = buildChatContext({
      ...base,
      c4: {
        level: 'container',
        selected: { name: 'Web App', kind: 'container', refs: ['ux.uxapplication.web-app'] },
        changeset: { id: 'cs-1', name: 'c4-overlay', shown: 'applied', selectedStatus: '2 changes inside' },
      },
    })!;
    expect(context).toContain(
      'Changeset laid over the diagram: "c4-overlay" (id cs-1; staged, drawn as the model would be with it applied)',
    );
    expect(context).toContain('model elements: ux.uxapplication.web-app; in the changeset: 2 changes inside)');
    expect(
      buildChatContext({ ...base, c4: { level: 'context', changeset: { id: 'cs-2', name: 'done', shown: 'reverted' } } }),
    ).toContain('(id cs-2; already applied, drawn against the model as it was before it)');
  });

  it('returns null before the C4 model is known', () => {
    expect(buildChatContext(base)).toBeNull();
  });
});

describe('withChatContext', () => {
  it('puts the context block before the question, or leaves the question alone', () => {
    expect(withChatContext('What does this do?', '<viewer-context>\nX\n</viewer-context>')).toBe(
      '<viewer-context>\nX\n</viewer-context>\n\nWhat does this do?',
    );
    expect(withChatContext('Hi', null)).toBe('Hi');
  });

  it('names the Coverage view and the layer pair open in it, without a diagram selection', () => {
    const open = buildChatContext({ view: 'architecture', mode: 'graph', layerId: null, c4: { level: 'coverage', scopeName: 'Testing → Application' } })!;
    expect(open).toContain("Diagram: Coverage (the spec's link types against the model's links, by layer pair)");
    expect(open).toContain('Layer pair open: Testing → Application');
    expect(open).not.toContain('Nothing selected on the diagram');
    expect(buildChatContext({ view: 'architecture', mode: 'graph', layerId: null, c4: { level: 'coverage' } })).toContain('No layer pair open.');
  });
});
