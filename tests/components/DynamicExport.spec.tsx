// @vitest-environment happy-dom
/**
 * DynamicExport.spec.tsx — the Dynamic level's Export menu over the recorded `c4-dynamic` answer: the four formats
 * downloaded as `dynamic-<scenario>.<ext>`, holding the scenario on screen with its numbered steps, disabled until the
 * diagram is laid out, with a polite status line after each download (or a failure). The PNG rasteriser (a browser
 * canvas) is stubbed.
 */
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';

const png = vi.hoisted(() => vi.fn(async () => new Blob(['png'], { type: 'image/png' })));
vi.mock('@/apps/embedded/data/c4/c4Export', async (original) => ({
  ...(await original<typeof import('@/apps/embedded/data/c4/c4Export')>()),
  toPng: png,
}));

import { ArchitectureCanvas } from '@/apps/embedded/ui/ArchitectureCanvas';
import { useUiStore } from '@/apps/embedded/ui/uiStore';
import { renderWithProviders } from '../helpers/renderWithProviders';
import { mswServer } from '../helpers/mswServer';
import { FLOW, recordedAnswer, recordedModel } from '../helpers/dynamicMapped';

const project = '*/api/projects/:project/checkouts/:checkout';
const FILE = 'dynamic-pick-a-checkout-flow';

let downloads: { name: string; blob: Blob }[] = [];
beforeEach(() => {
  downloads = [];
  const blobs = new Map<string, Blob>();
  let n = 0;
  vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
    const url = `blob:test/${n++}`;
    blobs.set(url, blob as Blob);
    return url;
  });
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
    downloads.push({ name: this.download, blob: blobs.get(this.getAttribute('href') ?? '')! });
  });
  mswServer.use(
    http.get(`${project}/model`, () => HttpResponse.json(recordedModel())),
    http.get(`${project}/mappings/c4-dynamic`, () => HttpResponse.json(recordedAnswer())),
  );
});
afterEach(() => {
  vi.restoreAllMocks();
  png.mockClear();
});

const trigger = () => screen.getByTestId('row-menu-trigger');
const item = (id: string) => screen.getByTestId(`row-menu-action-${id}`);

async function renderDynamic() {
  renderWithProviders(<ArchitectureCanvas />);
  act(() => useUiStore.getState().showC4('dynamic', FLOW.pickCheckout));
  await screen.findByTestId('c4-export');
}

async function exportAs(id: string) {
  await renderDynamic();
  await screen.findByTestId('dynamic-diagram');
  fireEvent.click(trigger());
  await waitFor(() => expect(item(id)).not.toBeDisabled());
  fireEvent.click(item(id));
  await waitFor(() => expect(downloads).toHaveLength(1));
  return downloads[0];
}

describe('Dynamic export', () => {
  it('offers the four formats, all disabled until the diagram is laid out', async () => {
    await renderDynamic();
    fireEvent.click(trigger());
    const items = screen.getAllByRole('menuitem');
    expect(items.map((i) => i.textContent)).toEqual(['SVG image', 'PNG image (2x)', 'Structurizr DSL', 'C4-PlantUML']);
    for (const i of items) expect(i).toBeDisabled();
    await screen.findByTestId('dynamic-diagram');
    await waitFor(() => expect(item('svg')).not.toBeDisabled());
  });

  it('downloads the SVG of the scenario on screen, with its numbered steps, and says so', async () => {
    const file = await exportAs('svg');
    expect(file.name).toBe(`${FILE}.svg`);
    expect(file.blob.type).toBe('image/svg+xml');
    const svg = await file.blob.text();
    expect(svg.match(/data-c4="card"/g)).toHaveLength(screen.getAllByTestId('dynamic-card').length);
    expect(svg.match(/data-dynamic="edge"/g)).toHaveLength(screen.getAllByTestId('dynamic-edge').length);
    for (const edge of screen.getAllByTestId('dynamic-edge')) expect(svg).toContain(`data-sequence="${edge.getAttribute('data-sequence')}"`);
    await waitFor(() => expect(screen.getByTestId('c4-export-status')).toHaveTextContent(`Downloaded ${FILE}.svg`));
    expect(screen.getByTestId('c4-export-status')).toHaveAttribute('aria-live', 'polite');
  });

  it('downloads a PNG made from that SVG', async () => {
    const file = await exportAs('png');
    expect(file.name).toBe(`${FILE}.png`);
    expect(png).toHaveBeenCalledWith(expect.stringContaining('data-dynamic="edge"'), expect.any(Number), expect.any(Number), 2);
  });

  it('downloads a Structurizr workspace with a dynamic view of the steps in order', async () => {
    const file = await exportAs('structurizr');
    expect(file.name).toBe(`${FILE}.dsl`);
    const dsl = await file.blob.text();
    expect(dsl).toMatch(/^workspace /m);
    expect(dsl).toMatch(/^ {4}dynamic \w+ "/m);
    expect([...dsl.matchAll(/^ {6}(\d+): /gm)].map((m) => m[1])).toEqual(['1', '2', '3']);
  });

  it('downloads C4-PlantUML with the C4_Dynamic include and a numbered Rel per step', async () => {
    const file = await exportAs('plantuml');
    expect(file.name).toBe(`${FILE}.puml`);
    const puml = await file.blob.text();
    expect(puml).toContain('C4_Dynamic.puml');
    expect([...puml.matchAll(/\$index="(\d+)"/g)].map((m) => m[1])).toEqual(['1', '2', '3']);
  });

  it('says so when an export fails, and downloads nothing', async () => {
    png.mockRejectedValueOnce(new Error('no canvas'));
    await renderDynamic();
    await screen.findByTestId('dynamic-diagram');
    fireEvent.click(trigger());
    await waitFor(() => expect(item('png')).not.toBeDisabled());
    fireEvent.click(item('png'));
    await waitFor(() => expect(screen.getByTestId('c4-export-status')).toHaveTextContent(`Couldn't export ${FILE}.png: no canvas`));
    expect(downloads).toHaveLength(0);
  });

  it('names the file after the scenario chosen', async () => {
    await renderDynamic();
    await screen.findByTestId('dynamic-diagram');
    act(() => useUiStore.getState().showC4('dynamic', FLOW.askDrBot));
    await waitFor(() => expect(screen.getByTestId('dynamic-diagram')).toHaveAttribute('data-scenario', FLOW.askDrBot));
    fireEvent.click(trigger());
    await waitFor(() => expect(item('svg')).not.toBeDisabled());
    fireEvent.click(item('svg'));
    await waitFor(() => expect(downloads).toHaveLength(1));
    expect(downloads[0].name).toBe('dynamic-ask-drbot-flow.svg');
  });
});
