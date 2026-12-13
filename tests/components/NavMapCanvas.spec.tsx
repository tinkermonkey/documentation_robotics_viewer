// @vitest-environment happy-dom
/**
 * NavMapCanvas.spec.tsx — the Architecture view's Navigation level (#732) against the viewer's own modelled
 * navigation (tests/fixtures/viewer-navigation.json plus its flow steps), served through MSW: the level control, the
 * pages and sub-views on the real GraphCanvas, per-page expand and collapse, the "Not in tree" block, the details
 * drawer and what triggers a selected navigation. The layout's geometry is tests/unit/navMapLayout.spec.ts's.
 */
import { describe, it, expect } from 'vitest';
import { act, fireEvent, screen, within } from '@testing-library/react';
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
    expect(screen.getByTestId('navmap-footnote')).toHaveTextContent('6 pages · 2 roots · 27 sub-views · 7 routes');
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

  it('says what is missing when the model has no navigation', async () => {
    serve({ nodes: [], links: [] });
    renderWithProviders(<ArchitectureCanvas />);
    act(() => useUiStore.getState().showC4('navigation'));
    expect(await screen.findByTestId('navmap-empty')).toBeInTheDocument();
  });
});
