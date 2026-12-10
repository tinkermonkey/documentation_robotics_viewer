/**
 * trace.spec.ts — Model › Trace (#648): an element's trace across layers as
 * lanes, opened from the Inspector's "Followed across layers".
 *
 * Asserts: the link opens the lanes (one per layer reached, same elements the
 * inspector counts), the trace is its own history step and Back / Forward
 * replay it, picking an element in the lanes selects it without re-rooting the
 * trace, the Testing lane folds into one node that opens (a step too), a copied
 * URL (by UUID or dotted id) reopens it, and a reload keeps the viewport.
 */

import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { fetchModel, gotoView, ROUTES } from './helpers';

const param = (page: Page, key: string) => new URLSearchParams(page.url().split('?')[1] ?? '').get(key);
const historyLength = (page: Page) => page.evaluate(() => history.length);
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

interface Picked {
  id: string;
  name: string;
  layer: string;
  type: string;
  tests: number;
}

/** The element the model's testing elements link to most (it has a Testing lane to fold), and a plain one. */
async function pick(request: Parameters<typeof fetchModel>[0]): Promise<{ tested: Picked; plain: Picked }> {
  const model = await fetchModel(request);
  const byKey = new Map<string, (typeof model.nodes)[number]>();
  for (const n of model.nodes) {
    byKey.set(n.id, n);
    byKey.set(`${n.layer_id}.${n.type}.${slug(n.name)}`, n);
  }
  const neighbours = new Map<string, Set<string>>();
  for (const l of model.links) {
    const a = byKey.get(l.source);
    const b = byKey.get(l.target);
    if (!a || !b || a.id === b.id) continue;
    (neighbours.get(a.id) ?? neighbours.set(a.id, new Set()).get(a.id)!).add(b.id);
    (neighbours.get(b.id) ?? neighbours.set(b.id, new Set()).get(b.id)!).add(a.id);
  }
  const byId = new Map(model.nodes.map((n) => [n.id, n]));
  const rows: Picked[] = model.nodes
    .filter((n) => n.layer_id !== 'testing')
    .map((n) => ({
      id: n.id,
      name: n.name,
      layer: n.layer_id,
      type: n.type,
      tests: [...(neighbours.get(n.id) ?? [])].filter((i) => byId.get(i)!.layer_id === 'testing').length,
    }));
  const tested = [...rows].sort((a, b) => b.tests - a.tests)[0];
  // A plain element reaches other layers but is not heavily tested.
  const plain = rows.find((r) => r.tests === 0 && (neighbours.get(r.id)?.size ?? 0) >= 3 && r.layer !== 'testing') ?? rows[0];
  return { tested, plain };
}

const element = (page: Page, id: string): Locator => page.getByTestId('trace-lanes').locator(`[data-node-id="${id}"]`);

/** Elements of the lanes fully in view, away from the edges and the Inspector drawer, other than `except`. */
async function inView(page: Page, except: string[], n: number): Promise<Locator[]> {
  const canvas = page.getByTestId('trace-lanes');
  const box = (await canvas.boundingBox())!;
  const nodes = canvas.locator('[data-node-id]:not([data-node-id^="fold:"])');
  const found: Locator[] = [];
  const count = Math.min(await nodes.count(), 120);
  for (let i = 0; i < count && found.length < n; i++) {
    const id = await nodes.nth(i).getAttribute('data-node-id');
    if (!id || except.includes(id)) continue;
    const b = await nodes.nth(i).boundingBox();
    if (!b || b.width === 0) continue;
    if (b.x > box.x + 40 && b.y > box.y + 40 && b.x + b.width < box.x + box.width - 380 && b.y + b.height < box.y + box.height - 40) {
      found.push(nodes.nth(i));
    }
  }
  return found;
}

async function openTrace(page: Page, e: Picked): Promise<void> {
  await gotoView(page, `${ROUTES.model}?layer=${e.layer}&node=${e.id}`);
  const section = page.getByTestId('inspector-followed');
  await expect(section).toBeVisible({ timeout: 15_000 });
  await section.getByTestId('inspector-open-trace').click();
  await expect(page.getByTestId('trace-view')).toBeVisible();
  await expect(page.locator('.graph-canvas[data-layout-state="idle"]').first()).toBeVisible();
}

test.describe('Model › Trace (#648)', () => {
  test('"Open trace in Lanes" draws the trace across layers, with the elements the inspector counts', async ({ page, request }) => {
    const { plain } = await pick(request);
    await gotoView(page, `${ROUTES.model}?layer=${plain.layer}&node=${plain.id}`);
    const section = page.getByTestId('inspector-followed');
    await expect(section).toBeVisible({ timeout: 15_000 });
    const reach = (await section.getByTestId('inspector-reach-summary').textContent())!.match(/reach (\d+) elements? across (\d+) layers?/)!;
    const start = await historyLength(page);

    await section.getByTestId('inspector-open-trace').click();
    await expect(page.getByTestId('trace-view')).toBeVisible();
    await expect.poll(() => param(page, 'trace')).toBe(plain.id);
    expect(param(page, 'node')).toBe(plain.id);
    await expect(page.getByTestId('trace-title')).toHaveText(plain.name);
    await expect(page.getByTestId('trace-summary')).toHaveText(`${reach[1]} element${reach[1] === '1' ? '' : 's'} in ${Number(reach[2])} layer${reach[2] === '1' ? '' : 's'}`);
    await expect(page.getByTestId('model-view-control').getByRole('radio', { name: 'Trace' })).toBeChecked();
    // The traced element is a node of its own lane, and its lane is named.
    await expect(element(page, plain.id)).toBeVisible();
    await expect(page.getByTestId('trace-lane-counts').locator(`[data-layer="${plain.layer}"]`)).toBeVisible();
    // The link has nothing more to open once it is the traced element.
    await expect(page.getByTestId('inspector-open-trace')).toHaveCount(0);
    // The mixed graph's controls don't apply.
    await expect(page.getByTestId('graph-layout-control')).toHaveCount(0);
    expect(await historyLength(page)).toBe(start + 1);
  });

  test('opening the trace is a history step: Back returns to the graph, Forward to the trace', async ({ page, request }) => {
    const { plain } = await pick(request);
    await openTrace(page, plain);
    await page.goBack();
    await expect(page.getByTestId('trace-view')).toHaveCount(0);
    expect(param(page, 'trace')).toBeNull();
    expect(param(page, 'node')).toBe(plain.id);
    await expect(page.getByTestId('graph-layout-control')).toBeVisible();
    await page.goForward();
    await expect(page.getByTestId('trace-view')).toBeVisible();
    expect(param(page, 'trace')).toBe(plain.id);
  });

  test('an element picked in the lanes is selected and its own step; the trace stays; Back restores the last', async ({ page, request }) => {
    const { plain } = await pick(request);
    await openTrace(page, plain);
    const [other] = await inView(page, [plain.id], 1);
    test.skip(!other, 'no other element in view');
    const id = (await other.getAttribute('data-node-id'))!;
    const start = await historyLength(page);

    await other.click();
    await expect.poll(() => param(page, 'node')).toBe(id);
    expect(param(page, 'trace')).toBe(plain.id);
    await expect(page.getByTestId('trace-title')).toHaveText(plain.name);
    await expect(page.getByTestId('inspector-title')).not.toHaveText(plain.name);
    expect(await historyLength(page)).toBe(start + 1);

    await page.goBack();
    await expect.poll(() => param(page, 'node')).toBe(plain.id);
    expect(param(page, 'trace')).toBe(plain.id);
    await expect(page.getByTestId('trace-view')).toBeVisible();
  });

  test('the Testing lane folds into one node; opening it, and folding it again, are steps', async ({ page, request }) => {
    const { tested } = await pick(request);
    test.skip(tested.tests < 13, 'no element with more than 12 tests in this model');
    await openTrace(page, tested);
    const fold = page.getByTestId('trace-lanes').locator('[data-node-id="fold:testing"]');
    await expect(fold).toHaveCount(1);
    await expect(fold).toContainText(/\d+ tests/);
    const toggle = page.getByTestId('trace-fold-toggle');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    const folded = await page.getByTestId('trace-lanes').locator('[data-node-id]').count();
    const start = await historyLength(page);

    // The fold node sits at the foot of a tall trace, outside the visible canvas, so the toggle opens it here;
    // the node's own click is a plain openGroup call (TraceView.tsx).
    await toggle.click();
    await expect.poll(() => param(page, 'open')).toBe('testing');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByTestId('trace-lanes').locator('[data-node-id="fold:testing"]')).toHaveCount(0);
    await expect.poll(() => page.getByTestId('trace-lanes').locator('[data-node-id]').count()).toBeGreaterThan(folded);
    expect(await historyLength(page)).toBe(start + 1);

    await toggle.click();
    await expect.poll(() => param(page, 'open')).toBeNull();
    await expect(page.getByTestId('trace-lanes').locator('[data-node-id="fold:testing"]')).toHaveCount(1);
    expect(await historyLength(page)).toBe(start + 2);

    await page.goBack();
    await expect.poll(() => param(page, 'open')).toBe('testing');
    await expect(page.getByTestId('trace-lanes').locator('[data-node-id="fold:testing"]')).toHaveCount(0);
    await page.goBack();
    await expect.poll(() => param(page, 'open')).toBeNull();
    await expect(page.getByTestId('trace-lanes').locator('[data-node-id="fold:testing"]')).toHaveCount(1);
  });

  test('Follow depth redraws the trace and is the inspector\'s own; Direct reaches no further than the links', async ({ page, request }) => {
    const { plain } = await pick(request);
    await openTrace(page, plain);
    const count = async () => Number((await page.getByTestId('trace-summary').textContent())!.match(/^(\d+)/)![1]);
    const one = await count();
    await page.getByTestId('trace-follow-control').getByRole('radio', { name: 'Direct' }).click();
    await expect.poll(count).toBeLessThanOrEqual(one);
    const direct = await count();
    await page.getByTestId('trace-follow-control').getByRole('radio', { name: '+2 layers' }).click();
    await expect.poll(count).toBeGreaterThanOrEqual(direct);
    // The inspector's Follow control shows the same depth.
    await expect(page.getByTestId('inspector-follow-control').getByRole('radio', { name: '+2 layers' })).toBeChecked();
  });

  test('a copied URL reopens the trace: by UUID, or by dotted id (made canonical, with its layer)', async ({ page, request }) => {
    const { plain } = await pick(request);
    await gotoView(page, `${ROUTES.model}?trace=${plain.id}`);
    await expect(page.getByTestId('trace-title')).toHaveText(plain.name);
    await expect.poll(() => param(page, 'layer')).toBe(plain.layer);
    expect(param(page, 'node')).toBe(plain.id);

    await gotoView(page, `${ROUTES.model}?trace=${plain.layer}.${plain.type}.${slug(plain.name)}`);
    await expect(page.getByTestId('trace-title')).toHaveText(plain.name);
    await expect.poll(() => param(page, 'trace')).toBe(plain.id);
  });

  test('a trace of an element the model does not have is dropped, not shown', async ({ page }) => {
    await gotoView(page, `${ROUTES.model}?trace=no.such.element`);
    await expect(page.getByTestId('model-view-control')).toBeVisible({ timeout: 15_000 });
    await expect.poll(() => param(page, 'trace')).toBeNull();
    await expect(page.getByTestId('trace-view')).toHaveCount(0);
  });

  test('the viewport is in ?vp=, and a reload puts the trace back where it was', async ({ page, request }) => {
    const { plain } = await pick(request);
    await openTrace(page, plain);
    await expect.poll(() => param(page, 'vp')).toBeTruthy();
    const canvas = page.getByTestId('trace-lanes');
    const box = (await canvas.boundingBox())!;
    const before = param(page, 'vp');
    await page.mouse.move(box.x + box.width / 3, box.y + box.height / 2);
    await page.mouse.wheel(0, -240);
    await expect.poll(() => param(page, 'vp'), { timeout: 8_000 }).not.toBe(before);
    const vp = param(page, 'vp');
    // Panning adds no entry of its own.
    const length = await historyLength(page);
    await page.reload();
    await expect(page.getByTestId('trace-view')).toBeVisible();
    await expect.poll(() => param(page, 'vp')).toBe(vp);
    expect(await historyLength(page)).toBe(length);
  });

  test('Stack draws the same trace as the 3D layer stack; the mode is a history step and a copied URL keeps it (#716)', async ({ page, request }) => {
    const { plain } = await pick(request);
    await openTrace(page, plain);
    const summary = await page.getByTestId('trace-summary').textContent();
    const start = await historyLength(page);

    await page.getByTestId('trace-mode-control').getByRole('radio', { name: 'Stack' }).click();
    await expect(page.getByTestId('trace-stack')).toBeVisible();
    await expect(page.getByTestId('trace-lanes')).toHaveCount(0);
    await expect.poll(() => param(page, 'tab')).toBe('stack');
    expect(param(page, 'trace')).toBe(plain.id);
    // The same trace: same title and counts, the traced element a node of the stack.
    await expect(page.getByTestId('trace-title')).toHaveText(plain.name);
    await expect(page.getByTestId('trace-summary')).toHaveText(summary!);
    await expect(page.getByTestId('trace-stack').getByText(plain.name).first()).toBeVisible();
    expect(await historyLength(page)).toBe(start + 1);

    // A copied URL reopens the stack; a reload keeps it.
    await page.reload();
    await expect(page.getByTestId('trace-stack')).toBeVisible();
    expect(param(page, 'tab')).toBe('stack');

    // Back leaves the stack for the lanes, Forward returns.
    await page.goBack();
    await expect(page.getByTestId('trace-lanes')).toBeVisible();
    expect(param(page, 'tab')).toBeNull();
    await expect(page.getByTestId('trace-mode-control').getByRole('radio', { name: 'Lanes' })).toBeChecked();
    await page.goForward();
    await expect(page.getByTestId('trace-stack')).toBeVisible();
  });

  test('the Follow depth applies to the Stack as it does to the lanes (#716)', async ({ page, request }) => {
    const { plain } = await pick(request);
    await gotoView(page, `${ROUTES.model}?layer=${plain.layer}&node=${plain.id}&trace=${plain.id}&tab=stack`);
    await expect(page.getByTestId('trace-stack')).toBeVisible({ timeout: 15_000 });
    const count = async () => Number((await page.getByTestId('trace-summary').textContent())!.match(/^(\d+)/)![1]);
    const one = await count();
    await page.getByTestId('trace-follow-control').getByRole('radio', { name: 'Direct' }).click();
    await expect.poll(count).toBeLessThanOrEqual(one);
    await expect(page.getByTestId('trace-stack')).toBeVisible();
  });

  test('Choosing another View leaves the trace; the next View choice does not bring it back', async ({ page, request }) => {
    const { plain } = await pick(request);
    await openTrace(page, plain);
    await page.getByTestId('model-view-control').getByRole('radio', { name: 'Lanes by type' }).click();
    await expect(page.getByTestId('type-lanes-view')).toBeVisible();
    expect(param(page, 'trace')).toBeNull();
    await page.getByTestId('model-view-control').getByRole('radio', { name: 'Graph' }).click();
    await expect(page.getByTestId('graph-layout-control')).toBeVisible();
    await expect(page.getByTestId('trace-view')).toHaveCount(0);
  });
});
