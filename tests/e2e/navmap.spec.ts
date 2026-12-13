/**
 * navmap.spec.ts — the Architecture view's Navigation level (#732) against the built bundle and the repo's own
 * committed model: the viewer's pages and the sub-views each holds on Heimdall's orthogonal layout, no two boxes
 * overlapping, routes drawn only on hover or selection (and nothing moving when they appear), per-page collapse,
 * what triggers a selected navigation, the summary strip, keyboard selection, the Routes control, Find, Expand all /
 * Collapse all, the selection in the URL with Back / Forward (#736), and the axe check of the level (the a11y spec runs it in both tones).
 *
 * The page names are this repo's own (tests/fixtures/viewer-navigation.json is the same model); counts are read from
 * the page's own summary strip rather than hard-coded, except the pages the app is known to have.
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
    await expect(page.getByTestId('navmap-summary')).toContainText(/\d+ pages?\s*\d+ roots?\s*\d+ sub-views?\s*\d+ not in tree\s*\d+ shared\s*\d+ routes?/);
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

  test('the summary strip counts what is drawn and names the legend', async ({ page }) => {
    await open(page);
    const strip = page.getByTestId('navmap-summary');
    const count = async (key: string) => Number((await strip.getByTestId(`navmap-summary-${key}`).locator('b').textContent()) ?? NaN);
    expect(await count('pages')).toBe(await page.getByTestId('navmap-page').count());
    expect(await count('orphans')).toBe(await page.getByTestId('navmap-orphan').count());
    expect(await count('sub-views')).toBeGreaterThan(10);
    await expect(strip.getByRole('list', { name: 'Legend' })).toContainText('Route');
  });

  test('keyboard: one Tab stop, arrows move between cards, Enter selects and Escape clears', async ({ page }) => {
    await open(page);
    const stops = page.locator('[data-navmap-card][tabindex="0"]');
    await expect(stops).toHaveCount(1);
    const model = card(page, 'Model View');
    await model.focus();
    await expect(model).toBeFocused();
    // Right from a page reaches a view of it.
    const pageId = await model.getAttribute('data-navmap-card');
    await page.keyboard.press('ArrowRight');
    await expect(page.locator(`[data-testid="navmap-subview"][data-navmap-card$="@${pageId}"]:focus`)).toHaveCount(1);
    await expect(stops).toHaveCount(1);
    await page.keyboard.press('ArrowLeft');
    await expect(model).toBeFocused();
    // Up reaches the page above (its parent in the tree), Home the first card.
    await page.keyboard.press('ArrowUp');
    await expect(page.locator('[data-testid="navmap-page"]:focus')).toHaveCount(1);
    await expect(model).not.toBeFocused();
    await page.keyboard.press('Home');
    const first = card(page, 'Checkout Picker View');
    await expect(first).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('navmap-details')).toHaveAttribute('data-kind', 'node');
    await expect(first).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('navmap-details')).toHaveCount(0);
  });

  test('keyboard: the arrow keys reach every card, the views not in the tree too', async ({ page }) => {
    await open(page);
    // What each arrow does from each card, read from the page itself.
    const reach = await page.evaluate(async () => {
      const ids = [...document.querySelectorAll<HTMLElement>('[data-navmap-card]')].map((e) => e.dataset.navmapCard!);
      const el = (id: string) => document.querySelector<HTMLElement>(`[data-navmap-card="${CSS.escape(id)}"]`)!;
      const graph = new Map<string, string[]>();
      for (const id of ids) {
        const out: string[] = [];
        for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']) {
          el(id).focus({ preventScroll: true });
          el(id).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
          const now = (document.activeElement as HTMLElement | null)?.dataset.navmapCard;
          if (now && now !== id) out.push(now);
        }
        graph.set(id, out);
      }
      const seen = new Set([ids[0]]);
      const queue = [ids[0]];
      while (queue.length) for (const next of graph.get(queue.shift()!) ?? []) if (!seen.has(next)) (seen.add(next), queue.push(next));
      return { total: ids.length, reached: seen.size, orphans: ids.filter((i) => !seen.has(i)) };
    });
    expect(reach.total).toBeGreaterThan(30);
    expect(reach.orphans).toEqual([]);
  });

  test('the selection is in the URL and Back and Forward replay it', async ({ page }) => {
    await open(page);
    const node = () => new URLSearchParams(page.url().split('?')[1] ?? '').get('node');
    expect(node()).toBeNull();
    await card(page, 'Model View').click();
    await expect.poll(node).not.toBeNull();
    const modelNode = node();
    await expect(page.getByTestId('navmap-details-name')).toHaveText('Model View');
    await card(page, 'Schema View').click();
    await expect.poll(node).not.toBe(modelNode);
    await expect(page.getByTestId('navmap-details-name')).toHaveText('Schema View');
    await page.goBack();
    await expect(page.getByTestId('navmap-details-name')).toHaveText('Model View');
    await page.goForward();
    await expect(page.getByTestId('navmap-details-name')).toHaveText('Schema View');
    // A reload (or a shared link) reopens it, and the level.
    await page.reload();
    await expect(page.getByTestId('navmap')).toBeVisible();
    await expect(page.getByTestId('navmap-details-name')).toHaveText('Schema View');
    expect(new URLSearchParams(page.url().split('?')[1] ?? '').get('level')).toBe('navigation');
  });

  test('a selected route is in the URL too', async ({ page }) => {
    await open(page);
    await card(page, 'Checkout Shell View').click();
    await page.getByTestId('navmap-details-route').first().click();
    await expect(page.getByTestId('navmap-details')).toHaveAttribute('data-kind', 'edge');
    await page.reload();
    await expect(page.getByTestId('navmap-details')).toHaveAttribute('data-kind', 'edge');
  });

  test('the Routes control: All draws every route, Off draws none, and nothing moves', async ({ page }) => {
    await open(page);
    const before = await positions(page);
    const control = page.getByTestId('navmap-routes-control');
    await control.getByRole('radio', { name: 'All' }).click();
    await expect.poll(() => routes(page).count()).toBeGreaterThan(1);
    expect(await positions(page)).toBe(before);
    // Fit-to-view includes the routes: every drawn route lies inside the canvas.
    const outside = await page.evaluate(() => {
      const box = document.querySelector('.navmap__graph')!.getBoundingClientRect();
      return [...document.querySelectorAll('[data-testid="navmap-edge"][data-role="route"] path')].filter((p) => {
        const r = p.getBoundingClientRect();
        return r.width + r.height > 0 && (r.left < box.left - 2 || r.right > box.right + 2 || r.top < box.top - 2 || r.bottom > box.bottom + 2);
      }).length;
    });
    expect(outside).toBe(0);
    await control.getByRole('radio', { name: 'Off' }).click();
    await card(page, 'Architecture View').hover();
    await expect.poll(() => routes(page).filter({ visible: true }).count()).toBe(0);
    expect(await positions(page)).toBe(before);
    await control.getByRole('radio', { name: 'On demand' }).click();
    await page.mouse.move(5, 5);
    await expect.poll(() => routes(page).count()).toBe(0);
  });

  test('Collapse all and Expand all', async ({ page }) => {
    await open(page);
    const views = await page.getByTestId('navmap-subview').count();
    await page.getByTestId('navmap-collapse-all').click();
    await expect.poll(() => page.getByTestId('navmap-subview').count()).toBe(0);
    await expect(page.getByTestId('navmap-collapse-all')).toBeDisabled();
    await page.getByTestId('navmap-expand-all').click();
    await expect.poll(() => page.getByTestId('navmap-subview').count()).toBe(views);
    await expect(page.getByTestId('navmap-expand-all')).toBeDisabled();
  });

  test('Find expands the pages holding a match and marks it; clearing puts the reader\'s own state back', async ({ page }) => {
    await open(page);
    await page.getByTestId('navmap-collapse-all').click();
    await expect.poll(() => page.getByTestId('navmap-subview').count()).toBe(0);
    await page.getByRole('searchbox', { name: /Find a page or view/ }).or(page.getByPlaceholder('Find a page or view')).first().fill('heat map');
    await expect(page.getByTestId('navmap-find-status')).toContainText(/match/);
    await expect.poll(() => page.getByTestId('navmap-subview').count()).toBeGreaterThan(0);
    await expect(page.locator('[data-testid="navmap-subview"] mark.navmap-hit').first()).toBeVisible();
    // The page holding the match is open; one that does not hold it stays shut.
    await expect(card(page, 'Schema View')).toContainText('hidden');
    await page.getByPlaceholder('Find a page or view').fill('');
    await expect.poll(() => page.getByTestId('navmap-subview').count()).toBe(0);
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
