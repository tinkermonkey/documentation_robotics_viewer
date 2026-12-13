// @vitest-environment happy-dom
/**
 * NavTree.spec.tsx — the 3-level navigation tree (Section → Layer → Leaf).
 *
 * Renders the REAL NavTree + the REAL data hooks against MSW-served fixtures.
 * Counts come from the live model/spec/changeset payloads; clicks drive the
 * real `uiStore`. We assert what a user sees (rows, counts, active state) and
 * that interactions update presentation state — not implementation details.
 */

import { describe, it, expect } from 'vitest';
import { act, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { NavTree } from '@/apps/embedded/ui/NavTree';
import { useUiStore } from '@/apps/embedded/ui/uiStore';
import { LAYER_ORDER } from '@/apps/embedded/ui/domain';
import { renderWithProviders } from '../helpers/renderWithProviders';
import { mswServer } from '../helpers/mswServer';
import { http, HttpResponse } from 'msw';

import model from '../fixtures/model.json';
import changesets from '../fixtures/changesets.json';
import spec from '../fixtures/spec.json';

/** Open a Model type group (#592) by its `<layer>.<type>` key. */
async function openGroup(user: ReturnType<typeof userEvent.setup>, key: string) {
  await user.click(await screen.findByTestId(`nav-type-group-${key}`));
}

/**
 * A layer row's label button, once the read behind it has answered. Before that the layer has no
 * children and no count, and the row is replaced by its parent form when they arrive: a button
 * grabbed early is detached by then.
 */
async function layerButton(label: string, which: 'first' | 'last' = 'first') {
  return waitFor(() => {
    const all = screen.getAllByText(label);
    const button = all[which === 'first' ? 0 : all.length - 1].closest('button')!;
    expect(button.querySelector('.sidebar__item-count')).not.toBeNull();
    return button;
  });
}

/** The tree's element rows: nested rows that are not a group or a C4 / changeset header. */
const leafRows = () =>
  [...screen.getByTestId('nav-tree').querySelectorAll<HTMLElement>('.sidebar__item--nested:not([data-testid])')];

/** Per-layer model element counts from the raw fixture, keyed by slug. */
function modelCountsByLayer(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const n of model.nodes) {
    counts[n.layer_id] = (counts[n.layer_id] ?? 0) + 1;
  }
  return counts;
}

describe('NavTree — sections', () => {
  it('renders all four sections (Architecture / Model / Schema / Changesets)', async () => {
    renderWithProviders(<NavTree />);

    expect(await screen.findByText('Model')).toBeInTheDocument();
    expect(screen.getByText('Architecture')).toBeInTheDocument();
    expect(screen.getByText('Schema')).toBeInTheDocument();
    expect(screen.getByText('Changesets')).toBeInTheDocument();
  });

  it("shows the spec's layer count on the Model section and the live changeset count on Changesets", async () => {
    renderWithProviders(<NavTree />);

    // The Model section row reports the spec's layers (#636: not a hardcoded 12).
    const layerCount = new Set(
      Object.values(spec.schemas as Record<string, { layer?: { id?: string } }>)
        .map((schema) => schema.layer?.id)
        .filter(Boolean),
    ).size;
    const modelRow = (await screen.findByText('Model')).closest('button')!;
    await waitFor(() => expect(within(modelRow).getByText(String(layerCount))).toBeInTheDocument());

    // The Changesets section reports the live fixture count (3).
    const changesetCount = Object.keys(changesets.changesets).length;
    expect(changesetCount).toBe(3);
    const changesetsRow = screen.getByText('Changesets').closest('button')!;
    await waitFor(() =>
      expect(within(changesetsRow).getByText(String(changesetCount))).toBeInTheDocument(),
    );
  });
});

describe('NavTree — Model layers', () => {
  it('expands the Model section into 12 layer rows', async () => {
    renderWithProviders(<NavTree />);

    // Model is expanded by default in the initial store state — wait for data.
    await screen.findByText('Model');

    // Every layer is a depth-1 row of the Sidebar; what a layer holds is nested deeper.
    await waitFor(() => {
      const layerRows = document
        .querySelector('[data-testid="nav-tree"]')!
        .querySelectorAll('.sidebar__item--child:not(.sidebar__item--nested)');
      expect(layerRows.length).toBe(LAYER_ORDER.length);
    });
  });

  it('each Model layer row shows its live element count', async () => {
    renderWithProviders(<NavTree />);

    const counts = modelCountsByLayer();

    // Wait for the model query to resolve so counts populate (initially 0).
    const motivationRow = await layerButton('Motivation');
    expect(within(motivationRow).getByText(String(counts.motivation))).toBeInTheDocument();

    // Spot-check representative layers by their (label, count) pairing.
    const applicationRow = await layerButton('Application');
    expect(within(applicationRow).getByText(String(counts.application))).toBeInTheDocument();

    const apiRow = await layerButton('API');
    expect(within(apiRow).getByText(String(counts.api))).toBeInTheDocument();
  });

  it('expands a layer to reveal its element leaves', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);

    // Expand the motivation layer row.
    await user.click(await layerButton('Motivation'));
    await openGroup(user, 'motivation.goal');

    // A known motivation element name appears as a leaf.
    expect(
      await screen.findByText('Visualize Multi-Layer Architecture Models'),
    ).toBeInTheDocument();

    // The store reflects the selected layer.
    expect(useUiStore.getState().layerId).toBe('motivation');
    expect(useUiStore.getState().expandedLayers.has('model:motivation')).toBe(true);
  });
});

describe('NavTree — clicks drive the uiStore', () => {
  it('clicking the Schema section switches the view to spec', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);

    await user.click(await screen.findByText('Schema'));

    expect(useUiStore.getState().view).toBe('spec');
    expect(useUiStore.getState().expandedSections.has('spec')).toBe(true);
  });

  it('clicking a layer row sets layerId + selects no node', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);

    await user.click(await layerButton('Business'));

    expect(useUiStore.getState().view).toBe('model');
    expect(useUiStore.getState().layerId).toBe('business');
    expect(useUiStore.getState().selectedId).toBeNull();
  });

  it('clicking a Model leaf navigates to that element with full context (layer + view)', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);

    await user.click(await layerButton('Motivation'));
    await openGroup(user, 'motivation.goal');

    const leaf = await screen.findByText('Visualize Multi-Layer Architecture Models');
    await user.click(leaf);

    const state = useUiStore.getState();
    // The store holds the element's UUID, layer, and correct view/focus.
    expect(state.selectedId).toBe('462e2931-4c7c-4051-a9ac-8817c270d650');
    expect(state.layerId).toBe('motivation');
    expect(state.view).toBe('model');
    expect(state.focus).toBe('node');
    // The active row carries the active class.
    await waitFor(() => expect(leaf.closest('button')).toHaveAttribute('aria-current', 'page'));
    // The Sidebar highlights one row: the leaf, not its layer or section.
    expect(screen.getByTestId('nav-tree').querySelectorAll('[aria-current="page"]')).toHaveLength(1);
  });

  it('clicking a Schema leaf navigates to that node type with full context (layer + view)', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);

    // Switch to Schema view (this clears selectedId when switching from model view).
    const schemaButton = await screen.findByText('Schema');
    await user.click(schemaButton);
    expect(useUiStore.getState().view).toBe('spec');

    // Expand data-model layer in Schema view.
    // Wait for data model to appear and then expand its layer row.
    await user.click(await layerButton('Data Model', 'last'));

    // Expand should set layerId to data-model in spec view.
    expect(useUiStore.getState().layerId).toBe('data-model');
    expect(useUiStore.getState().view).toBe('spec');

    // Opening Schema collapsed Model (accordion, #560), so the only leaves in
    // the tree are the spec node types under data-model.
    // Now get the first spec node leaf under data-model.
    const targetLeaf = leafRows()[0];

    expect(targetLeaf).not.toBeNull();

    await user.click(targetLeaf!);
    const state = useUiStore.getState();
    // The store holds the spec node id, layer, and correct view/focus.
    expect(state.selectedId).toContain('data-model.');
    expect(state.layerId).toBe('data-model');
    expect(state.view).toBe('spec');
    expect(state.focus).toBe('node');
  });

  it('clicking a leaf under a different layer switches to that layer', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);

    // Start with application layer active.
    await user.click(await layerButton('Application'));
    expect(useUiStore.getState().layerId).toBe('application');

    // Expand motivation layer and click one of its leaves.
    await user.click(await layerButton('Motivation'));
    await openGroup(user, 'motivation.goal');
    const motivationLeaf = await screen.findByText('Visualize Multi-Layer Architecture Models');
    await user.click(motivationLeaf);

    // The store should now reflect motivation layer, not application.
    expect(useUiStore.getState().layerId).toBe('motivation');
    expect(useUiStore.getState().selectedId).toBe('462e2931-4c7c-4051-a9ac-8817c270d650');
  });

  it('clicking a changeset leaf selects it and switches to the changesets view', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);

    // Expand the Changesets section.
    await user.click(await screen.findByText('Changesets'));

    // The fixture's changesets are all applied, so they sit in the collapsed
    // Closed group (#625); open it, then the newest one is a clickable leaf.
    await user.click(await screen.findByTestId('nav-changeset-group-closed'));
    const csName = 'pr-497-data-pipeline-updates';
    const leaf = await screen.findByText(csName);
    await user.click(leaf);

    expect(useUiStore.getState().view).toBe('changesets');
    expect(useUiStore.getState().changesetId).toBeTruthy();
  });
});

describe('NavTree — Schema counts differ from Model', () => {
  it('Schema layer counts come from spec node-types (data-model non-zero)', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);

    // Switch to Schema and expand it.
    await user.click(await screen.findByText('Schema'));

    // data-model has node-types in the spec even though its model layer differs.
    const dataModelRow = await layerButton('Data Model');
    const countText = within(dataModelRow)
      .getAllByText(/^\d+$/)[0]
      .textContent!.trim();
    expect(Number(countText)).toBeGreaterThan(0);
  });

  it('opens one section at a time and reports it with aria-expanded (#560)', async () => {
    const user = userEvent.setup();
    useUiStore.setState({ view: 'model', expandedSections: new Set(['model']) });
    renderWithProviders(<NavTree />);
    const section = (label: string) => screen.getAllByRole('button').find((b) => b.textContent?.startsWith(label))!;

    expect(section('Model')).toHaveAttribute('aria-expanded', 'true');
    await user.click(section('Schema'));
    expect(useUiStore.getState().view).toBe('spec');
    expect(section('Schema')).toHaveAttribute('aria-expanded', 'true');
    expect(section('Model')).toHaveAttribute('aria-expanded', 'false');

    // Clicking another section switches to it and opens it — never the old
    // "switch to Model but collapse it" state.
    await user.click(section('Model'));
    expect(useUiStore.getState().view).toBe('model');
    expect([...useUiStore.getState().expandedSections]).toEqual(['model']);

    // Clicking the current view's own section toggles it.
    await user.click(section('Model'));
    expect(useUiStore.getState().expandedSections.size).toBe(0);
  });

  it('collapses sibling sections on a URL-driven view change and cross-layer navigation (#560)', () => {
    useUiStore.setState({ view: 'model', expandedSections: new Set(['model']) });
    useUiStore.getState().setView('spec');
    expect([...useUiStore.getState().expandedSections]).toEqual(['spec']);
    useUiStore.getState().navigateToElement('some-uuid', 'api');
    expect([...useUiStore.getState().expandedSections]).toEqual(['model']);
    useUiStore.getState().selectChangeset('cs-1');
    expect([...useUiStore.getState().expandedSections]).toEqual(['changesets']);
  });
});

describe('NavTree — reveals the selection', () => {
  it('scrolls to a deep-linked leaf once the model loads, not just its layer', async () => {
    const scrolled: string[] = [];
    const original = HTMLElement.prototype.scrollIntoView;
    HTMLElement.prototype.scrollIntoView = function (this: HTMLElement) {
      scrolled.push(this.textContent ?? '');
    };
    try {
      renderWithProviders(<NavTree />);
      // A cold deep link: the router sets layer + node before /api/model returns.
      const node = model.nodes.find((n) => n.layer_id === 'application')!;
      act(() => {
        useUiStore.getState().selectLayer('application');
        useUiStore.getState().selectNode(node.id);
      });
      expect(screen.queryByText(node.name)).not.toBeInTheDocument();

      await waitFor(() => expect(scrolled[scrolled.length - 1] ?? '').toContain(node.name));
    } finally {
      HTMLElement.prototype.scrollIntoView = original;
    }
  });
});

describe('NavTree type groups', () => {
  const goals = model.nodes.filter((n) => n.layer_id === 'motivation' && n.type === 'goal');

  it('a layer opens onto collapsed groups and a group opens without history', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);

    await user.click(await layerButton('Motivation'));
    const goal = await screen.findByTestId('nav-type-group-motivation.goal');

    // One group per type, named with the type's short plural (#605), its count
    // in NavItem's badge as on the layer rows, A–Z; all collapsed.
    const groups = screen
      .getByTestId('nav-tree')
      .querySelectorAll<HTMLButtonElement>('[data-testid^="nav-type-group-"]');
    const labels = [...groups].map(
      (g) =>
        `${g.querySelector('.sidebar__item-label')!.textContent} · ${g.querySelector('.sidebar__item-count')!.textContent}`,
    );
    const count = (type: string) =>
      model.nodes.filter((n) => n.layer_id === 'motivation' && n.type === type).length;
    expect(labels).toEqual(
      [
        ['Constraints', 'constraint'],
        ['Drivers', 'driver'],
        ['Goals', 'goal'],
        ['Principles', 'principle'],
        ['Requirements', 'requirement'],
        ['Stakeholders', 'stakeholder'],
      ].map(([label, type]) => `${label} · ${count(type)}`),
    );
    for (const g of groups) expect(g).toHaveAttribute('aria-expanded', 'false');
    expect(goal).toHaveAccessibleName(`Goals, ${goals.length} elements`);
    expect(screen.queryByText(goals[0].name)).not.toBeInTheDocument();

    // Opening a group shows its elements A–Z and touches neither the
    // navigation state nor the browser history.
    const before = { ...useUiStore.getState() };
    const historyLength = window.history.length;
    await user.click(goal);
    expect(goal).toHaveAttribute('aria-expanded', 'true');
    const leaves = leafRows().map((l) => l.textContent);
    expect(leaves).toEqual(goals.map((n) => n.name).sort((a, b) => a.localeCompare(b)));
    const after = useUiStore.getState();
    expect(after.layerId).toBe(before.layerId);
    expect(after.selectedId).toBe(before.selectedId);
    expect(after.navSeq).toBe(before.navSeq);
    expect(window.history.length).toBe(historyLength);

    // And it closes again.
    await user.click(goal);
    expect(goal).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(goals[0].name)).not.toBeInTheDocument();
  });

  it('a type with a single element still gets its own group', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await user.click(await layerButton('Security'));
    expect(await screen.findByTestId('nav-type-group-security.role')).toHaveAccessibleName(/, 1 element$/);
  });

  it('a selection made elsewhere opens its group and reveals its row', async () => {
    const scrolled: string[] = [];
    const original = HTMLElement.prototype.scrollIntoView;
    HTMLElement.prototype.scrollIntoView = function (this: HTMLElement) {
      scrolled.push(this.textContent ?? '');
    };
    try {
      const user = userEvent.setup();
      renderWithProviders(<NavTree />);
      await layerButton('Motivation');
      const target = goals[0];

      // A cross-layer navigate (or graph click, deep link) — not a nav click.
      act(() => useUiStore.getState().navigateToElement(target.id, 'motivation'));
      const group = await screen.findByTestId('nav-type-group-motivation.goal');
      await waitFor(() => expect(group).toHaveAttribute('aria-expanded', 'true'));
      const row = screen.getByText(target.name).closest('button')!;
      expect(row).toHaveAttribute('aria-current', 'page');
      await waitFor(() => expect(scrolled[scrolled.length - 1] ?? '').toContain(target.name));

      // Closing it sticks until the next selection, which opens it again.
      await user.click(group);
      expect(group).toHaveAttribute('aria-expanded', 'false');
      act(() => useUiStore.getState().navigateToElement(goals[1].id, 'motivation'));
      await waitFor(() => expect(group).toHaveAttribute('aria-expanded', 'true'));
    } finally {
      HTMLElement.prototype.scrollIntoView = original;
    }
  });
});

/** The Architecture rows for an element with parts (not Context / Containers). */
const c4Rows = () =>
  [...document.querySelectorAll<HTMLElement>('[data-testid^="nav-c4-"]')].filter(
    (r) => !['nav-c4-context', 'nav-c4-containers'].includes(r.getAttribute('data-testid')!),
  );

describe('NavTree — Architecture section', () => {
  it('lists the C4 diagrams and opens one from its row', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    // The helper's fixture model reads as people, containers and components.
    await user.click((await screen.findByText('Architecture')).closest('button')!);
    expect(useUiStore.getState().view).toBe('architecture');

    const context = await screen.findByTestId('nav-c4-context');
    expect(context).toHaveAttribute('aria-current', 'page');
    await user.click(screen.getByTestId('nav-c4-containers'));
    expect(useUiStore.getState()).toMatchObject({ c4Level: 'container', c4Scope: null });
    await waitFor(() => expect(screen.getByTestId('nav-c4-containers')).toHaveAttribute('aria-current', 'page'));

    // Every element with parts gets a row, named with its part count; it opens that scope.
    const rows = await waitFor(() => {
      const found = c4Rows();
      expect(found.length).toBeGreaterThan(0);
      return found;
    });
    expect(rows[0]).toHaveAccessibleName(/, \d+ parts?$/);
    const before = useUiStore.getState().navSeq;
    await user.click(rows[0]);
    const scope = rows[0].getAttribute('data-testid')!.replace('nav-c4-', '');
    expect(useUiStore.getState()).toMatchObject({ c4Level: 'component', c4Scope: scope, c4SelectedId: null });
    expect(useUiStore.getState().navSeq).toBe(before + 1);
    await waitFor(() => expect(rows[0]).toHaveAttribute('aria-current', 'page'));
  });

  it('lists the Dynamic diagram after Deployment, and opens it from its row', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await user.click((await screen.findByText('Architecture')).closest('button')!);
    const dynamic = await screen.findByTestId('nav-c4-dynamic');
    expect(dynamic).toHaveTextContent('Dynamic');
    const order = [...document.querySelectorAll('[data-testid^="nav-c4-"]')].map((r) => r.getAttribute('data-testid'));
    expect(order.indexOf('nav-c4-dynamic')).toBe(order.indexOf('nav-c4-deployment') + 1);
    await user.click(dynamic);
    expect(useUiStore.getState()).toMatchObject({ c4Level: 'dynamic', c4Scope: null });
    await waitFor(() => expect(screen.getByTestId('nav-c4-dynamic')).toHaveAttribute('aria-current', 'page'));
  });

  it('counts the diagrams on the section row', async () => {
    renderWithProviders(<NavTree />);
    const row = (await screen.findByText('Architecture')).closest('button')!;
    // Context and Containers, plus one per element with parts (the model loads async).
    await waitFor(() => {
      const count = Number(row.querySelector('.sidebar__item-count')?.textContent);
      expect(count).toBeGreaterThan(2);
    });
  });
});

describe('NavTree changeset groups', () => {
  /** Serve a changeset list: `[name, status]` pairs, newest first. */
  function serveChangesets(entries: [string, string][]) {
    const map: Record<string, unknown> = {};
    entries.forEach(([name, status], i) => {
      map[`cs-${name}`] = {
        name,
        status,
        created: `2026-11-${String(20 - i).padStart(2, '0')}T00:00:00.000Z`,
        changes_count: i + 1,
      };
    });
    mswServer.use(
      http.get('*/api/projects/:project/checkouts/:checkout/changesets', () =>
        HttpResponse.json({ version: '1.0.0', changesets: map }),
      ),
    );
  }

  async function openChangesets(user: ReturnType<typeof userEvent.setup>) {
    await user.click(await screen.findByText('Changesets'));
  }

  it('Open starts expanded and Closed collapsed, each with its count', async () => {
    serveChangesets([
      ['plan-a', 'staged'],
      ['applied-b', 'committed'],
      ['plan-c', 'staged'],
      ['gone-d', 'discarded'],
      ['applied-e', 'committed'],
    ]);
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await openChangesets(user);

    const open = await screen.findByTestId('nav-changeset-group-open');
    const closed = screen.getByTestId('nav-changeset-group-closed');
    expect(open).toHaveAttribute('aria-expanded', 'true');
    expect(closed).toHaveAttribute('aria-expanded', 'false');
    expect(open).toHaveAccessibleName('Open, 2 changesets');
    expect(closed).toHaveAccessibleName('Closed, 3 changesets');
    expect(within(open).getByText('2')).toBeInTheDocument();
    expect(within(closed).getByText('3')).toBeInTheDocument();
    // Open's rows show in the list's order; Closed's don't until opened.
    const rows = () =>
      [...screen.getByTestId('nav-tree').querySelectorAll('.sidebar__item--nested .sidebar__item-label')].map(
        (l) => l.textContent,
      );
    expect(rows()).toEqual(['plan-a', 'plan-c']);

    // Toggling a group touches neither the navigation state nor the history.
    const before = { ...useUiStore.getState() };
    const historyLength = window.history.length;
    await user.click(closed);
    expect(closed).toHaveAttribute('aria-expanded', 'true');
    expect(rows()).toEqual(['plan-a', 'plan-c', 'applied-b', 'gone-d', 'applied-e']);
    await user.click(open);
    expect(open).toHaveAttribute('aria-expanded', 'false');
    expect(rows()).toEqual(['applied-b', 'gone-d', 'applied-e']);
    const after = useUiStore.getState();
    expect(after.view).toBe(before.view);
    expect(after.changesetId).toBe(before.changesetId);
    expect(after.navSeq).toBe(before.navSeq);
    expect(window.history.length).toBe(historyLength);
  });

  it('keeps the purpose in a row\'s accessible name', async () => {
    mswServer.use(
      http.get('*/api/projects/:project/checkouts/:checkout/changesets', () =>
        HttpResponse.json({
          version: '1.0.0',
          changesets: {
            'cs-p': { name: 'my-plan', status: 'staged', created: '2026-11-20T00:00:00.000Z', changes_count: 3, purpose: 'plan' },
          },
        }),
      ),
    );
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await openChangesets(user);
    const row = (await screen.findByText('my-plan')).closest('button')!;
    expect(row).toHaveAccessibleName(/^my-plan · /);
  });

  it('a selected closed changeset opens Closed and reveals its row', async () => {
    serveChangesets([
      ['plan-a', 'staged'],
      ['applied-b', 'committed'],
    ]);
    const scrolled: string[] = [];
    const original = HTMLElement.prototype.scrollIntoView;
    HTMLElement.prototype.scrollIntoView = function (this: HTMLElement) {
      scrolled.push(this.textContent ?? '');
    };
    try {
      renderWithProviders(<NavTree />);
      await screen.findByText('Changesets');
      // A deep link: the router selects the changeset, not a nav click.
      act(() => useUiStore.getState().selectChangeset('cs-applied-b'));
      const closed = await screen.findByTestId('nav-changeset-group-closed');
      await waitFor(() => expect(closed).toHaveAttribute('aria-expanded', 'true'));
      const row = screen.getByText('applied-b').closest('button')!;
      expect(row).toHaveAttribute('aria-current', 'page');
      await waitFor(() => expect(scrolled[scrolled.length - 1] ?? '').toContain('applied-b'));
    } finally {
      HTMLElement.prototype.scrollIntoView = original;
    }
  });

  it('an empty group is hidden', async () => {
    serveChangesets([['applied-b', 'committed']]);
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await openChangesets(user);
    expect(await screen.findByTestId('nav-changeset-group-closed')).toHaveAccessibleName('Closed, 1 changeset');
    expect(screen.queryByTestId('nav-changeset-group-open')).not.toBeInTheDocument();
    expect(screen.queryByText('no changesets')).not.toBeInTheDocument();
  });

  it('shows the empty hint, and no groups, with no changesets at all', async () => {
    serveChangesets([]);
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await openChangesets(user);
    expect(await screen.findByText('no changesets')).toBeInTheDocument();
    expect(screen.queryByTestId('nav-changeset-group-open')).not.toBeInTheDocument();
    expect(screen.queryByTestId('nav-changeset-group-closed')).not.toBeInTheDocument();
  });
});

describe('NavTree — on the Sidebar', () => {
  it("a layer's chevron opens it without selecting it; its label selects and toggles it", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await layerButton('Business');

    const before = { ...useUiStore.getState() };
    await user.click(screen.getByRole('button', { name: 'Expand Business' }));
    expect(useUiStore.getState().expandedLayers.has('model:business')).toBe(true);
    expect(useUiStore.getState().layerId).toBe(before.layerId);
    expect(useUiStore.getState().navSeq).toBe(before.navSeq);
    expect(screen.getByRole('button', { name: 'Collapse Business' })).toHaveAttribute('aria-expanded', 'true');

    // The label selects the layer (and toggles it, as the whole row did).
    await user.click(await layerButton('Business'));
    expect(useUiStore.getState().layerId).toBe('business');
    expect(useUiStore.getState().expandedLayers.has('model:business')).toBe(false);
    expect(await layerButton('Business')).toHaveAttribute('aria-current', 'page');
  });

  it('highlights the section while nothing deeper is showing, and the selected layer once one is', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await layerButton('Motivation');
    const tree = screen.getByTestId('nav-tree');
    const active = () => [...tree.querySelectorAll('[aria-current="page"]')].map((e) => e.textContent);
    act(() => useUiStore.getState().setView('model'));
    await waitFor(() => expect(active()).toHaveLength(1));
    expect(active()[0]).toMatch(/^Model/);
    await user.click(await layerButton('Motivation'));
    await waitFor(() => expect(active()[0]).toMatch(/^Motivation/));
    expect(active()).toHaveLength(1);
  });

  it('puts the purpose and the recorded state on a changeset row as data attributes', async () => {
    mswServer.use(
      http.get('*/api/projects/:project/checkouts/:checkout/changesets', () =>
        HttpResponse.json({
          version: '1.0.0',
          changesets: {
            'cs-p': { name: 'a-plan', status: 'staged', created: '2026-11-20T00:00:00.000Z', changes_count: 3, purpose: 'plan' },
            'cs-r': { name: 'a-record', status: 'recorded', created: '2026-11-19T00:00:00.000Z', changes_count: 1, purpose: 'verification' },
          },
        }),
      ),
    );
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await user.click(await screen.findByText('Changesets'));
    const plan = (await screen.findByText('a-plan')).closest('button')!;
    expect(plan).toHaveAttribute('data-purpose', 'plan');
    expect(plan).not.toHaveAttribute('data-recorded');
    await user.click(await screen.findByTestId('nav-changeset-group-closed'));
    const record = screen.getByText('a-record').closest('button')!;
    expect(record).toHaveAttribute('data-purpose', 'verification');
    expect(record).toHaveAttribute('data-recorded', 'true');
    expect(record).toHaveAccessibleName(/· recorded$/);
  });

  it('names a C4 row with its part count and keeps its title', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await user.click((await screen.findByText('Architecture')).closest('button')!);
    await waitFor(() => expect(c4Rows().length).toBeGreaterThan(0));
    const row = c4Rows()[0];
    expect(row).toHaveAccessibleName(/, \d+ parts?$/);
    expect(row).toHaveAttribute('title', row.getAttribute('aria-label'));
  });
});

describe('NavTree — nested Architecture rows', () => {
  it('collapses and re-opens a row with nested parts', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavTree />);
    await user.click((await screen.findByText('Architecture')).closest('button')!);
    await waitFor(() => expect(c4Rows().length).toBeGreaterThan(0));
    const collapse = await screen.findAllByRole('button', { name: /^Collapse / });
    const toggle = collapse.find((b) => b.closest('.sidebar__row')?.querySelector('[data-testid^="nav-c4-"]'))!;
    expect(toggle).toBeDefined();
    const ids = c4Rows().map((r) => r.getAttribute('data-testid')!);
    const total = ids.length;
    await user.click(toggle);
    expect(c4Rows().length).toBeLessThan(total);
    // A nested scope drawn from elsewhere (breadcrumb, link) opens its ancestors.
    const hiddenId = ids.find((id) => !screen.queryByTestId(id))!.replace('nav-c4-', '');
    act(() => useUiStore.getState().showC4('component', hiddenId));
    await waitFor(() => expect(c4Rows().length).toBe(total));
    await user.click(screen.getAllByRole('button', { name: /^Collapse / }).find((b) => b.closest('.sidebar__row')?.querySelector('[data-testid^="nav-c4-"]'))!);
    expect(c4Rows().length).toBeLessThan(total);
  });
});
