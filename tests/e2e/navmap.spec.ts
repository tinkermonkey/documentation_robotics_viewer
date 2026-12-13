/**
 * navmap.spec.ts — the Architecture view's Navigation level (#732) against the built bundle and the repo's own
 * committed model: the viewer's pages and the sub-views each holds on Heimdall's orthogonal layout, no two boxes
 * overlapping, routes drawn only on hover or selection (and nothing moving when they appear), per-page collapse,
 * what triggers a selected navigation, and the axe check of the level (the a11y spec runs it in both tones).
 *
 * The page names are this repo's own (tests/fixtures/viewer-navigation.json is the same model); counts are read from
 * the page's own footnote rather than hard-coded, except the pages the app is known to have.
 */

import { type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';
import { gotoView, ROUTES } from './helpers';

const NAVIGATION = `${ROUTES.architecture}?level=navigation`;
const PAGES = ['Checkout Shell View', 'Architecture View', 'Model View', 'Schema View', 'Changesets View'];

const card = (page: Page, name: string) => page.getByTestId('navmap-page').filter({ hasText: name }).first();
const routes = (page: Page) => page.locator('[data-testid="navmap-edge"][data-role="route"]');

async function open(page: Page) {
  await gotoView(page, NAVIGATION);
  await expect(page.getByTestId('navmap')).toBeVisible();
  await expect(page.getByTestId('navmap-page').first()).toBeVisible();
}

/** Where every page card and pill sits, as `name@x,y`, to see that nothing moved. */
const positions = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('[data-testid="navmap-page"],[data-testid="navmap-subview"]')]
      .map((e) => {
        const r = e.getBoundingClientRect();
        return `${(e.textContent ?? '').slice(0, 24)}@${Math.round(r.x)},${Math.round(r.y)}`;
      })
      .join('|'),
  );

test.describe('Architecture view — Navigation', () => {
  test('is a level of the Architecture view: the nav row opens the map, under Architecture', async ({ page }) => {
    await gotoView(page, ROUTES.architecture);
    await page.getByTestId('nav-c4-navigation').click();
    await expect(page.getByTestId('navmap')).toBeVisible();
    expect(new URLSearchParams(page.url().split('?')[1] ?? '').get('level')).toBe('navigation');
    await expect(page.getByTestId('nav-c4-navigation')).toHaveAttribute('aria-current', 'page');
    await page.getByTestId('c4-level-control').getByText('Context').click();
    await expect(page.getByTestId('c4-diagram')).toBeVisible();
  });

  test('draws the viewer\'s own pages, their sub-views, and the views not in the tree', async ({ page }) => {
    await open(page);
    for (const name of PAGES) await expect(card(page, name)).toBeVisible();
    expect(await page.getByTestId('navmap-subview').count()).toBeGreaterThan(10);
    await expect(page.getByTestId('navmap-orphans')).toBeVisible();
    await expect(page.getByTestId('navmap-footnote')).toContainText(/\d+ pages · \d+ roots? · \d+ sub-views · \d+ routes/);
  });

  test('never overlaps two boxes', async ({ page }) => {
    await open(page);
    const boxes = await page.evaluate(() =>
      [...document.querySelectorAll('[data-testid="navmap-page"],[data-testid="navmap-subview"]')].map((e) => {
        const r = e.getBoundingClientRect();
        return { name: (e.textContent ?? '').slice(0, 24), l: r.left, r: r.right, t: r.top, b: r.bottom };
      }),
    );
    expect(boxes.length).toBeGreaterThan(20);
    const overlaps: string[] = [];
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        // A 0.5px tolerance: the canvas scale rounds neighbours that touch.
        if (a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.t < b.b - 0.5 && b.t < a.b - 0.5) overlaps.push(`${a.name} / ${b.name}`);
      }
    }
    expect(overlaps).toEqual([]);
  });

  test('routes are drawn on hover and on selection, and nothing moves when they appear', async ({ page }) => {
    await open(page);
    await expect(routes(page)).toHaveCount(0);
    const before = await positions(page);
    await card(page, 'Architecture View').hover();
    await expect.poll(() => routes(page).count()).toBeGreaterThan(0);
    expect(await positions(page)).toBe(before);
    await card(page, 'Architecture View').click();
    await page.mouse.move(5, 5);
    await expect(page.getByTestId('navmap-details')).toHaveAttribute('data-kind', 'node');
    await expect.poll(() => routes(page).count()).toBeGreaterThan(0);
    expect(await positions(page)).toBe(before);
  });

  test('a page\'s details list its routes, and selecting one says what triggers it', async ({ page }) => {
    await open(page);
    await card(page, 'Checkout Shell View').click();
    const drawer = page.getByTestId('navmap-details');
    await expect(drawer).toHaveAttribute('data-kind', 'node');
    await drawer.getByTestId('navmap-details-route').filter({ hasText: 'Checkout Picker View' }).first().click();
    await expect(drawer).toHaveAttribute('data-kind', 'edge');
    await expect(drawer.getByTestId('navmap-trigger-panel')).toBeVisible();
    await expect(drawer.getByTestId('navmap-trigger').first()).toContainText('Picker Entry Step');
    // The selected route stays drawn.
    await expect(routes(page)).not.toHaveCount(0);
  });

  test('says so when no flow step is modelled for a navigation', async ({ page }) => {
    await open(page);
    await card(page, 'Model View').click();
    await page.getByTestId('navmap-details').getByTestId('navmap-details-route').filter({ hasText: 'Schema View' }).first().click();
    await expect(page.getByTestId('navmap-trigger-none')).toBeVisible();
  });

  test('a page collapses and expands its sub-views without moving the others', async ({ page }) => {
    await open(page);
    const views = await page.getByTestId('navmap-subview').count();
    const node = page.getByTestId('navmap-page-node').filter({ hasText: 'Architecture View' }).first();
    await node.getByTestId('navmap-page-toggle').click();
    await expect.poll(() => page.getByTestId('navmap-subview').count()).toBeLessThan(views);
    await expect(card(page, 'Architecture View')).toBeVisible();
    await node.getByTestId('navmap-page-toggle').click();
    await expect.poll(() => page.getByTestId('navmap-subview').count()).toBe(views);
  });

  test('a view not in the tree opens its details, and Open in Model goes to its element', async ({ page }) => {
    await open(page);
    await page.getByTestId('navmap-orphan').first().click();
    const drawer = page.getByTestId('navmap-details');
    await expect(drawer).toHaveAttribute('data-kind', 'node');
    await drawer.getByTestId('navmap-details-open').click();
    await expect(page).toHaveURL(/\/model\//);
  });

  test('has no serious accessibility violations with a route selected', async ({ page }) => {
    await open(page);
    await card(page, 'Checkout Shell View').click();
    await page.getByTestId('navmap-details-route').first().click();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const bad = results.violations.filter((v) => (v.impact === 'serious' || v.impact === 'critical') && v.id !== 'color-contrast');
    expect(bad.map((v) => `${v.id} x${v.nodes.length}`)).toEqual([]);
  });
});
