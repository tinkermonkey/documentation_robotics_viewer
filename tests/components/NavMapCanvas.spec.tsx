// @vitest-environment happy-dom
/**
 * NavMapCanvas.spec.tsx — the Architecture view's Navigation level (#732) against the viewer's own modelled
 * navigation (tests/fixtures/viewer-navigation.json plus its flow steps), served through MSW: the level control, the
 * pages and sub-views on the real GraphCanvas, per-page expand and collapse, the "Not in tree" block, the details
 * drawer and what triggers a selected navigation. The layout's geometry is tests/unit/navMapLayout.spec.ts's.
 */
import { describe, it, expect } from 'vitest';
import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';

import { ArchitectureCanvas } from '@/apps/embedded/ui/ArchitectureCanvas';
import { useUiStore } from '@/apps/embedded/ui/uiStore';
import { renderWithProviders } from '../helpers/renderWithProviders';
import { mswServer } from '../helpers/mswServer';
import navigation from '../fixtures/viewer-navigation.json';
import flow from '../fixtures/viewer-navigation-flow.json';

const payload = { nodes: [...navigation.nodes, ...flow.nodes], links: [...navigation.links, ...flow.links] };

function serve(model: object = payload) {
  mswServer.use(http.get('*/api/projects/:project/checkouts/:checkout/model', () => HttpResponse.json(model)));
}

async function renderNavigation() {
  renderWithProviders(<ArchitectureCanvas />);
  act(() => useUiStore.getState().showC4('navigation'));
  await screen.findByTestId('navmap');
}

const pageCard = (name: string) => screen.getAllByTestId('navmap-page').find((p) => p.textContent?.includes(name))!;

describe('NavMapCanvas', () => {
  it('is the Navigation option of the Architecture level control', async () => {
    serve();
    renderWithProviders(<ArchitectureCanvas />);
    await screen.findByTestId('c4-diagram');
    fireEvent.click(within(screen.getByTestId('c4-level-control')).getByText('Navigation'));
    expect(await screen.findByTestId('navmap')).toBeInTheDocument();
    expect(useUiStore.getState()).toMatchObject({ view: 'architecture', c4Level: 'navigation' });
    expect(screen.getByRole('heading', { name: 'Navigation' })).toBeInTheDocument();
    fireEvent.click(within(screen.getByTestId('c4-level-control')).getByText('Context'));
    expect(await screen.findByTestId('c4-diagram')).toBeInTheDocument();
  });

  it('draws a card per page and a pill per sub-view, with the footnote counts', async () => {
    serve();
    await renderNavigation();
    expect(screen.getAllByTestId('navmap-page')).toHaveLength(6);
    expect(screen.getAllByTestId('navmap-subview')).toHaveLength(30);
    expect(screen.getByTestId('navmap-summary')).toHaveTextContent(/6 pages.*2 roots.*27 sub-views.*4 not in tree.*7 routes/);
    expect(pageCard('Architecture View')).toHaveTextContent('11 views');
  });

  it('lists the views no route reaches under "Not in tree", not on the canvas', async () => {
    serve();
    await renderNavigation();
    const block = screen.getByTestId('navmap-orphans');
    const names = within(block).getAllByTestId('navmap-orphan').map((o) => o.textContent);
    expect(names).toHaveLength(4);
    expect(names.join(' ')).toContain('Topbar Search');
  });

  it('collapses and expands one page without touching the others', async () => {
    serve();
    await renderNavigation();
    const toggle = within(pageCard('Architecture View').closest('[data-testid="navmap-page-node"]') as HTMLElement).getByTestId(
      'navmap-page-toggle',
    );
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(toggle);
    expect(screen.getAllByTestId('navmap-subview')).toHaveLength(19);
    expect(screen.getAllByTestId('navmap-page')).toHaveLength(6);
    expect(pageCard('Architecture View')).toHaveTextContent('11 views hidden');
    fireEvent.click(
      within(pageCard('Architecture View').closest('[data-testid="navmap-page-node"]') as HTMLElement).getByTestId('navmap-page-toggle'),
    );
    expect(screen.getAllByTestId('navmap-subview')).toHaveLength(30);
  });

  it('a click on a page opens its details, with the routes it takes part in, and Open in Model', async () => {
    serve();
    await renderNavigation();
    fireEvent.click(pageCard('Architecture View'));
    const drawer = await screen.findByTestId('navmap-details');
    expect(drawer).toHaveAttribute('data-kind', 'node');
    expect(within(drawer).getByTestId('navmap-details-name')).toHaveTextContent('Architecture View');
    expect(within(drawer).getAllByTestId('navmap-details-route').map((r) => r.textContent)).toEqual([
      expect.stringContaining('Changesets View'),
      expect.stringContaining('Changesets View'),
      expect.stringContaining('Model View'),
    ]);
    expect(within(drawer).getByTestId('navmap-details-open')).toBeInTheDocument();
    fireEvent.click(within(drawer).getByRole('button', { name: 'Close the details' }));
    expect(screen.queryByTestId('navmap-details')).not.toBeInTheDocument();
  });

  it('selecting a route says what triggers it, from the modelled flow step', async () => {
    serve();
    await renderNavigation();
    fireEvent.click(pageCard('Checkout Shell View'));
    let drawer = await screen.findByTestId('navmap-details');
    fireEvent.click(within(drawer).getAllByTestId('navmap-details-route').find((r) => r.textContent?.includes('Checkout Picker View'))!);
    drawer = await screen.findByTestId('navmap-details');
    expect(drawer).toHaveAttribute('data-kind', 'edge');
    expect(within(drawer).getByTestId('navmap-trigger-panel')).toBeInTheDocument();
    expect(within(drawer).getAllByTestId('navmap-trigger').map((t) => t.textContent)).toEqual([expect.stringContaining('Picker Entry Step')]);
  });

  it('says so when the model has no flow step for a route', async () => {
    serve();
    await renderNavigation();
    fireEvent.click(pageCard('Model View'));
    const drawer = await screen.findByTestId('navmap-details');
    fireEvent.click(within(drawer).getAllByTestId('navmap-details-route').find((r) => r.textContent?.includes('Schema View'))!);
    expect(await screen.findByTestId('navmap-trigger-none')).toHaveTextContent('no flow step');
  });

  it('collapsing the page of a selected sub-view moves the selection to the page', async () => {
    serve();
    await renderNavigation();
    const node = () => pageCard('Architecture View').closest('[data-testid="navmap-page-node"]') as HTMLElement;
    const pill = screen.getAllByTestId('navmap-subview').find((p) => p.textContent?.includes('Coverage Canvas'))!;
    fireEvent.click(pill);
    expect(await screen.findByTestId('navmap-details-name')).toHaveTextContent('Coverage Canvas');
    fireEvent.click(within(node()).getByTestId('navmap-page-toggle'));
    expect(pageCard('Architecture View').getAttribute('aria-pressed')).toBe('true');
  });

  it('states the counts and the legend in the summary strip, and a flat model says it is flat', async () => {
    serve();
    await renderNavigation();
    const strip = screen.getByTestId('navmap-summary');
    expect(within(strip).getByTestId('navmap-summary-pages')).toHaveTextContent('6 pages');
    expect(within(strip).getByTestId('navmap-summary-orphans')).toHaveTextContent('4 not in tree');
    expect(within(strip).getByTestId('navmap-summary-shared')).toHaveTextContent('3 shared');
    expect(within(strip).getByTestId('navmap-summary-routes')).toHaveTextContent('7 routes · on demand');
    expect(screen.queryByTestId('navmap-summary-notes')).not.toBeInTheDocument();
  });

  it('reads a model with no route hierarchy as a flat row of roots', async () => {
    const without = { ...payload, links: payload.links.filter((l) => l.type !== 'aggregates') };
    serve(without);
    await renderNavigation();
    expect(screen.getByTestId('navmap-summary-notes')).toHaveTextContent(/pages are a flat row of roots/);
  });

  it('the Routes control changes what the map draws without touching the layout, and Off hides the lines', async () => {
    serve();
    await renderNavigation();
    expect(screen.getByTestId('navmap')).toHaveAttribute('data-routes', 'demand');
    const control = screen.getByTestId('navmap-routes-control');
    fireEvent.click(within(control).getByRole('radio', { name: 'All' }));
    expect(screen.getByTestId('navmap')).toHaveAttribute('data-routes', 'all');
    expect(screen.getByTestId('navmap-summary-routes')).toHaveTextContent('all shown');
    fireEvent.click(within(control).getByRole('radio', { name: 'Off' }));
    expect(screen.getByTestId('navmap')).toHaveClass('navmap--routes-off');
    expect(screen.getByTestId('navmap-summary-routes')).toHaveTextContent('hidden');
  });

  it('Collapse all hides every page\'s views and Expand all brings them back', async () => {
    serve();
    await renderNavigation();
    fireEvent.click(screen.getByTestId('navmap-collapse-all'));
    expect(screen.queryAllByTestId('navmap-subview')).toHaveLength(0);
    expect(screen.getAllByTestId('navmap-page')).toHaveLength(6);
    expect(screen.getByTestId('navmap-collapse-all')).toBeDisabled();
    fireEvent.click(screen.getByTestId('navmap-expand-all'));
    expect(screen.getAllByTestId('navmap-subview')).toHaveLength(30);
    expect(screen.getByTestId('navmap-expand-all')).toBeDisabled();
  });

  it('Find opens the page holding a match and marks it; clearing it puts the collapse back', async () => {
    serve();
    await renderNavigation();
    fireEvent.click(screen.getByTestId('navmap-collapse-all'));
    const input = within(screen.getByTestId('navmap-find')).getByTestId('filter-bar-search');
    fireEvent.change(input, { target: { value: 'heat map' } });
    const pills = screen.getAllByTestId('navmap-subview');
    expect(pills.length).toBeGreaterThan(0);
    const hit = pills.find((p) => p.querySelector('mark.navmap-hit'));
    expect(hit).toBeDefined();
    expect(hit!.getAttribute('aria-label')).toContain('matches the search');
    expect(pageCard('Architecture View')).toHaveTextContent('11 views');
    expect(screen.getByTestId('navmap-find-status')).toHaveTextContent('1 match in 1 page');
    fireEvent.change(input, { target: { value: '' } });
    expect(screen.queryAllByTestId('navmap-subview')).toHaveLength(0);
  });

  it('names the Find input for a screen reader', async () => {
    serve();
    await renderNavigation();
    expect(within(screen.getByTestId('navmap-find')).getByTestId('filter-bar-search')).toHaveAccessibleName('Find a page or view on the map');
  });

  it('says there is no match', async () => {
    serve();
    await renderNavigation();
    fireEvent.change(within(screen.getByTestId('navmap-find')).getByTestId('filter-bar-search'), { target: { value: 'zzzzqx' } });
    expect(screen.getByTestId('navmap-find-status')).toHaveTextContent('No match');
  });

  it('the selection is the Architecture view\'s: a click writes it, a restored one opens the details', async () => {
    serve();
    await renderNavigation();
    fireEvent.click(pageCard('Schema View'));
    const id = useUiStore.getState().c4SelectedId;
    expect(id).toBeTruthy();
    expect(useUiStore.getState().graphMove).toMatchObject({ kind: 'select', target: id });
    act(() => useUiStore.getState().restoreC4('navigation', null, null, null, null));
    expect(screen.queryByTestId('navmap-details')).not.toBeInTheDocument();
    act(() => useUiStore.getState().restoreC4('navigation', null, id, null, null));
    expect(await screen.findByTestId('navmap-details-name')).toHaveTextContent('Schema View');
    expect(pageCard('Schema View').getAttribute('aria-pressed')).toBe('true');
  });

  it('lets go of a restored selection the map does not hold, without a history step', async () => {
    serve();
    await renderNavigation();
    const seq = useUiStore.getState().graphMove?.seq ?? 0;
    act(() => useUiStore.getState().restoreC4('navigation', null, 'not-in-this-model', null, null));
    await waitFor(() => expect(useUiStore.getState().c4SelectedId).toBeNull());
    expect(useUiStore.getState().graphMove?.seq ?? 0).toBe(seq);
  });

  it('keyboard: one card is in the Tab order, Enter selects it and Escape clears it', async () => {
    serve();
    await renderNavigation();
    const cards = () => [...document.querySelectorAll<HTMLElement>('[data-navmap-card]')];
    expect(cards().filter((c) => c.tabIndex === 0)).toHaveLength(1);
    const card = pageCard('Model View');
    fireEvent.focus(card);
    expect(cards().filter((c) => c.tabIndex === 0)).toEqual([card]);
    fireEvent.keyDown(card, { key: 'Enter' });
    expect(await screen.findByTestId('navmap-details-name')).toHaveTextContent('Model View');
    expect(card).toHaveAttribute('aria-pressed', 'true');
    fireEvent.keyDown(card, { key: 'Escape' });
    expect(screen.queryByTestId('navmap-details')).not.toBeInTheDocument();
    fireEvent.keyDown(card, { key: ' ' });
    expect(await screen.findByTestId('navmap-details')).toBeInTheDocument();
  });

  it('the views not in the tree are cards too: focus, Enter, and the same roving Tab stop', async () => {
    serve();
    await renderNavigation();
    const orphan = screen.getAllByTestId('navmap-orphan')[0];
    fireEvent.focus(orphan);
    expect(orphan.tabIndex).toBe(0);
    fireEvent.keyDown(orphan, { key: 'Enter' });
    expect(await screen.findByTestId('navmap-details')).toHaveAttribute('data-kind', 'node');
    expect(orphan).toHaveAttribute('aria-pressed', 'true');
  });

  it('says what is missing when the model has no navigation', async () => {
    serve({ nodes: [], links: [] });
    renderWithProviders(<ArchitectureCanvas />);
    act(() => useUiStore.getState().showC4('navigation'));
    expect(await screen.findByTestId('navmap-empty')).toBeInTheDocument();
  });
});
