// @vitest-environment happy-dom
/**
 * DynamicCanvas.spec.tsx — the Architecture view's Dynamic level against the recorded `c4-dynamic` answer
 * (tests/fixtures/c4-dynamic-mapping.json): the scenario in the URL state (the scope) is drawn, the selector
 * lists the scenarios and moves the scope, the steps and the mapping's issues are said, and what the viewer says
 * when the dr CLI has no such mapping, the model has no flows, or a flow has no steps. The diagram is the real
 * Heimdall canvas; geometry is covered by tests/unit/c4/dynamic.spec.ts.
 */
import { describe, it, expect } from 'vitest';
import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { ArchitectureCanvas } from '@/apps/embedded/ui/ArchitectureCanvas';
import { useUiStore } from '@/apps/embedded/ui/uiStore';
import { renderWithProviders } from '../helpers/renderWithProviders';
import { mswServer } from '../helpers/mswServer';
import { FLOW, VIEWER, recordedAnswer, recordedModel } from '../helpers/dynamicMapped';

const project = '*/api/projects/:project/checkouts/:checkout';

/** Serve the recorded model and `c4-dynamic` answer (or `answer`, a status or a function) for the checkout. */
function serve(answer: () => Response | Promise<Response> = () => HttpResponse.json(recordedAnswer())) {
  mswServer.use(
    http.get(`${project}/model`, () => HttpResponse.json(recordedModel())),
    http.get(`${project}/mappings/c4-dynamic`, answer),
  );
}

async function renderDynamic(scope: string | null = null) {
  renderWithProviders(<ArchitectureCanvas />);
  act(() => useUiStore.getState().showC4('dynamic', scope));
}

describe('DynamicCanvas', () => {
  it('draws the scenario the scope names: its participants, an arrow per step, its name and step count', async () => {
    serve();
    await renderDynamic(FLOW.pickCheckout);
    const diagram = await screen.findByTestId('dynamic-diagram');
    expect(diagram).toHaveAttribute('data-scenario', FLOW.pickCheckout);
    expect((await screen.findAllByTestId('dynamic-card')).map((c) => c.getAttribute('data-kind')).sort()).toEqual(['container', 'person']);
    expect(screen.getAllByTestId('dynamic-edge').map((e) => e.getAttribute('data-sequence'))).toEqual(['1', '2', '3']);
    expect(screen.getByRole('heading', { name: /^Dynamic/ })).toBeInTheDocument();
    expect(screen.getByTestId('dynamic-count')).toHaveTextContent('3 steps');
  });

  it('opens on the first scenario when no scope is given, and when the scope names none', async () => {
    serve();
    await renderDynamic();
    expect(await screen.findByTestId('dynamic-diagram')).toHaveAttribute('data-scenario', FLOW.explore);
    // A stale scope is replaced by the scenario drawn.
    await waitFor(() => expect(useUiStore.getState().c4Scope).toBe(FLOW.explore));
    act(() => useUiStore.getState().showC4('dynamic', 'navigation.navigationflow.gone'));
    await waitFor(() => expect(useUiStore.getState().c4Scope).toBe(FLOW.explore));
  });

  it('lists the arrows as text, in order, and the steps in a list under the diagram', async () => {
    serve();
    await renderDynamic(FLOW.explore);
    const list = await screen.findByTestId('dynamic-arrow-list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(5);
    expect(within(list).getAllByRole('listitem')[0]).toHaveTextContent(/^User to Embedded Architecture Viewer: First step/);
    expect(screen.getAllByTestId('dynamic-step')).toHaveLength(5);
    expect(screen.getByTestId('dynamic-footnote')).toHaveTextContent('3 scenarios');
    expect(screen.getByTestId('dynamic-footnote')).toHaveTextContent('2 participants');
  });

  it('shows what the mapping left open as a notice, and offers the flow in the Model view', async () => {
    serve();
    await renderDynamic(FLOW.explore);
    const notice = await screen.findByTestId('dynamic-notice');
    expect(within(notice).getAllByTestId('dynamic-issue').map((e) => e.textContent)).toEqual(
      expect.arrayContaining([expect.stringMatching(/stand-in User/), expect.stringMatching(/stay inside one container/)]),
    );
    expect(screen.getByTestId('dynamic-open-flow')).toBeInTheDocument();
  });

  it('offers a selector over the scenarios, and choosing one moves the scope', async () => {
    serve();
    await renderDynamic(FLOW.explore);
    await screen.findByTestId('dynamic-diagram');
    expect(screen.getByTestId('dynamic-scenario')).toBeInTheDocument();
    act(() => useUiStore.getState().showC4('dynamic', FLOW.askDrBot));
    await waitFor(() => expect(screen.getByTestId('dynamic-diagram')).toHaveAttribute('data-scenario', FLOW.askDrBot));
    expect(useUiStore.getState().c4Scope).toBe(FLOW.askDrBot);
    expect(screen.getAllByTestId('dynamic-edge')).toHaveLength(2);
  });

  it('selects a participant: the drawer says which steps start and end there, and the selection is in the store', async () => {
    serve();
    await renderDynamic(FLOW.explore);
    const card = (await screen.findAllByTestId('dynamic-card')).find((c) => c.getAttribute('data-c4-id') === VIEWER)!;
    fireEvent.click(within(card).getByRole('button'));
    const details = await screen.findByTestId('dynamic-details');
    expect(details).toHaveAttribute('data-kind', 'participant');
    expect(within(details).getAllByTestId('dynamic-details-step')).toHaveLength(5);
    expect(useUiStore.getState().c4SelectedId).toBe(VIEWER);
    fireEvent.click(within(details).getByTestId('dynamic-details-close'));
    await waitFor(() => expect(useUiStore.getState().c4SelectedId).toBeNull());
  });

  it('selects a step: the drawer gives its whole text, and a way to the flow step in the Model view', async () => {
    serve();
    await renderDynamic(FLOW.explore);
    await screen.findByTestId('dynamic-diagram');
    fireEvent.click(screen.getAllByTestId('dynamic-step')[1]);
    const details = await screen.findByTestId('dynamic-details');
    expect(details).toHaveAttribute('data-kind', 'step');
    expect(within(details).getByTestId('dynamic-step-text')).toHaveTextContent(/Second step/);
    expect(within(details).getByTestId('dynamic-step-source-link')).toBeInTheDocument();
    expect(useUiStore.getState().c4SelectedId).toBe('step:2');
  });

  it('opens the scenario that holds an element a link names, with the box selected (?node= by model element id)', async () => {
    serve();
    await renderDynamic(FLOW.explore);
    await screen.findByTestId('dynamic-diagram');
    act(() => useUiStore.getState().restoreC4('dynamic', FLOW.explore, VIEWER, null, null));
    expect(await screen.findByTestId('dynamic-details')).toHaveTextContent('Embedded Architecture Viewer');
  });

  it('says so, and offers the other diagrams, when the dr CLI answers 404 with its mappings', async () => {
    serve(() => HttpResponse.json({ error: "No spec mapping 'c4-dynamic'", mappings: ['c4'] }, { status: 404 }));
    await renderDynamic();
    const message = await screen.findByTestId('dynamic-unavailable');
    expect(message).toHaveTextContent('can’t draw the Dynamic diagram yet');
    expect(message).toHaveTextContent('c4-dynamic');
    expect(screen.queryByTestId('dynamic-diagram')).not.toBeInTheDocument();
    expect(screen.queryByTestId('dynamic-error')).not.toBeInTheDocument();
    fireEvent.click(within(screen.getByTestId('c4-level-control')).getByText('Containers'));
    expect(useUiStore.getState().c4Level).toBe('container');
  });

  it('says the same when the route itself is missing (a plain 404)', async () => {
    serve(() => new Response('Not Found', { status: 404, headers: { 'content-type': 'text/plain' } }));
    await renderDynamic();
    expect(await screen.findByTestId('dynamic-unavailable')).toBeInTheDocument();
    expect(screen.queryByTestId('dynamic-error')).not.toBeInTheDocument();
  });

  it('is an error, not an unavailable mapping, when the read fails otherwise', async () => {
    serve(() => HttpResponse.json({ error: 'boom' }, { status: 500 }));
    await renderDynamic();
    expect(await screen.findByTestId('dynamic-error', undefined, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.queryByTestId('dynamic-unavailable')).not.toBeInTheDocument();
  });

  it('says what the diagram is built from when the model has no flow', async () => {
    const answer = recordedAnswer();
    answer.sequences = [];
    serve(() => HttpResponse.json(answer));
    await renderDynamic();
    expect(await screen.findByTestId('dynamic-empty')).toHaveTextContent('navigation flows');
    expect(screen.queryByTestId('dynamic-diagram')).not.toBeInTheDocument();
    expect(screen.queryByTestId('dynamic-scenario')).not.toBeInTheDocument();
  });

  it('says a flow has no steps, and still shows what the mapping noted', async () => {
    const answer = recordedAnswer();
    answer.sequences = [
      { id: 'navigation.navigationflow.empty-flow', name: 'Empty Flow', rule: 'sequence.navigation-flow', sources: [], participants: [], steps: [], issues: ['this flow has no steps'] },
    ];
    serve(() => HttpResponse.json(answer));
    await renderDynamic();
    expect(await screen.findByTestId('dynamic-no-steps')).toHaveTextContent('Empty Flow has no steps');
    expect(screen.getByTestId('dynamic-notice')).toHaveTextContent('this flow has no steps');
    expect(screen.queryByTestId('dynamic-diagram')).not.toBeInTheDocument();
  });
});

describe('DynamicCanvas — keyboard', () => {
  const cardButton = (id: string) => document.querySelector<HTMLElement>(`[data-c4-id="${id}"] [role="button"]`)!;

  it('keeps the cards to ONE Tab stop, and arrows move focus from one card to the next', async () => {
    serve();
    await renderDynamic(FLOW.explore);
    await screen.findAllByTestId('dynamic-card');
    await waitFor(() => expect(cardButton(VIEWER)).not.toBeNull());
    const stops = [...document.querySelectorAll('[data-testid="dynamic-card"] [role="button"]')].filter((el) => el.getAttribute('tabindex') === '0');
    expect(stops).toHaveLength(1);
    const person = cardButton('person:user');
    person.focus();
    fireEvent.keyDown(person, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(cardButton(VIEWER));
    expect(cardButton(VIEWER)).toHaveAttribute('tabindex', '0');
    expect(cardButton('person:user')).toHaveAttribute('tabindex', '-1');
  });

  it('selects a card with Enter or Space, and Escape clears it', async () => {
    serve();
    await renderDynamic(FLOW.explore);
    await screen.findAllByTestId('dynamic-card');
    await waitFor(() => expect(cardButton(VIEWER)).not.toBeNull());
    const viewer = cardButton(VIEWER);
    viewer.focus();
    fireEvent.keyDown(viewer, { key: 'Enter' });
    expect(await screen.findByTestId('dynamic-details')).toHaveTextContent('Embedded Architecture Viewer');
    expect(useUiStore.getState().c4SelectedId).toBe(VIEWER);
    fireEvent.keyDown(viewer, { key: 'Escape' });
    await waitFor(() => expect(useUiStore.getState().c4SelectedId).toBeNull());
    fireEvent.keyDown(viewer, { key: ' ' });
    await waitFor(() => expect(useUiStore.getState().c4SelectedId).toBe(VIEWER));
  });

  it('reaches every step from the keyboard through the steps list, which selects the step', async () => {
    serve();
    await renderDynamic(FLOW.explore);
    await screen.findByTestId('dynamic-diagram');
    const steps = screen.getAllByTestId('dynamic-step');
    expect(steps.every((b) => b.tagName === 'BUTTON')).toBe(true);
    fireEvent.click(steps[3]);
    await waitFor(() => expect(useUiStore.getState().c4SelectedId).toBe('step:4'));
  });
});
