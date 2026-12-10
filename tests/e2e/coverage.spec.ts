/**
 * coverage.spec.ts — the Architecture view's Coverage level (#718) against the built bundle and the repo's
 * committed model: the heat map from `/api/spec` and `/api/model`, a pair opened from it (the pair in `?scope=`, one
 * history step), its element matrix (`?tab=matrix`), the Links metric (`?metric=links`, Heimdall's layer heat map),
 * the Rules tab (`?tab=rules`) and a deep link.
 *
 * A pair's link count is checked against a second reading from `/api/model` alone (an end is an element's UUID or
 * dotted id). The test's slug is simpler than the viewer's (the dr CLI's kebab-case port), so it resolves fewer
 * dotted ids: its count is a floor the page must reach, and the page's own count is exact in the unit tests.
 */

import { type APIRequestContext, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';
import { fetchModel, gotoView, ROUTES } from './helpers';

const COVERAGE = `${ROUTES.architecture}?level=coverage`;
const param = (page: Page, key: string) => new URLSearchParams(page.url().split('?')[1] ?? '').get(key);
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** The cross-layer pair the model has most links in, with how many. */
async function busiestPair(request: APIRequestContext): Promise<{ key: string; links: number }> {
  const model = await fetchModel(request);
  const byEnd = new Map<string, string>();
  for (const n of model.nodes) {
    byEnd.set(n.id, n.layer_id);
    byEnd.set(`${n.layer_id}.${n.type}.${slug(n.name)}`, n.layer_id);
  }
  const counts = new Map<string, number>();
  for (const l of model.links) {
    const s = byEnd.get(l.source);
    const t = byEnd.get(l.target);
    if (!s || !t || s === t) continue;
    counts.set(`${s}:${t}`, (counts.get(`${s}:${t}`) ?? 0) + 1);
  }
  const [key, links] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return { key, links };
}

test.describe('Architecture view — Coverage', () => {
  test('is a level of the Architecture view: the nav row and the level control open the heat map', async ({ page }) => {
    await gotoView(page, ROUTES.architecture);
    await page.getByTestId('nav-c4-coverage').click();
    await expect(page.getByTestId('coverage-grid')).toBeVisible();
    expect(param(page, 'level')).toBe('coverage');
    await expect(page.getByTestId('nav-c4-coverage')).toHaveAttribute('aria-current', 'page');
    // Totals: three tiles, a layer-pair cell per pair the spec or model has.
    for (const id of ['types', 'pairs', 'links']) await expect(page.getByTestId(`coverage-kpi-${id}`)).toContainText(/\d/);
    await page.getByTestId('c4-level-control').getByText('Context').click();
    await expect(page.getByTestId('c4-diagram')).toBeVisible();
  });

  test('a pair opens from its cell, in the URL and as one history step, with the model\'s own link count', async ({ page, request }) => {
    const { key, links } = await busiestPair(request);
    await gotoView(page, COVERAGE);
    await expect(page.getByTestId('coverage-grid')).toBeVisible();
    const before = await page.evaluate(() => history.length);
    await page.getByTestId(`coverage-cell-${key}`).click();
    const panel = page.getByTestId('coverage-panel');
    await expect(panel).toHaveAttribute('data-pair', key);
    const shown = Number(((await page.getByTestId('coverage-panel-links').textContent()) ?? '').replace(/[^0-9]/g, ''));
    expect(shown).toBeGreaterThanOrEqual(links);
    expect(param(page, 'scope')).toBe(key);
    expect(await page.evaluate(() => history.length)).toBe(before + 1);
    expect(await panel.getByTestId('coverage-type').count()).toBeGreaterThan(0);

    await page.goBack();
    await expect(page.getByTestId('coverage-panel')).toHaveCount(0);
    await page.goForward();
    await expect(page.getByTestId('coverage-panel')).toHaveAttribute('data-pair', key);
  });

  test('the pair\'s element matrix opens, survives a reload and shows a cell\'s links', async ({ page, request }) => {
    const { key } = await busiestPair(request);
    await gotoView(page, `${COVERAGE}&scope=${encodeURIComponent(key)}`);
    await page.getByTestId('coverage-open-matrix').click();
    await expect(page.getByTestId('coverage-matrix')).toBeVisible();
    expect(param(page, 'tab')).toBe('matrix');
    await page.reload();
    await expect(page.getByTestId('coverage-matrix')).toBeVisible();
    await expect(page.getByTestId('coverage-panel')).toHaveAttribute('data-pair', key);
    await page.getByTestId('coverage-back').click();
    await expect(page.getByTestId('coverage-grid')).toBeVisible();
    expect(param(page, 'tab')).toBeNull();
  });

  test('the Links metric is Heimdall\'s layer heat map and is in the URL', async ({ page }) => {
    await gotoView(page, COVERAGE);
    await page.getByTestId('coverage-metric').getByText('Links').click();
    await expect(page.getByTestId('coverage-links-map')).toBeVisible();
    expect(param(page, 'metric')).toBe('links');
    await page.reload();
    await expect(page.getByTestId('coverage-links-map')).toBeVisible();
  });

  test('the Rules tab lists the pair\'s rules from the panel, filters them and lists all pairs', async ({ page, request }) => {
    const { key } = await busiestPair(request);
    await gotoView(page, `${COVERAGE}&scope=${encodeURIComponent(key)}`);
    await expect(page.getByTestId('coverage-panel')).toBeVisible();
    const allowed = await page.getByTestId('coverage-type').count();
    await page.getByTestId('coverage-open-rules').click();
    const rules = page.getByTestId('coverage-rules');
    await expect(rules).toHaveAttribute('data-pair', key);
    expect(param(page, 'tab')).toBe('rules');
    await expect(rules.getByTestId('coverage-rule')).toHaveCount(allowed);
    // A modelled rule opens onto the model's links.
    await rules.locator('[data-testid="coverage-rule"][data-used="true"]').first().getByTestId('coverage-rule-toggle').click();
    await expect(rules.getByTestId('coverage-rule-link').first()).toBeVisible();
    // Not modelled: only rules with no link.
    await page.getByTestId('coverage-rules-status').getByText('Not modelled').click();
    await expect(rules.locator('[data-testid="coverage-rule"][data-used="true"]')).toHaveCount(0);
    await page.getByTestId('coverage-rules-status').getByText('All').click();
    await page.getByTestId('coverage-rules-all').click();
    await expect(rules).toHaveAttribute('data-pair', '');
    expect(param(page, 'scope')).toBeNull();
    expect(await rules.getByTestId('coverage-rule').count()).toBeGreaterThan(allowed);
    await page.getByTestId('coverage-tabs').getByText('Heat map').click();
    await expect(page.getByTestId('coverage-grid')).toBeVisible();
  });

  test('a pair that is not one is dropped from the URL', async ({ page }) => {
    await gotoView(page, `${COVERAGE}&scope=nope:nada`);
    await expect(page.getByTestId('coverage-grid')).toBeVisible();
    await expect.poll(() => param(page, 'scope')).toBeNull();
  });

  for (const dark of [false, true]) {
    test(`has no axe violations (${dark ? 'dark' : 'light'} canvas)`, async ({ page, request }) => {
      const { key } = await busiestPair(request);
      await page.addInitScript((d) => localStorage.setItem('dr-viewer-ui-preferences', JSON.stringify({ state: { canvasDark: d }, version: 0 })), dark);
      await gotoView(page, `${COVERAGE}&scope=${encodeURIComponent(key)}`);
      await expect(page.getByTestId('coverage-panel')).toBeVisible();
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test('the Rules tab has no axe violations', async ({ page }) => {
    await gotoView(page, `${COVERAGE}&tab=rules`);
    await page.getByTestId('coverage-rule-toggle').first().click();
    await expect(page.getByTestId('coverage-rule-link').first()).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
  });
});
