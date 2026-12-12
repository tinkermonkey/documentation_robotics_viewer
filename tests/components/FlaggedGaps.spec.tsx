// @vitest-environment happy-dom
/**
 * FlaggedGaps — red flags on an element (#694): in the Model inspector and in changeset review.
 * A flagged accepted gap shows with its reason until a matching link exists; `not-applicable`
 * gaps show nothing.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { act, screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';

import { Inspector } from '@/apps/embedded/ui/Inspector';
import { ChangesetCanvas } from '@/apps/embedded/ui/ChangesetCanvas';
import { ChangesetInspector } from '@/apps/embedded/ui/ChangesetInspector';
import { useUiStore } from '@/apps/embedded/ui/uiStore';
import { renderWithProviders } from '../helpers/renderWithProviders';
import { mswServer } from '../helpers/mswServer';
import model from '../fixtures/model.json';
import changesetDetail from '../fixtures/changeset-detail.json';

// "Data Loader" (application service) already serves "Model Loading and Rendering" (a business process).
const DATA_LOADER_UUID = 'a5342d6f-daf4-4a6e-a98b-7fada2561798';
const MODEL_LOADING_UUID = 'a138ca69-d437-4841-b96f-5fb5dd703380';
const REASON = 'The loader should also depend on a node, not modelled yet';

const gap = (over: Record<string, unknown> = {}) => ({
  direction: 'outgoing',
  predicate: 'depends-on',
  other_spec_node_id: 'technology.node',
  reason: REASON,
  decided_by: 'agent',
  decided_at: '2026-12-01T10:00:00Z',
  changeset: 'cs-1',
  disposition: 'flagged',
  ...over,
});

function serveModelWith(gaps: unknown[]) {
  const nodes = model.nodes.map((n) => (n.id === DATA_LOADER_UUID ? { ...n, accepted_gaps: gaps } : n));
  mswServer.use(
    http.get('*/api/projects/:project/checkouts/:checkout/model', () => HttpResponse.json({ ...model, nodes })),
  );
}

function renderInspector() {
  const result = renderWithProviders(<Inspector />);
  act(() => {
    useUiStore.getState().setView('model');
    useUiStore.getState().selectLayer('application');
    useUiStore.getState().selectNode(DATA_LOADER_UUID);
  });
  return result;
}

describe('Inspector — red flags', () => {
  it('shows a flagged gap with its reason', async () => {
    serveModelWith([gap()]);
    renderInspector();
    const flags = await screen.findByTestId('flagged-gaps');
    expect(flags).toHaveTextContent('Red flag');
    expect(screen.getByTestId('flagged-gap')).toHaveTextContent('Missing: depends-on → technology.node');
    expect(screen.getByTestId('flagged-gap')).toHaveTextContent(REASON);
  });

  it('shows nothing for a not-applicable gap', async () => {
    serveModelWith([gap({ disposition: 'not-applicable' }), gap({ disposition: undefined })]);
    renderInspector();
    await screen.findByTestId('inspector-kind-tooltip-row');
    expect(screen.queryByTestId('flagged-gaps')).not.toBeInTheDocument();
  });

  it('clears the flag once the link is there', async () => {
    // Data Loader already `serves` a business process.
    serveModelWith([gap({ predicate: 'serves', other_spec_node_id: 'business.businessprocess' })]);
    renderInspector();
    await screen.findByTestId('inspector-kind-tooltip-row');
    expect(screen.queryByTestId('flagged-gaps')).not.toBeInTheDocument();
  });
});

describe('Changeset review — red flags', () => {
  const ID = 'cs-flags';
  const NEW_ID = 'application.applicationservice.flag-test-service';

  const added = (gaps: unknown[]) => ({
    type: 'add',
    elementId: NEW_ID,
    layerName: 'application',
    after: {
      id: '11111111-1111-4111-8111-111111111111',
      path: NEW_ID,
      spec_node_id: 'application.applicationservice',
      type: 'applicationservice',
      layer_id: 'application',
      name: 'Flag Test Service',
      accepted_gaps: gaps,
    },
    timestamp: '2026-12-01T10:00:00Z',
    sequenceNumber: 1,
  });
  const linked = {
    type: 'relationship-add',
    elementId: NEW_ID,
    layerName: 'application',
    after: { source: NEW_ID, target: MODEL_LOADING_UUID, predicate: 'serves' },
    timestamp: '2026-12-01T10:00:01Z',
    sequenceNumber: 2,
  };

  function serveChangeset(changes: unknown[]) {
    mswServer.use(
      http.get('*/api/projects/:project/checkouts/:checkout/changesets/:id', () =>
        HttpResponse.json({ ...changesetDetail, id: ID, status: 'staged', changes, revision: 1, unstaged: [], review: { decisions: {} } }),
      ),
    );
  }

  function renderChange() {
    const result = renderWithProviders(
      <>
        <ChangesetCanvas />
        <ChangesetInspector />
      </>,
    );
    act(() => {
      useUiStore.getState().selectChangeset(ID);
      useUiStore.getState().selectChange(1);
    });
    return result;
  }

  beforeEach(() => localStorage.clear());

  it('flags a flagged gap on an added element', async () => {
    serveChangeset([added([gap({ predicate: 'serves', other_spec_node_id: 'business.businessprocess' })])]);
    renderChange();
    const flags = await screen.findByTestId('flagged-gaps');
    expect(flags).toHaveTextContent('Missing: serves → business.businessprocess');
    expect(flags).toHaveTextContent(REASON);
  });

  it('clears it when the same changeset adds the link', async () => {
    serveChangeset([added([gap({ predicate: 'serves', other_spec_node_id: 'business.businessprocess' })]), linked]);
    renderChange();
    // The neighbourhood draws once the model has loaded, so the flag has had its chance to show.
    await screen.findByTestId('neighbourhood-lanes');
    await waitFor(() => expect(screen.queryByTestId('flagged-gaps')).not.toBeInTheDocument());
  });

  it('shows nothing for a not-applicable gap', async () => {
    serveChangeset([added([gap({ disposition: 'not-applicable' })])]);
    renderChange();
    await screen.findByTestId('change-inspector');
    expect(screen.queryByTestId('flagged-gaps')).not.toBeInTheDocument();
  });
});
