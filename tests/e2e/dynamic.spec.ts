/**
 * dynamic.spec.ts — the Architecture view's Dynamic level (C4 Dynamic diagram) against the built bundle.
 *
 * The diagram is the dr CLI's `c4-dynamic` spec mapping, presented. Two kinds of test:
 *  - against the recorded answer (tests/fixtures/c4-dynamic-mapping.json) served on the mapping route, which holds
 *    the drawing itself whatever the CLI: scenarios, numbered arrows, issues, the selector, the messages;
 *  - against the real server: skipped, with the reason, when the dr CLI has no such mapping (a release before
 *    CLI 0.17.0).
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';
import { api, dynamicMappingAvailable, gotoView, ROUTES } from './helpers';

const recorded = JSON.parse(readFileSync(path.resolve(process.cwd(), 'tests/fixtures/c4-dynamic-mapping.json'), 'utf8')) as {
  answer: { sequences: { id: string; steps: unknown[] }[] };
};

const EXPLORE = 'navigation.navigationflow.explore-the-model-flow';
const ASK_DRBOT = 'navigation.navigationflow.ask-dr-bot-flow';
const DYNAMIC = `${ROUTES.architecture}?level=dynamic`;

/** Serve the recorded answer (or a 404, the way a CLI without the mapping answers, or an answer with no flows) on the mapping route. */
async function serveMapping(page: Page, mode: 'recorded' | 'missing' | 'no-flows') {
  await page.route('**/mappings/c4-dynamic', (route) =>
    mode === 'recorded'
      ? route.fulfill({ json: recorded.answer })
      : mode === 'no-flows'
        ? route.fulfill({ json: { ...recorded.answer, sequences: [] } })
        : route.fulfill({ status: 404, json: { error: "No spec mapping 'c4-dynamic'", mappings: ['c4'] } }),
  );
}

const serious = (results: { violations: { impact?: string | null }[] }) =>
  results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');

test.describe('Architecture view — Dynamic diagram (recorded answer)', () => {
  test('draws the first scenario: a person and a container, one numbered arrow per step', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DYNAMIC);
    const diagram = page.getByTestId('dynamic-diagram');
    await expect(diagram).toHaveAttribute('data-scenario', EXPLORE);
    await expect(page.locator('[data-testid="dynamic-card"][data-kind="person"]')).toHaveCount(1);
    await expect(page.locator('[data-testid="dynamic-card"][data-kind="container"]')).toHaveCount(1);
    await expect(page.getByTestId('dynamic-edge')).toHaveCount(5);
    await expect(page.getByTestId('dynamic-count')).toContainText('5 steps');
    // The mapping's notes are a notice, not an error.
    await expect(page.getByTestId('dynamic-notice')).toContainText('stand-in User');
    await expect(page.getByTestId('dynamic-error')).toHaveCount(0);
    // The URL carries the scenario once drawn.
    await expect(page).toHaveURL(new RegExp(`scope=${encodeURIComponent(EXPLORE).replace(/\./g, '\\.')}`));
  });

  test('switches scenario with the selector, and the URL carries it', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DYNAMIC);
    await expect(page.getByTestId('dynamic-diagram')).toHaveAttribute('data-scenario', EXPLORE);
    await page.getByTestId('dynamic-scenario').click();
    await page.getByRole('option', { name: /Ask DrBot/ }).click();
    await expect(page.getByTestId('dynamic-diagram')).toHaveAttribute('data-scenario', ASK_DRBOT);
    await expect(page).toHaveURL(/scope=navigation\.navigationflow\.ask-dr-bot-flow/);
    await expect(page.getByTestId('dynamic-edge')).toHaveCount(2);
  });

  test('opens the scenario a link names, with the same diagram on reload', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, `${DYNAMIC}&scope=${ASK_DRBOT}`);
    await expect(page.getByTestId('dynamic-diagram')).toHaveAttribute('data-scenario', ASK_DRBOT);
    await page.reload();
    await expect(page.getByTestId('dynamic-diagram')).toHaveAttribute('data-scenario', ASK_DRBOT);
  });

  test('selects a card and a step: the drawer says what they are, and the selection is in the URL', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DYNAMIC);
    await page.locator('[data-testid="dynamic-card"][data-kind="container"] [role="button"]').click();
    const details = page.getByTestId('dynamic-details');
    await expect(details).toHaveAttribute('data-kind', 'participant');
    await expect(details).toContainText('Embedded Architecture Viewer');
    await expect(page).toHaveURL(/node=ux\.uxapplication\.embedded-architecture-viewer/);
    await page.getByTestId('dynamic-steps').locator('summary').click();
    await page.getByTestId('dynamic-step').nth(1).click();
    await expect(details).toHaveAttribute('data-kind', 'step');
    await expect(page.getByTestId('dynamic-step-text')).toContainText('Second step');
    await expect(page).toHaveURL(/node=step%3A2/);
    await page.getByTestId('dynamic-details-close').click();
    await expect(details).toHaveCount(0);
  });

  test('reaches the cards with the arrow keys, selects with Enter, clears with Escape', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DYNAMIC);
    await expect(page.getByTestId('dynamic-diagram')).toBeVisible();
    const cards = page.locator('[data-testid="dynamic-card"] [role="button"]');
    await expect(page.locator('[data-testid="dynamic-card"] [tabindex="0"]')).toHaveCount(1);
    await cards.first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(cards.nth(1)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('dynamic-details')).toContainText('Embedded Architecture Viewer');
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('dynamic-details')).toHaveCount(0);
  });

  test('is reachable from the nav tree and the level control, and has no accessibility violations (light and dark)', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, ROUTES.architecture);
    await page.getByTestId('nav-c4-dynamic').click();
    await expect(page.getByTestId('dynamic-diagram')).toBeVisible();
    await expect(page).toHaveURL(/level=dynamic/);
    await expect(page.getByTestId('nav-c4-dynamic')).toHaveAttribute('aria-current', 'page');
    await page.getByTestId('c4-level-control').getByText('Containers').click();
    await expect(page.getByTestId('c4-diagram')).toHaveAttribute('data-level', 'container');
    await page.getByTestId('c4-level-control').getByText('Dynamic').click();
    await expect(page.getByTestId('dynamic-diagram')).toBeVisible();
    expect(serious(await new AxeBuilder({ page }).include('[data-testid="canvas"]').analyze())).toEqual([]);
    // With a card selected (the drawer open), in the dark canvas.
    await page.locator('[data-testid="dynamic-card"][data-kind="person"] [role="button"]').click();
    await expect(page.getByTestId('dynamic-details')).toBeVisible();
    await page.getByRole('radio', { name: 'dark', exact: true }).click();
    await expect(page.locator('body')).toHaveClass(/dark-canvas/);
    // Let style recalc settle after the tone flips (a11y.spec.ts's setTone: axe reads stale colours mid-recalc).
    await page.waitForTimeout(300);
    expect(serious(await new AxeBuilder({ page }).include('[data-testid="canvas"]').analyze())).toEqual([]);
  });

  test('exports the scenario on screen in the four formats, named after it, with the numbered steps', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DYNAMIC);
    await expect(page.getByTestId('dynamic-diagram')).toHaveAttribute('data-scenario', EXPLORE);
    await expect(page.getByTestId('dynamic-edge')).toHaveCount(5);
    const saved = async (id: string) => {
      await page.getByTestId('c4-export-menu').getByTestId('row-menu-trigger').click();
      const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId(`row-menu-action-${id}`).click()]);
      return { name: download.suggestedFilename(), text: readFileSync((await download.path())!, id === 'png' ? 'latin1' : 'utf8') };
    };
    const svg = await saved('svg');
    expect(svg.name).toBe('dynamic-explore-the-model-flow.svg');
    expect(svg.text).toMatch(/^<svg /);
    expect(svg.text.match(/data-dynamic="edge"/g)).toHaveLength(5);
    const dsl = await saved('structurizr');
    expect(dsl.name).toBe('dynamic-explore-the-model-flow.dsl');
    expect([...dsl.text.matchAll(/^ {6}(\d+): /gm)].map((m) => m[1])).toEqual(['1', '2', '3', '4', '5']);
    const puml = await saved('plantuml');
    expect(puml.name).toBe('dynamic-explore-the-model-flow.puml');
    expect(puml.text).toContain('C4_Dynamic.puml');
    expect(puml.text.match(/\$index="\d+"/g)).toHaveLength(5);
    const png = await saved('png');
    expect(png.name).toBe('dynamic-explore-the-model-flow.png');
    expect(png.text.startsWith('\x89PNG')).toBe(true);
    await expect(page.getByTestId('c4-export-status')).toHaveText('Downloaded dynamic-explore-the-model-flow.png');
  });

  test('exports the SVG the canvas draws: the cards where they stand, in the canvas’s palette', async ({ page }) => {
    await serveMapping(page, 'recorded');
    await gotoView(page, DYNAMIC);
    await expect(page.getByTestId('dynamic-card')).toHaveCount(2);
    await expect(page.locator('.graph-canvas[data-layout-state="idle"]')).toBeVisible();
    await page.getByRole('button', { name: 'Zoom to fit' }).click();
    await page.waitForTimeout(400);
    const onScreen = await page.getByTestId('dynamic-card').evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { id: el.getAttribute('data-c4-id')!, x: r.x, y: r.y, w: r.width };
      }),
    );
    const exportSvg = async () => {
      await page.getByTestId('c4-export-menu').getByTestId('row-menu-trigger').click();
      const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('row-menu-action-svg').click()]);
      return readFileSync((await download.path())!, 'utf8');
    };
    const light = await exportSvg();
    const cards = [...light.matchAll(/<g data-c4="card" data-c4-id="([^"]+)"[\s\S]*?<clipPath id="[^"]+"><rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.-]+)"/g)].map(
      (m) => ({ id: m[1], x: Number(m[2]), y: Number(m[3]), w: Number(m[4]) }),
    );
    expect(cards).toHaveLength(onScreen.length);
    // Screen pixels per layout unit, from a card's width; offsets from the first card must agree to a pixel.
    const first = cards.find((c) => c.id === onScreen[0].id)!;
    const k = onScreen[0].w / first.w;
    for (const on of onScreen) {
      const out = cards.find((c) => c.id === on.id)!;
      expect(Math.abs((on.x - onScreen[0].x) / k - (out.x - first.x)), `${on.id} x`).toBeLessThan(1.5);
      expect(Math.abs((on.y - onScreen[0].y) / k - (out.y - first.y)), `${on.id} y`).toBeLessThan(1.5);
    }
    // The palette is the canvas's: a dark canvas exports dark.
    const background = (svg: string) => svg.match(/<rect x="-24" y="-24" width="\d+" height="\d+" fill="(#[0-9a-f]{6})"/)![1];
    await page.getByRole('radio', { name: 'dark', exact: true }).click();
    await expect(page.locator('body')).toHaveClass(/dark-canvas/);
    expect(background(await exportSvg())).not.toBe(background(light));
  });

  test('says so, without an error, when the dr CLI has no c4-dynamic mapping', async ({ page }) => {
    await serveMapping(page, 'missing');
    await gotoView(page, DYNAMIC);
    await expect(page.getByTestId('dynamic-unavailable')).toContainText('c4-dynamic');
    await expect(page.getByTestId('dynamic-error')).toHaveCount(0);
    await page.getByTestId('c4-level-control').getByText('Containers').click();
    await expect(page.getByTestId('c4-diagram')).toHaveAttribute('data-level', 'container');
  });

  test('says so when the model has no flow', async ({ page }) => {
    await serveMapping(page, 'no-flows');
    await gotoView(page, DYNAMIC);
    await expect(page.getByTestId('dynamic-empty')).toContainText('navigation flows');
    await expect(page.getByTestId('dynamic-error')).toHaveCount(0);
  });
});

test.describe('Architecture view — Dynamic diagram (real dr CLI)', () => {
  test.beforeEach(async ({ request }) => {
    test.skip(!(await dynamicMappingAvailable(request)), 'the dr CLI has no c4-dynamic mapping (it is in dr CLI 0.17.0 and later; set DR_CLI to a newer build)');
  });

  test('draws what the CLI reads from the committed model, or says the model has no flow', async ({ page }) => {
    await gotoView(page, DYNAMIC);
    await expect(page.getByTestId('dynamic-diagram').or(page.getByTestId('dynamic-empty'))).toBeVisible();
    await expect(page.getByTestId('dynamic-unavailable')).toHaveCount(0);
    await expect(page.getByTestId('dynamic-error')).toHaveCount(0);
  });

  test('draws one arrow per step of the scenario shown', async ({ page, request }) => {
    await gotoView(page, DYNAMIC);
    await expect(page.getByTestId('dynamic-diagram').or(page.getByTestId('dynamic-empty'))).toBeVisible();
    test.skip((await page.getByTestId('dynamic-diagram').count()) === 0, 'the repo model holds no flow to draw');
    const id = await page.getByTestId('dynamic-diagram').getAttribute('data-scenario');
    const res = await request.get(api('/mappings/c4-dynamic'));
    const answer = (await res.json()) as { sequences: { id: string; steps: unknown[] }[] };
    const scenario = answer.sequences.find((s) => s.id === id)!;
    await expect(page.getByTestId('dynamic-edge')).toHaveCount(scenario.steps.length);
  });
});
