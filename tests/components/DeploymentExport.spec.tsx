// @vitest-environment happy-dom
/**
 * DeploymentExport.spec.tsx — the Deployment level's Export menu: the four formats downloaded as
 * `deployment-<environment>.<ext>`, holding the environment on screen. The PNG rasteriser (a browser canvas)
 * is stubbed.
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
import { recordedAnswer, recordedModel } from '../helpers/deploymentMapped';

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
    http.get('*/api/projects/:project/checkouts/:checkout/model', () => HttpResponse.json(recordedModel())),
    http.get('*/api/projects/:project/checkouts/:checkout/mappings/c4-deployment', () => HttpResponse.json(recordedAnswer())),
  );
});
afterEach(() => {
  vi.restoreAllMocks();
  png.mockClear();
});

async function exportAs(id: string) {
  renderWithProviders(<ArchitectureCanvas />);
  act(() => useUiStore.getState().showC4('deployment'));
  await screen.findByTestId('deployment-diagram');
  fireEvent.click(screen.getByTestId('row-menu-trigger'));
  await waitFor(() => expect(screen.getByTestId(`row-menu-action-${id}`)).not.toBeDisabled());
  fireEvent.click(screen.getByTestId(`row-menu-action-${id}`));
  await waitFor(() => expect(downloads).toHaveLength(1));
  return downloads[0];
}

describe('Deployment export', () => {
  it('downloads the SVG of the environment on screen', async () => {
    const file = await exportAs('svg');
    expect(file.name).toBe('deployment-production.svg');
    const text = await file.blob.text();
    expect(text).toContain('Deployment diagram of the production environment');
    expect(text).toContain('Prod Cluster');
  });

  it('downloads a PNG made from that SVG', async () => {
    const file = await exportAs('png');
    expect(file.name).toBe('deployment-production.png');
    expect(png).toHaveBeenCalledOnce();
  });

  it('downloads a Structurizr workspace', async () => {
    const file = await exportAs('structurizr');
    expect(file.name).toBe('deployment-production.dsl');
    expect(await file.blob.text()).toContain('deploymentEnvironment "production"');
  });

  it('downloads C4-PlantUML', async () => {
    const file = await exportAs('plantuml');
    expect(file.name).toBe('deployment-production.puml');
    expect(await file.blob.text()).toContain('C4_Deployment.puml');
  });
});
