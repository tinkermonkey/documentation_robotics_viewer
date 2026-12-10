// @vitest-environment happy-dom
/**
 * CoverageCanvas.spec.tsx — the Architecture view's Coverage level (#718) against the MSW-served model and spec
 * fixtures: the heat map and its totals, opening a pair, the pair's element matrix, the metric and tab controls,
 * and the Rules tab's slot. The numbers are tests/unit/coverage.spec.ts's.
 */

import { describe, it, expect } from 'vitest';
import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';

import { ArchitectureCanvas } from '@/apps/embedded/ui/ArchitectureCanvas';
import { useUiStore } from '@/apps/embedded/ui/uiStore';
import { buildCoverage } from '@/apps/embedded/data/coverage';
import { buildModelIndex } from '@/apps/embedded/data/modelGraph';
import type { SpecPayload } from '@/apps/embedded/data/specGraph';
import type { ModelPayload } from '@/apps/embedded/data/useModel';
import { renderWithProviders } from '../helpers/renderWithProviders';
import { mswServer } from '../helpers/mswServer';
import { derive } from '../unit/c4/fixture';
import modelFixture from '../fixtures/model.json';
import specFixture from '../fixtures/spec.json';

const payload = modelFixture as unknown as ModelPayload;
const coverage = buildCoverage(specFixture as unknown as SpecPayload, derive(payload.nodes, payload.links), buildModelIndex(derive(payload.nodes, payload.links)));
/** A cross-layer pair the model has links in and the spec has link types for. */
const modelled = [...coverage.pairs.values()].find((p) => p.sourceLayer !== p.targetLayer && p.allowed > 0 && p.links.length > 0)!;

async function renderCoverage() {
  renderWithProviders(<ArchitectureCanvas />);
  act(() => useUiStore.getState().showC4('coverage'));
  await screen.findByTestId('coverage-grid');
}

describe('CoverageCanvas', () => {
  it('draws the layer-pair heat map with the cross-layer totals', async () => {
    await renderCoverage();
    expect(screen.getByRole('heading', { name: 'Coverage' })).toBeInTheDocument();
    const t = coverage.totals;
    expect(screen.getByTestId('coverage-kpi-types')).toHaveTextContent(`${t.typesUsed} / ${t.typesAllowed}`);
    expect(screen.getByTestId('coverage-kpi-pairs')).toHaveTextContent(`${t.pairsUsed} / ${t.pairsAllowed}`);
    const cell = screen.getByTestId(`coverage-cell-${modelled.key}`);
    expect(cell).toHaveTextContent(`${modelled.used}/${modelled.allowed}`);
    expect(cell).toHaveAccessibleName(new RegExp(`${modelled.used} of ${modelled.allowed} allowed link`));
    expect(screen.getByTestId('coverage-legend')).toBeInTheDocument();
    // No pair open: no panel.
    expect(screen.queryByTestId('coverage-panel')).not.toBeInTheDocument();
  });

  it('is the Coverage option of the Architecture level control', async () => {
    renderWithProviders(<ArchitectureCanvas />);
    await screen.findByTestId('c4-diagram');
    fireEvent.click(within(screen.getByTestId('c4-level-control')).getByText('Coverage'));
    expect(await screen.findByTestId('coverage-grid')).toBeInTheDocument();
    expect(useUiStore.getState()).toMatchObject({ view: 'architecture', c4Level: 'coverage', c4Scope: null, coverageTab: 'map' });
    fireEvent.click(within(screen.getByTestId('c4-level-control')).getByText('Context'));
    expect(await screen.findByTestId('c4-diagram')).toBeInTheDocument();
  });

  it('opens a pair from the heat map: the panel says what the spec allows and which link types are used', async () => {
    await renderCoverage();
    const before = useUiStore.getState().navSeq;
    fireEvent.click(screen.getByTestId(`coverage-cell-${modelled.key}`));
    const panel = await screen.findByTestId('coverage-panel');
    expect(useUiStore.getState()).toMatchObject({ c4Scope: modelled.key, coverageTab: 'map' });
    expect(useUiStore.getState().navSeq).toBe(before + 1);
    expect(panel).toHaveAttribute('data-pair', modelled.key);
    expect(within(panel).getByTestId('coverage-panel-types')).toHaveTextContent(`${modelled.used} of ${modelled.allowed} link`);
    const rows = within(panel).getAllByTestId('coverage-type');
    expect(rows).toHaveLength(modelled.allowed);
    expect(rows.filter((r) => r.getAttribute('data-used') === 'true')).toHaveLength(modelled.used);
    expect(screen.getByTestId(`coverage-cell-${modelled.key}`)).toHaveAttribute('aria-pressed', 'true');
  });

  it('opens the pair\'s element matrix and comes back', async () => {
    await renderCoverage();
    act(() => useUiStore.getState().showCoverage(modelled.key));
    fireEvent.click(await screen.findByTestId('coverage-open-matrix'));
    expect(await screen.findByTestId('coverage-matrix')).toBeInTheDocument();
    expect(useUiStore.getState().coverageTab).toBe('matrix');
    expect(screen.getByTestId('coverage-panel')).toBeInTheDocument();
    expect(screen.queryByTestId('coverage-grid')).not.toBeInTheDocument();
    fireEvent.click(screen.getByTestId('coverage-back'));
    expect(await screen.findByTestId('coverage-grid')).toBeInTheDocument();
    expect(useUiStore.getState()).toMatchObject({ coverageTab: 'map', c4Scope: modelled.key });
  });

  it('counts links with Heimdall\'s layer heat map when the metric is Links', async () => {
    await renderCoverage();
    fireEvent.click(within(screen.getByTestId('coverage-metric')).getByText('Links'));
    expect(await screen.findByTestId('coverage-links-map')).toBeInTheDocument();
    expect(useUiStore.getState().coverageMetric).toBe('links');
    expect(screen.queryByTestId('coverage-grid')).not.toBeInTheDocument();
  });

  it('leaves a slot for the Rules tab, with the open pair', async () => {
    await renderCoverage();
    act(() => useUiStore.getState().showCoverage(modelled.key));
    fireEvent.click(within(await screen.findByTestId('coverage-tabs')).getByText('Rules'));
    const slot = await screen.findByTestId('coverage-rules-slot');
    expect(slot).toHaveAttribute('data-pair', modelled.key);
    expect(useUiStore.getState().coverageTab).toBe('rules');
    fireEvent.click(within(screen.getByTestId('coverage-tabs')).getByText('Heat map'));
    expect(await screen.findByTestId('coverage-grid')).toBeInTheDocument();
  });

  it('opens the rules for a pair from its panel', async () => {
    await renderCoverage();
    act(() => useUiStore.getState().showCoverage(modelled.key));
    fireEvent.click(await screen.findByTestId('coverage-open-rules'));
    expect(await screen.findByTestId('coverage-rules-slot')).toHaveAttribute('data-pair', modelled.key);
  });

  it('drops a pair the spec and model do not have', async () => {
    await renderCoverage();
    act(() => useUiStore.getState().showCoverage('nope:nada'));
    await waitFor(() => expect(useUiStore.getState().c4Scope).toBeNull());
    expect(screen.queryByTestId('coverage-panel')).not.toBeInTheDocument();
  });

  it('says so when the spec sends no rules', async () => {
    mswServer.use(http.get('*/api/spec', () => HttpResponse.json({ schemas: {} })));
    renderWithProviders(<ArchitectureCanvas />);
    act(() => useUiStore.getState().showC4('coverage'));
    expect(await screen.findByTestId('coverage-no-baseline')).toBeInTheDocument();
  });
});
