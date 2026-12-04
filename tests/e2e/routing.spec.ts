/**
 * routing.spec.ts — left-panel selections (layer / node / changeset) sync
 * two-way with the URL hash, per router.tsx's AppShellRoute:
 *   - selecting a layer/node/changeset updates `?layer=`/`?node=`/`?changeset=`
 *   - a deep-linked URL (reload, or a shared link) restores that selection
 *   - destination changes push a history entry (view, graph/page mode, layer,
 *     deliberate navigation, page-to-page); plain on-canvas selection within a
 *     layer replaces the current entry instead
 *   - back/forward restore the store without pushing duplicate entries
 */

import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';
import { dottedId } from '../../src/apps/embedded/data/modelGraph';
import { CHECKOUT, gotoView, ROUTES, fetchModel, openLayer } from './helpers';

/** The hash route's own search params (after the `?` inside the `#...` fragment —
 *  NOT `new URL(url).searchParams`, which only sees a REAL query string, not one
 *  embedded in the hash fragment a hash router uses). */
function hashSearchParams(url: string): URLSearchParams {
  return new URLSearchParams(url.split('?')[1] ?? '');
}

test.describe('URL routing — left-panel selections', () => {
  test('selecting a layer in the nav tree updates the URL with ?layer=', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
  });

  test('selecting a node in the nav tree updates the URL with ?layer=&node=, matching the inspector', async ({
    page,
    request,
  }) => {
    await gotoView(page, ROUTES.model);
    const firstLeaf = await openLayer(page, 'APM');
    await expect(firstLeaf).toBeVisible();
    await firstLeaf.click();

    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
    await expect(page).toHaveURL(/[?&]node=[^&]+/);

    // The URL carries the UUID; the inspector names the element by its dotted
    // path (`layer.type.slug`, #559).
    const nodeParam = hashSearchParams(page.url()).get('node');
    expect(nodeParam).toBeTruthy();
    const node = (await fetchModel(request)).nodes.find((n) => n.id === nodeParam);
    expect(node).toBeTruthy();
    await expect(page.getByTestId('inspector').getByTestId('inspector-id')).toHaveText(
      new RegExp(`^${node!.layer_id}\\.${node!.type}\\.[a-z0-9-]+$`),
    );
  });

  test('reloading a deep-linked layer+node URL restores that selection', async ({ page, request }) => {
    const model = await fetchModel(request);
    const apmNode = model.nodes.find((n) => n.layer_id === 'apm');
    expect(apmNode).toBeTruthy();

    await page.goto(`/${ROUTES.model}?layer=apm&node=${apmNode!.id}`);
    await expect(page.getByTestId('app-shell')).toBeVisible();

    await expect(page.getByTestId('page-header-id-chip')).toHaveText('apm');
    await expect(page.getByTestId('inspector').getByTestId('inspector-id')).toHaveText(
      new RegExp(`^apm\\.${apmNode!.type}\\.[a-z0-9-]+$`),
    );
  });

  test('?node= takes an element\'s dotted id: it selects the element and the URL carries its layer and UUID (#653)', async ({
    page,
    request,
  }) => {
    const model = await fetchModel(request);
    const apmNode = model.nodes.find((n) => n.layer_id === 'apm')!;
    const dotted = dottedId(apmNode);

    // No ?layer= either: an agent's link names the element alone.
    await page.goto(`/${ROUTES.model}?node=${dotted}`);
    await expect(page.getByTestId('app-shell')).toBeVisible();

    await expect(page).toHaveURL(new RegExp(`[?&]node=${apmNode.id}(&|$)`));
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
    await expect(page.getByTestId('inspector').getByTestId('inspector-id')).toHaveText(dotted);
  });

  test('an element link to nothing says what happened, echoes the id and offers the way back (#669)', async ({ page }) => {
    await page.goto(`/${CHECKOUT}/elements/api.operation.no-such-element`);
    const missing = page.getByTestId('element-link-missing');
    await expect(missing).toBeVisible();
    await expect(missing.getByTestId('error-asked-value')).toHaveText('api.operation.no-such-element');
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(axe.violations).toEqual([]);
    await missing.getByRole('button', { name: 'Open the model' }).click();
    await expect(page.getByTestId('app-shell')).toBeVisible();
  });

  test('an address that matches no route says so, with the address and a way to a checkout (#669)', async ({ page }) => {
    await page.goto('/#/p/viewer/c/main/model/graph/too/many/segments');
    const notFound = page.getByTestId('route-not-found');
    await expect(notFound).toBeVisible();
    await expect(notFound.getByTestId('error-asked-value')).toContainText('too/many/segments');
    await expect(notFound.getByRole('button', { name: 'Choose a checkout' })).toBeVisible();
  });

  test('a changeset link to a changeset that is not there says so, with the id and the way back (#669)', async ({ page }) => {
    await page.goto(`/${CHECKOUT}/changesets/changeset-0-nothere`);
    const gone = page.getByTestId('changeset-gone');
    await expect(gone).toBeVisible();
    await expect(gone.getByTestId('error-asked-value')).toHaveText('changeset-0-nothere');
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(axe.violations).toEqual([]);
    await gone.getByTestId('changeset-gone-back').click();
    await expect(page.getByTestId('changeset-inbox')).toBeVisible();
  });

  test('selecting a changeset updates the URL with ?changeset=', async ({ page }) => {
    await gotoView(page, ROUTES.changesets);
    // The view opens on the inbox (no changeset); opening one puts it in the URL.
    await expect(page).not.toHaveURL(/[?&]changeset=/);
    await page.getByRole('table').getByRole('button').first().click();
    await expect(page).toHaveURL(/[?&]changeset=[^&]+/);
  });

  test('selecting an edge on the model graph updates the URL with ?edge=, mutually exclusive with ?node=', async ({
    page,
  }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    const firstEdgeLabel = page.locator('[data-testid^="graph-edge-"] .graph-edge__label').first();
    await expect(firstEdgeLabel).toBeVisible();
    await firstEdgeLabel.click();

    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
    await expect(page).toHaveURL(/[?&]edge=[^&]+/);
    expect(hashSearchParams(page.url()).get('node')).toBeNull();

    const edgeParam = hashSearchParams(page.url()).get('edge');
    expect(edgeParam).toBeTruthy();
    await expect(
      page.getByTestId('edge-inspector-edge').getByTestId('edge-inspector-id'),
    ).toHaveText(edgeParam!);
  });

  test('reloading a deep-linked layer+edge URL restores that edge selection', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    const firstEdgeLabel = page.locator('[data-testid^="graph-edge-"] .graph-edge__label').first();
    await expect(firstEdgeLabel).toBeVisible();
    await firstEdgeLabel.click();
    await expect(page).toHaveURL(/[?&]edge=[^&]+/);
    const edgeParam = hashSearchParams(page.url()).get('edge');

    await page.goto(page.url());
    await expect(page.getByTestId('app-shell')).toBeVisible();
    await expect(
      page.getByTestId('edge-inspector-edge').getByTestId('edge-inspector-id'),
    ).toHaveText(edgeParam!);
  });

  test('selecting a node after an edge clears ?edge= from the URL (mutually exclusive)', async ({
    page,
  }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    const firstEdgeLabel = page.locator('[data-testid^="graph-edge-"] .graph-edge__label').first();
    await expect(firstEdgeLabel).toBeVisible();
    await firstEdgeLabel.click();
    await expect(page).toHaveURL(/[?&]edge=[^&]+/);

    // APM is already expanded and selected (an edge is selected in it); its
    // first type group is open from openLayer.
    const firstLeaf = page
      .getByRole('button', { name: /^APM \d+$/ })
      .first()
      .locator('xpath=../following-sibling::div[1]')
      .locator('.drv-nav-l3');
    await firstLeaf.first().click();

    await expect(page).toHaveURL(/[?&]node=[^&]+/);
    expect(hashSearchParams(page.url()).get('edge')).toBeNull();
  });

  test('switching views pushes history; selecting within a view replaces it', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);

    // A pure selection change (still Model view) replaces the entry in place —
    // switching views is what actually pushes a new history entry.
    await page.getByRole('button', { name: /^Changesets \d+$/ }).click();
    await expect(page).toHaveURL(/#\/p\/viewer\/c\/main\/changesets\//);

    await page.goBack();
    // Back landed on Model with the layer selection still intact (it was
    // replaced into the SAME entry gotoView started on, never pushed).
    await expect(page).toHaveURL(/#\/p\/viewer\/c\/main\/model\//);
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
  });
});

test.describe('URL routing — browser history for navigation', () => {
  test('switching layers pushes history; Back returns to the previous layer', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
    await openLayer(page, 'Security');
    await expect(page).toHaveURL(/[?&]layer=security(&|$)/);

    await page.goBack();
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
    await expect(page.getByTestId('page-header-id-chip')).toHaveText('apm');

    // Forward lands on the same entry — no duplicate pushed by the Back.
    await page.goForward();
    await expect(page).toHaveURL(/[?&]layer=security(&|$)/);
    await expect(page.getByTestId('page-header-id-chip')).toHaveText('security');
  });

  test('graph/page mode is in the URL and in history', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await (await openLayer(page, 'APM')).click();
    await expect(page).toHaveURL(/#\/p\/viewer\/c\/main\/model\/graph\?/);

    await page.getByRole('radio', { name: 'page', exact: true }).click();
    await expect(page.getByTestId('page-view')).toBeVisible();
    await expect(page).toHaveURL(/#\/p\/viewer\/c\/main\/model\/page\?/);

    await page.goBack();
    await expect(page).toHaveURL(/#\/p\/viewer\/c\/main\/model\/graph\?/);
    await expect(page.getByTestId('page-view')).toHaveCount(0);

    // A deep link straight into page mode restores it.
    await page.goForward();
    const pageUrl = page.url();
    await page.goto(pageUrl);
    await expect(page.getByTestId('page-view')).toBeVisible();
  });

  test('clicking a neighbor on a node page pushes history; Back returns to the first page', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await (await openLayer(page, 'Data Model')).click();
    await page.getByRole('radio', { name: 'page', exact: true }).click();
    await expect(page.getByTestId('page-view')).toBeVisible();
    const firstNode = hashSearchParams(page.url()).get('node');
    expect(firstNode).toBeTruthy();

    const neighbors = page
      .getByTestId('neighborhood-graph-view')
      .locator(`[data-testid^="graph-node-"]:not([data-testid="graph-node-${firstNode}"])`);
    test.skip((await neighbors.count()) === 0, 'first data-model element has no neighbors');
    await neighbors.first().locator('.graph-node').click();
    await expect.poll(() => hashSearchParams(page.url()).get('node')).not.toBe(firstNode);

    await page.goBack();
    await expect.poll(() => hashSearchParams(page.url()).get('node')).toBe(firstNode);
    await expect(page.getByTestId('page-view')).toBeVisible();
  });

  test('Back to a layer entry with no selection clears the selection we left', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    const leaves = await openLayer(page, 'APM');
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
    expect(hashSearchParams(page.url()).get('node')).toBeNull();

    await leaves.first().click();
    await expect.poll(() => hashSearchParams(page.url()).get('node')).toBeTruthy();
    await expect(page.getByTestId('inspector')).toBeVisible();
    const length = await page.evaluate(() => history.length);

    await page.goBack();
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
    // The inspector closes once nothing is selected, and the entry keeps no node.
    await expect(page.getByTestId('inspector')).toBeHidden();
    expect(hashSearchParams(page.url()).get('node')).toBeNull();
    expect(await page.evaluate(() => history.length)).toBe(length);
  });

  test('a plain graph-node click pushes its own entry (#619)', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);

    // A native APM node — an inter-layer node click is a navigation, which pushes.
    await page.locator('g[data-testid^="graph-node-"][data-domain="apm"]').first().click();
    await expect(page).toHaveURL(/[?&]node=[^&]+/);
    const clickedNode = hashSearchParams(page.url()).get('node');

    // Back undoes the in-layer click: APM, nothing selected.
    await page.goBack();
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
    await expect.poll(() => hashSearchParams(page.url()).get('node')).toBeNull();
    await page.goForward();
    await expect.poll(() => hashSearchParams(page.url()).get('node')).toBe(clickedNode);
  });
});

/**
 * Viewport history (`?vp=`, heimdall-ui 0.9.4): Canvas records the viewport when
 * a pan/zoom settles or the canvas fits or recentres itself (the mount fit
 * included, #619), the router REPLACES the current entry with it, and
 * reloads / back / forward restore it.
 */
test.describe('URL routing — graph viewport history', () => {
  const vpOf = (url: string) => hashSearchParams(url).get('vp');

  async function graphIdle(page: import('@playwright/test').Page) {
    await expect(page.locator('.graph-canvas[data-layout-state="idle"]')).toHaveCount(1);
  }

  /** Wheel-zoom over the graph and wait for the dwell to land in the URL. */
  async function zoomAndSettle(page: import('@playwright/test').Page, deltaY: number) {
    const before = vpOf(page.url());
    const box = (await page.locator('.graph-canvas').boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.wheel(0, deltaY);
    await expect.poll(() => vpOf(page.url()), { timeout: 6_000 }).not.toBe(before);
    return vpOf(page.url())!;
  }

  /** Screen position of the first native node in the given layer: the
   *  observable effect of the viewport. */
  async function nodeBox(page: import('@playwright/test').Page, layer: string) {
    const node = page.locator(`g[data-testid^="graph-node-"][data-domain="${layer}"]`).first();
    const testId = await node.getAttribute('data-testid');
    const box = (await node.boundingBox())!;
    return { testId, x: Math.round(box.x), y: Math.round(box.y) };
  }

  /** The same node within a few pixels of where it was seen: `?vp=` keeps the zoom to 4 decimals, so a
   *  restored view can land a pixel or two off, while a view that wasn't restored (auto-centre, fit) is off
   *  by far more. */
  async function expectNodeBack(page: import('@playwright/test').Page, layer: string, seen: Awaited<ReturnType<typeof nodeBox>>) {
    await expect
      .poll(async () => {
        const now = await nodeBox(page, layer);
        return now.testId === seen.testId && Math.abs(now.x - seen.x) <= 6 && Math.abs(now.y - seen.y) <= 6
          ? 'restored'
          : JSON.stringify(now);
      })
      .toBe('restored');
  }

  test('a settled zoom writes ?vp= without pushing, and a reload restores the view', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    await graphIdle(page);
    // The mount fit is recorded in place (#619).
    await expect.poll(() => vpOf(page.url())).toBeTruthy();
    const length = await page.evaluate(() => history.length);

    const vp = await zoomAndSettle(page, -300);
    expect(vp).toMatch(/^-?[\d.]+,-?[\d.]+,[\d.]+,[0-9a-z]+$/);
    expect(await page.evaluate(() => history.length)).toBe(length);
    const seen = await nodeBox(page, 'apm');

    await page.reload();
    await graphIdle(page);
    expect(vpOf(page.url())).toBe(vp);
    await expectNodeBack(page, 'apm', seen);
  });

  test('Back to a previous layer restores the viewport it was left at', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    await graphIdle(page);
    const vp = await zoomAndSettle(page, -300);
    const seen = await nodeBox(page, 'apm');

    await openLayer(page, 'Security');
    await expect(page).toHaveURL(/[?&]layer=security(&|$)/);
    // The new layer's entry gets its own mount fit, never APM's viewport.
    await expect.poll(() => vpOf(page.url())).not.toBe(vp);

    await page.goBack();
    await expect(page).toHaveURL(/[?&]layer=apm(&|$)/);
    expect(vpOf(page.url())).toBe(vp);
    await graphIdle(page);
    await expectNodeBack(page, 'apm', seen);
  });

  test('Back after a same-layer navigation restores the earlier viewport, not the auto-centre', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    const leaves = await openLayer(page, 'APM');
    await graphIdle(page);
    const vp = await zoomAndSettle(page, -300);
    const seen = await nodeBox(page, 'apm');

    // A nav-tree leaf is a deliberate navigation: it pushes, and the canvas
    // centres on the new selection.
    await leaves.first().click();
    await expect.poll(() => hashSearchParams(page.url()).get('node')).toBeTruthy();
    await expect.poll(() => vpOf(page.url()), { timeout: 6_000 }).not.toBe(vp);

    await page.goBack();
    await expect.poll(() => vpOf(page.url())).toBe(vp);
    await expectNodeBack(page, 'apm', seen);
    // The restore must not have been overwritten by a late centerOnSelect report.
    await page.waitForTimeout(500);
    expect(vpOf(page.url())).toBe(vp);
  });

  test('clicking a node in the graph selects it without re-centering the view', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    await graphIdle(page);
    const vp = await zoomAndSettle(page, -300);

    const nodes = page.locator('g[data-testid^="graph-node-"][data-domain="apm"]');
    const count = await nodes.count();
    const box = (await page.locator('.graph-canvas').boundingBox())!;
    // Pick a node that's fully on screen but away from the centre, so a
    // re-centre would visibly move it.
    let target = -1;
    for (let i = 0; i < count; i++) {
      const b = await nodes.nth(i).boundingBox();
      if (!b) continue;
      const inside =
        b.x > box.x + 40 &&
        b.y > box.y + 40 &&
        b.x + b.width < box.x + box.width - 340 &&
        b.y + b.height < box.y + box.height - 40;
      const offCentre = Math.abs(b.x + b.width / 2 - (box.x + box.width / 2)) > 80;
      if (inside && offCentre) {
        target = i;
        break;
      }
    }
    test.skip(target < 0, 'no off-centre APM node fully in view at this zoom');
    const node = nodes.nth(target);
    const before = (await node.boundingBox())!;

    await node.click();
    await expect(page).toHaveURL(/[?&]node=[^&]+/);
    await page.waitForTimeout(600);
    const after = (await node.boundingBox())!;
    expect(Math.abs(after.x - before.x)).toBeLessThan(2);
    expect(Math.abs(after.y - before.y)).toBeLessThan(2);
    expect(vpOf(page.url())).toBe(vp);
  });

  test('changing the layout replaces ?vp= with the new layout\'s own (the coordinates belong to the old one)', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    await openLayer(page, 'APM');
    await graphIdle(page);
    const vp = await zoomAndSettle(page, -300);
    const tag = (v: string | null) => v?.split(',')[3] ?? null;

    await page.getByTestId('graph-layout-control').getByRole('radio', { name: 'Orthogonal' }).click();
    // The old viewport is dropped; the new layout's mount fit is recorded under its own tag.
    await expect.poll(() => tag(vpOf(page.url()))).not.toBe(tag(vp));
  });

  test('Back to an entry recorded under another layout drops its ?vp= without pushing', async ({ page }) => {
    await gotoView(page, ROUTES.model);
    const leaves = await openLayer(page, 'APM');
    await graphIdle(page);
    await zoomAndSettle(page, -300);

    // A navigation pushes a new entry; the Organic-era ?vp= stays on the old one.
    await leaves.first().click();
    await expect.poll(() => hashSearchParams(page.url()).get('node')).toBeTruthy();
    await page.getByTestId('graph-layout-control').getByRole('radio', { name: 'Orthogonal' }).click();
    await graphIdle(page);
    const length = await page.evaluate(() => history.length);

    await page.goBack();
    // Back lands on `?layer=apm&vp=<organic>` (no node). That viewport belongs
    // to the Organic layout, so it isn't applied, and the URL drops it in place
    // rather than pushing a new entry. Wait for that replace before checking
    // the node: the same replace used to write the node we left back onto this
    // entry, and checking first could pass on the URL from before it.
    await expect.poll(() => vpOf(page.url())).toBeNull();
    expect(hashSearchParams(page.url()).get('layer')).toBe('apm');
    expect(hashSearchParams(page.url()).get('node')).toBeNull();
    expect(await page.evaluate(() => history.length)).toBe(length);
  });
});
