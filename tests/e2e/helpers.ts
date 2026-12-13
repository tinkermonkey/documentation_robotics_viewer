/**
 * Shared E2E helpers (Phase D) — Playwright only.
 *
 * These run against the REAL `dr serve` central process that
 * `scripts/e2e-server.sh` boots for `playwright.config.ts`: the built bundle and
 * a clone of the repo's committed `.dr` model, as the one checkout (`main`) of
 * the one project (`viewer`) of a scratch farm, on port 8099. The specs' `test`
 * (./fixtures) carries its token.
 */

import { type Page, type Locator, type APIRequestContext, expect } from '@playwright/test';
import { e2eServer, scopedApi } from './server';

/** The dedicated E2E base URL (mirrors playwright.config.ts). */
export const BASE_URL = `http://localhost:${process.env.E2E_PORT ?? 8099}`;

/** Every page of the SPA belongs to a checkout: the scratch farm's only one. A constant, not read from
 *  e2eServer(), because specs read ROUTES while Playwright collects tests, before the server runs;
 *  fixtures.ts checks it against the server. */
export const CHECKOUT = '#/p/viewer/c/main';

/** Hash routes of the SPA. */
export const ROUTES = {
  model: `${CHECKOUT}/model/graph`,
  spec: `${CHECKOUT}/spec/graph`,
  changesets: `${CHECKOUT}/changesets/list`,
  architecture: `${CHECKOUT}/architecture/diagram`,
} as const;

/** URL of the checkout's own data: `/api/projects/viewer/checkouts/main<suffix>` (e.g. `/model`). */
export const api = scopedApi;

/** The 12-layer domain palette (slug → hex), verbatim from `ui/domain.ts`. */
export const DOMAIN_HEX: Record<string, string> = {
  motivation: '#8B5CF6',
  business: '#F59E0B',
  security: '#F43F5E',
  application: '#818CF8',
  technology: '#22D3EE',
  api: '#10B981',
  'data-model': '#2DD4BF',
  'data-store': '#38BDF8',
  ux: '#F472B6',
  navigation: '#A78BFA',
  apm: '#FB923C',
  testing: '#4ADE80',
};

/** Convert a `#RRGGBB` hex to a CSS `rgb(r, g, b)` string. */
export function hexToRgb(hex: string): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Navigate to a hash route (one of ROUTES, with or without a `?` search) and
 * wait for the shell to mount: the deep-link path the router supports.
 */
export async function gotoView(page: Page, route: string): Promise<void> {
  await page.goto(`/${route}`);
  await expect(page.getByTestId('app-shell')).toBeVisible();
}

/**
 * Live `/api/model` payload (deterministic: 285 nodes / 445 links / 12 layers).
 */
export async function fetchModel(request: APIRequestContext): Promise<{
  nodes: Array<{ id: string; layer_id: string; type: string; name: string }>;
  links: Array<{ id: string; source: string; target: string; type: string }>;
}> {
  const res = await request.get(api('/model'));
  expect(res.ok()).toBeTruthy();
  return res.json();
}

/** Per-layer element counts from the live model. */
export async function layerCounts(
  request: APIRequestContext,
): Promise<Record<string, number>> {
  const model = await fetchModel(request);
  const counts: Record<string, number> = {};
  for (const node of model.nodes) {
    counts[node.layer_id] = (counts[node.layer_id] ?? 0) + 1;
  }
  return counts;
}

/**
 * How many node types the live spec declares for a layer (its `nodeSchemas`).
 * Read it rather than hard-coding it: a dr CLI release can bump the spec and add
 * a type (CLI 0.6.0's spec 0.14.0 gave Application a 10th).
 */
export async function nodeTypeCount(request: APIRequestContext, layerId: string): Promise<number> {
  const res = await request.get(`${BASE_URL}/api/spec`);
  expect(res.ok()).toBeTruthy();
  const spec = (await res.json()) as {
    schemas: Record<string, { layer?: { id?: string }; nodeSchemas?: Record<string, unknown> }>;
  };
  const entry = Object.values(spec.schemas).find((s) => s?.layer?.id === layerId);
  expect(entry, `no schema for layer ${layerId}`).toBeTruthy();
  return Object.keys(entry?.nodeSchemas ?? {}).length;
}

/**
 * Whether the dr CLI serves the C4 mapping (`GET .../mappings/c4`, dr CLI 0.12.0): the Architecture view
 * draws from it. An older CLI answers 404 or 405, so the specs that need it skip with that reason instead
 * of failing, and run as soon as the CLI in use has the route (CI installs the latest published one).
 */
export async function c4MappingAvailable(request: APIRequestContext): Promise<boolean> {
  const res = await request.get(scopedApi('/mappings/c4'));
  return res.status() !== 404 && res.status() !== 405;
}

/**
 * Whether the dr CLI in use has the `c4-deployment` spec mapping (GET .../mappings/c4-deployment): the Deployment
 * diagram reads it. A CLI released before it answers 404 (a missing route, or `No spec mapping`), so the specs
 * that need the real answer skip with that reason; they run against a dr CLI built from documentation_robotics
 * main (`DR_CLI="node <repo>/cli/dist/cli.js"`) or any later release.
 */
export async function deploymentMappingAvailable(request: APIRequestContext): Promise<boolean> {
  const res = await request.get(scopedApi('/mappings/c4-deployment'));
  return res.ok();
}

/**
 * Whether the dr CLI in use has the `c4-dynamic` spec mapping (GET .../mappings/c4-dynamic): the Dynamic diagram's
 * reading. It is in dr CLI 0.17.0 and later; an older CLI answers 404 and the real-CLI tests skip with the reason.
 */
export async function dynamicMappingAvailable(request: APIRequestContext): Promise<boolean> {
  const res = await request.get(scopedApi('/mappings/c4-dynamic'));
  return res.ok();
}

/**
 * Chat SDK availability gate, read over the WebSocket JSON-RPC `chat.status`
 * method (there is no REST equivalent). Returns `false` if the SDK is
 * unavailable or the probe times out, so the chat spec can skip cleanly.
 */
export async function chatSdkAvailable(page: Page): Promise<boolean> {
  return page.evaluate(({ base, project, checkout }) => {
    return new Promise<boolean>((resolve) => {
      try {
        const wsUrl = base.replace(/^http/, 'ws') + '/ws';
        const ws = new WebSocket(wsUrl, ['token', localStorage.getItem('dr_auth_token') ?? 'none']);
        const done = (v: boolean) => {
          try {
            ws.close();
          } catch {
            /* ignore */
          }
          resolve(v);
        };
        const timer = setTimeout(() => done(false), 8000);
        ws.onopen = () => {
          ws.send(
            JSON.stringify({
              jsonrpc: '2.0',
              id: 99,
              method: 'chat.status',
              params: { project, checkout },
            }),
          );
        };
        ws.onmessage = (ev) => {
          try {
            const msg = JSON.parse(ev.data as string);
            if (msg.id === 99 && msg.result) {
              clearTimeout(timer);
              done(Boolean(msg.result.sdk_available ?? msg.result.sdkAvailable));
            }
          } catch {
            /* ignore non-JSON frames */
          }
        };
        ws.onerror = () => {
          clearTimeout(timer);
          done(false);
        };
      } catch {
        resolve(false);
      }
    });
  }, { base: BASE_URL, project: e2eServer().project, checkout: e2eServer().checkout });
}

/**
 * The element rows of the nav tree: the nested rows (a row with no `data-testid`: the groups and the
 * Architecture / changeset rows carry one) that follow `start` in the document. The Sidebar renders a
 * parent's children as its following siblings, so "under this row" is "after this row".
 */
export function rowsAfter(start: Locator): Locator {
  return start.locator(
    'xpath=following::button[contains(@class,"sidebar__item--nested") and not(@data-testid)]',
  );
}

/** A nav-tree layer's label button: the row that selects it. `section` picks Model (first) or Schema (last). */
export function layerLabel(page: Page, label: string, section: 'model' | 'spec' = 'model'): Locator {
  const buttons = page.getByRole('button', { name: new RegExp(`^${label} \\d+$`, 'i') });
  return section === 'model' ? buttons.first() : buttons.last();
}

/**
 * Leave a nav-tree layer expanded and selected, and return its first element
 * row: for Model, the first element of the layer's first (A–Z) node-type
 * group, opened here (#592: groups start collapsed); for Schema, the layer's
 * first node-type row.
 *
 * Clicking a layer's label TOGGLES it (and selects the layer when expanding;
 * its chevron only toggles), and the app's default selection may have already
 * expanded it, so a blind click could collapse it instead. `label` is the
 * layer's display label (e.g. 'Data Model', 'APM'). The same label appears under
 * Model and Schema when both sections are open; `section` picks which (Model
 * rows come first).
 */
export async function openLayer(
  page: Page,
  label: string,
  section: 'model' | 'spec' = 'model',
): Promise<Locator> {
  const button = layerLabel(page, label, section);
  const toggles = page.getByRole('button', { name: new RegExp(`^(Expand|Collapse) ${label}$`, 'i') });
  const toggle = section === 'model' ? toggles.first() : toggles.last();
  // The app's default selection expands a layer shortly after load; wait for it
  // to land (it writes ?layer=) so it can't toggle the row under us.
  await expect(page).toHaveURL(/[?&]layer=/);
  await expect(toggle).toBeVisible();
  if ((await toggle.getAttribute('aria-expanded')) === 'true') {
    await button.click(); // collapse
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  }
  await expect(async () => {
    if ((await toggle.getAttribute('aria-expanded')) !== 'true') await button.click(); // expand + select the layer
    await expect(toggle).toHaveAttribute('aria-expanded', 'true', { timeout: 1_000 });
  }).toPass({ timeout: 10_000 });
  const row = button.locator('xpath=..');
  if (section === 'spec') return rowsAfter(row).first();
  // The layer's first type group (the next group row after the layer's own).
  const group = row.locator('xpath=following::button[starts-with(@data-testid,"nav-type-group-")][1]');
  if ((await group.getAttribute('aria-expanded')) !== 'true') await group.click();
  await expect(group).toHaveAttribute('aria-expanded', 'true');
  return rowsAfter(group).first();
}

/**
 * Open the nav tree's changeset groups (#625): Open starts expanded, Closed
 * collapsed, so a row in a collapsed group isn't rendered until it opens.
 * Opens each group that's present and closed; an empty group isn't rendered.
 */
export async function openChangesetGroups(page: Page): Promise<void> {
  const nav = page.getByTestId('nav-tree');
  await expect(nav.locator('[data-testid^="nav-changeset-group-"]').first()).toBeVisible({ timeout: 15_000 });
  for (const key of ['open', 'closed']) {
    const group = nav.getByTestId(`nav-changeset-group-${key}`);
    if ((await group.count()) > 0 && (await group.getAttribute('aria-expanded')) === 'false') {
      await group.click();
      await expect(group).toHaveAttribute('aria-expanded', 'true');
    }
  }
}
