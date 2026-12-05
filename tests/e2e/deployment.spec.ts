/**
 * deployment.spec.ts — the Architecture view's Deployment level (C4 Deployment diagram) against the built bundle.
 *
 * The diagram is the dr CLI's `c4-deployment` spec mapping, presented. Two kinds of test:
 *  - against the real server: skipped, with the reason, when the dr CLI has no such mapping (a release before
 *    CLI 0.13; run with `DR_CLI="node <documentation_robotics>/cli/dist/cli.js"` built from main to run them);
 *  - against the recorded answer (tests/fixtures/c4-deployment-mapping.json) served on the mapping route, which
 *    holds the drawing itself whatever the CLI: environments, nesting, instances, arrows, the unavailable message.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';
import { deploymentMappingAvailable, gotoView, ROUTES } from './helpers';

const recorded = JSON.parse(readFileSync(path.resolve(process.cwd(), 'tests/fixtures/c4-deployment-mapping.json'), 'utf8')) as {
  answer: unknown;
};

const DEPLOYMENT = `${ROUTES.architecture}?level=deployment`;

/** Serve the recorded answer (or a 404, the way a CLI without the mapping answers) on the mapping route. */
async function serveMapping(page: Page, mode: 'recorded' | 'missing') {
  await page.route('**/mappings/c4-deployment', (route) =>
    mode === 'recorded'
      ? route.fulfill({ json: recorded.answer })
      : route.fulfill({ status: 404, json: { error: "No spec mapping 'c4-deployment'", mappings: ['c4'] } }),
  );
}

test.describe('Architecture view — Deployment diagram (recorded answer)', () => {
  test('draws the first environment, nested, with instances and arrows', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DEPLOYMENT);
    const diagram = page.getByTestId('deployment-diagram');
    await expect(diagram).toHaveAttribute('data-environment', 'environment:production');

    // The environment and the nodes that hold boxes are groups; instances, empty nodes and the load balancer cards.
    await expect(page.getByRole('group', { name: /^production \[Deployment environment\]$/ })).toBeVisible();
    await expect(page.getByRole('group', { name: /^Prod Cluster \[Deployment node: eu-west-1\]$/ })).toBeVisible();
    await expect(page.getByRole('group', { name: /^VM B \[Deployment node\]$/ })).toBeVisible();
    await expect(page.locator('[data-testid="deployment-card"][data-kind="container-instance"]')).toHaveCount(4);
    await expect(page.locator('[data-testid="deployment-card"][data-kind="infrastructure-node"]')).toHaveCount(1);
    // One container on three hosts: three instances, one per host.
    await expect(page.locator('[data-deployment-id^="application.applicationcomponent.orders@"]')).toHaveCount(3);
    // A container is never a card.
    await expect(page.locator('[data-deployment-id="application.applicationcomponent.orders"]')).toHaveCount(0);

    await expect(page.locator('[data-testid="deployment-edge"][data-relation="connects"]')).toHaveCount(1);
    await expect(page.locator('[data-testid="deployment-edge"][data-relation="uses"]')).toHaveCount(3);
    await expect(page.getByTestId('deployment-not-deployed')).toContainText('Reports');
  });

  test('switches environment with the selector, and the URL carries it', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DEPLOYMENT);
    await expect(page.getByTestId('deployment-diagram')).toHaveAttribute('data-environment', 'environment:production');
    await page.getByTestId('deployment-environment').click();
    await page.getByRole('option', { name: /^staging/ }).click();
    await expect(page.getByTestId('deployment-diagram')).toHaveAttribute('data-environment', 'environment:staging');
    await expect(page).toHaveURL(/scope=environment%3Astaging/);
    // Unassigned comes last.
    await page.getByTestId('deployment-environment').click();
    await expect(page.getByRole('option').last()).toContainText(/unassigned/i);
  });

  test('selects a box: the drawer says what it is, and the selection is in the URL', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DEPLOYMENT);
    await page
      .locator('[data-deployment-id="application.applicationcomponent.orders@technology.node.vm-b"] [role="button"]')
      .click();
    const details = page.getByTestId('deployment-details');
    await expect(details).toContainText('Container instance');
    await expect(page.getByTestId('deployment-details-container')).toContainText('Orders · 3 instances');
    await expect(page).toHaveURL(/node=application\.applicationcomponent\.orders%40technology\.node\.vm-b/);
    // A group is selected by its header.
    await page.locator('[data-group-id="technology.node.vm-c"] .graph-group__header').click();
    await expect(details).toContainText('Deployment node');
    await page.getByTestId('deployment-details-close').click();
    await expect(details).toHaveCount(0);
  });

  test('is reachable from the nav tree and the level control, and has no accessibility violations', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, ROUTES.architecture);
    await page.getByTestId('nav-c4-deployment').click();
    await expect(page.getByTestId('deployment-diagram')).toBeVisible();
    await expect(page).toHaveURL(/level=deployment/);
    await page.getByTestId('c4-level-control').getByText('Containers').click();
    await expect(page.getByTestId('c4-diagram')).toHaveAttribute('data-level', 'container');
    await page.getByTestId('c4-level-control').getByText('Deployment').click();
    await expect(page.getByTestId('deployment-diagram')).toBeVisible();
    const results = await new AxeBuilder({ page }).include('[data-testid="canvas"]').analyze();
    expect(results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious')).toEqual([]);
  });

  test('reaches groups with the arrow keys, selects them with Enter, and stays accessible', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DEPLOYMENT);
    const card = page.locator('[data-deployment-id="application.applicationcomponent.auth@technology.node.vm-a"] [role="button"]');
    const strips = page.locator('.graph-group__header');
    await expect(strips.first()).toBeVisible();
    // Cards and groups share ONE Tab stop.
    await expect(page.locator('[data-testid="deployment-card"] [tabindex="0"], .graph-group__header[tabindex="0"]')).toHaveCount(1);
    await card.focus();
    // Up from an instance reaches a group's header strip (a press or two), which is then the Tab stop.
    for (let i = 0; i < 6 && !(await page.evaluate(() => document.activeElement?.classList.contains('graph-group__header'))); i++) {
      await page.keyboard.press('ArrowUp');
    }
    const focused = page.locator('.graph-group__header:focus');
    await expect(focused).toHaveCount(1);
    await expect(focused).toHaveAttribute('tabindex', '0');
    await expect(page.locator('[data-testid="deployment-card"] [tabindex="0"], .graph-group__header[tabindex="0"]')).toHaveCount(1);
    // Enter selects the group: the drawer opens and the URL carries it.
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('deployment-details')).toContainText(/Deployment (node|environment)/);
    await expect(page).toHaveURL(/node=/);
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('deployment-details')).toHaveCount(0);
    const results = await new AxeBuilder({ page }).include('[data-testid="canvas"]').analyze();
    expect(results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious')).toEqual([]);
  });

  test('exports the environment as an SVG', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DEPLOYMENT);
    await expect(page.getByTestId('deployment-diagram')).toBeVisible();
    await page.getByTestId('row-menu-trigger').click();
    const download = page.waitForEvent('download');
    await page.getByTestId('row-menu-action-svg').click();
    expect((await download).suggestedFilename()).toBe('deployment-production.svg');
  });

  test('says so, without an error, when the dr CLI has no c4-deployment mapping', async ({ page }) => {
    await serveMapping(page, 'missing');
    await gotoView(page, DEPLOYMENT);
    await expect(page.getByTestId('deployment-unavailable')).toContainText('c4-deployment');
    await expect(page.getByTestId('deployment-error')).toHaveCount(0);
    // The C4 diagrams are untouched.
    await page.getByTestId('c4-level-control').getByText('Containers').click();
    await expect(page.getByTestId('c4-diagram')).toHaveAttribute('data-level', 'container');
  });
});

test.describe('Architecture view — Deployment diagram (real dr CLI)', () => {
  test.beforeEach(async ({ request }) => {
    test.skip(
      !(await deploymentMappingAvailable(request)),
      'the dr CLI has no c4-deployment mapping (it is in a CLI release after 0.12; set DR_CLI to a build of documentation_robotics main)',
    );
  });

  test('draws what the CLI reads from the committed model, or says the model has no deployment', async ({ page }) => {
    await gotoView(page, DEPLOYMENT);
    // The repo's own model may hold technology nodes or none: either way the page is the diagram or the empty message.
    await expect(page.getByTestId('deployment-diagram').or(page.getByTestId('deployment-empty'))).toBeVisible();
    await expect(page.getByTestId('deployment-unavailable')).toHaveCount(0);
    await expect(page.getByTestId('deployment-error')).toHaveCount(0);
  });

  test('keeps cards and groups to one Tab stop when the model has a deployment', async ({ page }) => {
    await gotoView(page, DEPLOYMENT);
    await expect(page.getByTestId('deployment-diagram').or(page.getByTestId('deployment-empty'))).toBeVisible();
    test.skip((await page.getByTestId('deployment-diagram').count()) === 0, 'the repo model holds no deployment to draw');
    await expect(page.locator('.graph-group__header').first()).toBeVisible();
    await expect(page.locator('[data-testid="deployment-card"] [tabindex="0"], .graph-group__header[tabindex="0"]')).toHaveCount(1);
  });
});
