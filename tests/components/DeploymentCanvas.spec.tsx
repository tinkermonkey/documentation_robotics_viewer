// @vitest-environment happy-dom
/**
 * DeploymentCanvas.spec.tsx — the Architecture view's Deployment level against the recorded `c4-deployment`
 * answer (tests/fixtures/c4-deployment-mapping.json): the environment diagram and its selector, the details
 * drawer, the "not deployed" line, and what the viewer says when the dr CLI has no such mapping. The
 * diagram is the real Heimdall canvas; geometry is covered by tests/unit/c4/deployment.spec.ts.
 */
import { describe, it, expect } from 'vitest';
import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { ArchitectureCanvas } from '@/apps/embedded/ui/ArchitectureCanvas';
import { useUiStore } from '@/apps/embedded/ui/uiStore';
import { renderWithProviders } from '../helpers/renderWithProviders';
import { mswServer } from '../helpers/mswServer';
import { recordedAnswer, recordedModel } from '../helpers/deploymentMapped';

const project = '*/api/projects/:project/checkouts/:checkout';

/** Serve the recorded model and `c4-deployment` answer (or `answer`, a status or a function) for the checkout. */
function serve(answer: () => Response | Promise<Response> = () => HttpResponse.json(recordedAnswer())) {
  mswServer.use(
    http.get(`${project}/model`, () => HttpResponse.json(recordedModel())),
    http.get(`${project}/mappings/c4-deployment`, answer),
  );
}

async function renderDeployment(scope: string | null = null) {
  renderWithProviders(<ArchitectureCanvas />);
  act(() => useUiStore.getState().showC4('deployment', scope));
}

describe('DeploymentCanvas', () => {
  it('draws the first environment: a card per instance, and the containers are not drawn', async () => {
    serve();
    await renderDeployment();
    expect(await screen.findByTestId('deployment-diagram')).toHaveAttribute('data-environment', 'environment:production');
    const cards = await screen.findAllByTestId('deployment-card');
    // Orders on three hosts, Auth on one, PostgreSQL, Edge Gateway and the Load Balancer: the nodes holding boxes are groups.
    expect(cards.map((c) => c.getAttribute('data-kind')).sort()).toEqual([
      'container-instance',
      'container-instance',
      'container-instance',
      'container-instance',
      'deployment-node',
      'deployment-node',
      'infrastructure-node',
    ]);
    expect(screen.getByRole('heading', { name: /^Deployment/ })).toBeInTheDocument();
    expect(screen.getByTestId('deployment-count')).toHaveTextContent('11 boxes');
  });

  it('lists the arrows as text: a node arrow, and an instance arrow between hosts', async () => {
    serve();
    await renderDeployment();
    const list = await screen.findByTestId('deployment-arrow-list');
    expect(within(list).getByText('Load Balancer connects with VM A')).toBeInTheDocument();
    expect(within(list).getByText('Orders on VM B uses Auth on VM A')).toBeInTheDocument();
  });

  it('says which containers run nowhere, and what the mapping left open', async () => {
    serve();
    await renderDeployment();
    expect(await screen.findByTestId('deployment-not-deployed')).toHaveTextContent('Not deployed anywhere (1): Reports');
    expect(screen.getByTestId('deployment-footnote')).toHaveTextContent('carry no environment');
  });

  it('switches environment from the header, keeping it in the URL state (the scope)', async () => {
    serve();
    await renderDeployment();
    await screen.findByTestId('deployment-diagram');
    expect(screen.getByTestId('deployment-environment')).toBeInTheDocument();
    act(() => useUiStore.getState().showC4('deployment', 'environment:staging'));
    await waitFor(() => expect(screen.getByTestId('deployment-diagram')).toHaveAttribute('data-environment', 'environment:staging'));
    expect(useUiStore.getState().c4Scope).toBe('environment:staging');
    const cards = await screen.findAllByTestId('deployment-card');
    expect(cards).toHaveLength(1);
  });

  it('opens the environment that holds a box a link names, with the box selected', async () => {
    serve();
    await renderDeployment('environment:staging');
    await screen.findByTestId('deployment-diagram');
    act(() => useUiStore.getState().restoreC4('deployment', 'environment:staging', 'technology.node.vm-a', null, null));
    await waitFor(() => expect(screen.getByTestId('deployment-diagram')).toHaveAttribute('data-environment', 'environment:production'));
    expect(useUiStore.getState()).toMatchObject({ c4Scope: 'environment:production', c4SelectedId: 'technology.node.vm-a' });
    expect(await screen.findByTestId('deployment-details')).toHaveTextContent('VM A');
  });

  it('shows an instance in the drawer with its container, its count and the hosts of the others', async () => {
    serve();
    await renderDeployment();
    const card = (await screen.findAllByTestId('deployment-card')).find((c) => c.getAttribute('data-deployment-id') === 'application.applicationcomponent.orders@technology.node.vm-b')!;
    fireEvent.click(within(card).getByRole('button'));
    const details = await screen.findByTestId('deployment-details');
    expect(within(details).getByTestId('deployment-details-container')).toHaveTextContent('Orders · 3 instances');
    expect(within(details).getAllByTestId('deployment-details-sibling').map((e) => e.textContent)).toEqual(['VM A', 'VM C']);
    expect(useUiStore.getState().c4SelectedId).toBe('application.applicationcomponent.orders@technology.node.vm-b');
    // The node's own type is read from its source element, not the mapped graph.
    fireEvent.click(within(details).getAllByTestId('deployment-source-link')[0]);
  });

  it('shows a node with its type and what runs in it', async () => {
    serve();
    await renderDeployment();
    await screen.findByTestId('deployment-diagram');
    act(() => useUiStore.getState().selectC4('technology.node.vm-c'));
    const details = await screen.findByTestId('deployment-details');
    expect(within(details).getByTestId('deployment-details-facts')).toHaveTextContent('Type');
    expect(within(details).getByTestId('deployment-details-facts')).toHaveTextContent('virtual machine');
    expect(within(details).getAllByTestId('deployment-details-instance').map((e) => e.textContent)).toEqual(['Orders']);
    expect(within(details).getAllByTestId('deployment-details-nested').map((e) => e.textContent)).toEqual(['Edge GatewayDeployment node']);
  });

  it('says so, and offers the other diagrams, when the dr CLI answers 404 with its mappings', async () => {
    serve(() => HttpResponse.json({ error: "No spec mapping 'c4-deployment'", mappings: ['c4'] }, { status: 404 }));
    await renderDeployment();
    const message = await screen.findByTestId('deployment-unavailable');
    expect(message).toHaveTextContent('can’t draw the Deployment diagram yet');
    expect(message).toHaveTextContent('c4-deployment');
    expect(screen.queryByTestId('deployment-diagram')).not.toBeInTheDocument();
    // The level control still works: back to the C4 diagrams.
    fireEvent.click(within(screen.getByTestId('c4-level-control')).getByText('Containers'));
    expect(useUiStore.getState().c4Level).toBe('container');
  });

  it('says the same when the route itself is missing (a plain 404)', async () => {
    serve(() => new Response('Not Found', { status: 404, headers: { 'content-type': 'text/plain' } }));
    await renderDeployment();
    expect(await screen.findByTestId('deployment-unavailable')).toBeInTheDocument();
    expect(screen.queryByTestId('deployment-error')).not.toBeInTheDocument();
  });

  it('is an error, not an unavailable mapping, when the read fails otherwise', async () => {
    serve(() => HttpResponse.json({ error: 'boom' }, { status: 500 }));
    await renderDeployment();
    expect(await screen.findByTestId('deployment-error', undefined, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.queryByTestId('deployment-unavailable')).not.toBeInTheDocument();
  });

  it('says what the diagram is built from when the model has no deployment node', async () => {
    const answer = recordedAnswer();
    answer.elements = answer.elements.filter((e) => e.kind === 'container');
    answer.rootIds = [];
    answer.relationships = [];
    serve(() => HttpResponse.json(answer));
    await renderDeployment();
    expect(await screen.findByTestId('deployment-empty')).toHaveTextContent('technology nodes');
  });
});

describe('DeploymentCanvas — keyboard through groups', () => {
  const strip = (id: string) => document.querySelector<SVGElement>(`[data-group-id="${id}"] .graph-group__header`);

  it('keeps cards and groups to ONE Tab stop, and gives groups the button role', async () => {
    serve();
    await renderDeployment();
    await screen.findAllByTestId('deployment-card');
    await waitFor(() => expect(document.querySelectorAll('.graph-group__header').length).toBeGreaterThan(1));
    const cardStops = [...document.querySelectorAll('[data-testid="deployment-card"] [role="button"]')].filter((el) => el.getAttribute('tabindex') === '0');
    const groupStops = [...document.querySelectorAll('.graph-group__header')].filter((el) => el.getAttribute('tabindex') === '0');
    expect(cardStops.length + groupStops.length).toBe(1);
    for (const header of document.querySelectorAll('.graph-group__header')) expect(header).toHaveAttribute('role', 'button');
  });

  it('arrows reach a group from a card, make it the one Tab stop, and lead back to a card', async () => {
    serve();
    await renderDeployment();
    await screen.findAllByTestId('deployment-card');
    await waitFor(() => expect(strip('technology.node.vm-a')).not.toBeNull());
    const card = document.querySelector<HTMLElement>('[data-deployment-id="application.applicationcomponent.auth@technology.node.vm-a"] [role="button"]')!;
    card.focus();
    // Up from the instance reaches the header strip of a group above it, within a few presses.
    const isStrip = (el: Element | null) => !!el?.classList.contains('graph-group__header');
    for (let i = 0; i < 6 && !isStrip(document.activeElement); i++) fireEvent.keyDown(document.activeElement!, { key: 'ArrowUp' });
    const reached = document.activeElement as SVGElement;
    expect(isStrip(reached)).toBe(true);
    // The strip is now the one Tab stop; the card is not.
    expect(reached).toHaveAttribute('tabindex', '0');
    expect(document.querySelectorAll('[tabindex="0"].graph-group__header, [data-testid="deployment-card"] [tabindex="0"]')).toHaveLength(1);
    // Down from a strip leads on: to a card, or to a group below it.
    fireEvent.keyDown(reached, { key: 'ArrowDown' });
    expect(document.activeElement).not.toBe(reached);
    expect(document.activeElement?.closest('[data-testid="deployment-card"]') || isStrip(document.activeElement)).toBeTruthy();
  });

  it('selects a group with Enter or Space, and Escape clears it', async () => {
    serve();
    await renderDeployment();
    await screen.findAllByTestId('deployment-card');
    await waitFor(() => expect(strip('technology.node.vm-c')).not.toBeNull());
    const header = strip('technology.node.vm-c')!;
    (header as unknown as HTMLElement).focus();
    fireEvent.keyDown(header, { key: 'Enter' });
    expect(await screen.findByTestId('deployment-details')).toHaveTextContent('Deployment node');
    expect(useUiStore.getState().c4SelectedId).toBe('technology.node.vm-c');
    fireEvent.keyDown(header, { key: 'Escape' });
    await waitFor(() => expect(useUiStore.getState().c4SelectedId).toBeNull());
    fireEvent.keyDown(header, { key: ' ' });
    await waitFor(() => expect(useUiStore.getState().c4SelectedId).toBe('technology.node.vm-c'));
  });

  it('selects the environment with the keyboard', async () => {
    serve();
    await renderDeployment();
    await screen.findAllByTestId('deployment-card');
    await waitFor(() => expect(strip('environment:production')).not.toBeNull());
    fireEvent.keyDown(strip('environment:production')!, { key: 'Enter' });
    await waitFor(() => expect(useUiStore.getState().c4SelectedId).toBe('environment:production'));
  });
});
