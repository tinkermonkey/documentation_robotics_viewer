/**
 * NavTree — hierarchical navigation: Section -> Layer -> Element, with a
 * Model layer's elements grouped under their node type (#592):
 * Layer -> Node type (count) -> Element.
 *
 * Built on Heimdall's <Sidebar> (nesting to any depth, `selectable` parents,
 * status rows and per-row `attributes` came with heimdall-ui 0.19, #675). This
 * file turns the stores and reads into the Sidebar's item tree and back:
 *   - ids carry a prefix (`section:`, `layer:`, `group:`, `el:` ...); `select`
 *     and `expand` map an id to what clicking its label / its chevron does;
 *   - the tree's open state is controlled (`expandedIds`) from `uiStore`'s
 *     `expandedSections` / `expandedLayers` plus this component's local state;
 *   - the Sidebar highlights one row, so the active row is the deepest
 *     visible one holding the selection (leaf, else layer, else section).
 * The 12 layers come from `domain.ts`; counts come from the live model
 * (`useModel`) and spec (`useSpec`); leaves are element names (Model) or
 * node-type names (Schema).
 * Sections are plain parents (a click toggles it and switches to its view);
 * a layer is `selectable`: its label selects and toggles it, its chevron only
 * opens or closes it. Changesets groups its changesets under Open (staged,
 * expanded by default) and Closed (applied / discarded, collapsed by default),
 * each with its count (#625); an empty group is hidden, and with none at all a
 * subtle hint shows. Architecture lists the C4 diagrams: Context, Containers,
 * then every container and component that has parts, nested as the C4 model
 * nests them (`data/c4/c4Views.ts`'s `c4NavRows`); a row opens that diagram.
 *
 * First load (#636): until a read has answered, the rows it counts show no
 * count and each open section says "Loading…" once, in a Sidebar status row
 * (a polite `role="status"`), where it would otherwise list or say it is
 * empty. A failed first read is that row's text. The tree is not `aria-busy`
 * (that could hold back its own status lines). A refetch keeps the counts it
 * has.
 *
 * Type groups (`data/navTreeGroups.ts`) start collapsed. Their open state is
 * local to the tree, not in `uiStore` or the URL, so opening one pushes no
 * history. The group holding the selected element opens whenever the
 * selection changes, wherever it came from (a nav click, the graph, a deep
 * link, a cross-layer navigate), so the reveal effect can scroll to its row.
 * The changeset groups work the same way, the selected changeset's group
 * opening on every selection change; the C4 rows start open, and the one
 * drawn opens its ancestors.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Sidebar, type IconName, type SidebarItem } from '@tinkermonkey/heimdall-ui';
import { useUiStore, layerKey, type ViewKind } from './uiStore';
import { LAYER_ORDER, layerLabel, type LayerSlug } from './domain';
import { useModel } from '../data/useModel';
import { useSpec } from '../data/useSpec';
import { useChangesets } from '../data/useChangesets';
import { purposeLabel } from '../data/changesetPurpose';
import {
  changesetGroupKey,
  groupByType,
  groupChangesetsByState,
  typeGroupKey,
  type ChangesetGroupKey,
} from '../data/navTreeGroups';
import { specTypeLabel } from '../data/typeLabel';
import { useC4Model } from '../data/c4/useC4Model';
import { c4NavRows, defaultComponentScope, resolveScope } from '../data/c4/c4Views';
import { C4_SYSTEM_ID } from '../data/c4/c4Model';
import { combineLoadStates, loadStateOf, type LoadState } from '../data/loadState';
import { LOADING_TEXT } from './LoadStatus';

type SectionId = Extract<ViewKind, 'model' | 'spec' | 'changesets' | 'architecture'>;
/** The sections that list the spec's layers. */
type LayerSectionId = Extract<SectionId, 'model' | 'spec'>;

const SECTIONS: { id: SectionId; label: string; icon: IconName }[] = [
  { id: 'architecture', label: 'Architecture', icon: 'component' },
  { id: 'model', label: 'Model', icon: 'graph' },
  { id: 'spec', label: 'Schema', icon: 'schema' },
  { id: 'changesets', label: 'Changesets', icon: 'clock' },
];

// Row ids. The prefix says what a row is, so the open state and the actions can be told apart.
const sectionRowId = (id: string) => `section:${id}`;
const layerRowId = (sectionId: string, slug: string) => `layer:${layerKey(sectionId, slug)}`;
const groupRowId = (key: string) => `group:${key}`;
const elementRowId = (id: string) => `el:${id}`;
const typeRowId = (specId: string) => `type:${specId}`;
const changesetGroupRowId = (key: string) => `csgroup:${key}`;
const changesetRowId = (id: string) => `cs:${id}`;
const c4RowId = (id: string) => `c4row:${id}`;
const C4_CONTEXT_ROW = 'c4:context';
const C4_CONTAINERS_ROW = 'c4:containers';
const C4_DEPLOYMENT_ROW = 'c4:deployment';
const C4_DYNAMIC_ROW = 'c4:dynamic';
const C4_COVERAGE_ROW = 'c4:coverage';
const C4_NAVIGATION_ROW = 'c4:navigation';

/** A status row (Loading…, a failed read) for a read that has not answered; null once it has. */
function loadStatusItem(id: string, state: LoadState, error: string, testId: string): SidebarItem | null {
  if (state === 'ready') return null;
  return {
    id,
    kind: 'status',
    label: state === 'loading' ? LOADING_TEXT : error,
    attributes: { 'data-testid': testId, 'data-load-state': state },
  };
}

/** A line of plain hint text ("no changesets"). */
function hintItem(id: string, label: string): SidebarItem {
  return { id, kind: 'status', label };
}

/** The reads the Architecture rows are built from: the model and the spec's catalog. */
function useArchitectureLoadState(): LoadState {
  return combineLoadStates(loadStateOf(useModel()), loadStateOf(useSpec()));
}

/** What clicking a row's label does, and what toggling its chevron does. */
interface RowActions {
  select: Map<string, () => void>;
  expand: Map<string, () => void>;
}

/** The ids of the rows a tree shows, given which parents are open. */
function visibleRowIds(items: SidebarItem[], expanded: ReadonlySet<string>, out = new Set<string>()): Set<string> {
  for (const item of items) {
    out.add(item.id);
    if (item.children && expanded.has(item.id)) visibleRowIds(item.children, expanded, out);
  }
  return out;
}

export function NavTree() {
  const view = useUiStore((s) => s.view);
  const layerId = useUiStore((s) => s.layerId);
  const selectedId = useUiStore((s) => s.selectedId);
  const changesetId = useUiStore((s) => s.changesetId);
  const c4Level = useUiStore((s) => s.c4Level);
  const c4Scope = useUiStore((s) => s.c4Scope);
  const expandedSections = useUiStore((s) => s.expandedSections);
  const expandedLayers = useUiStore((s) => s.expandedLayers);
  const toggleSection = useUiStore((s) => s.toggleSection);
  const toggleLayer = useUiStore((s) => s.toggleLayer);
  const toggleLayerExpanded = useUiStore((s) => s.toggleLayerExpanded);
  const navigateToElement = useUiStore((s) => s.navigateToElement);
  const navigateToSpecNode = useUiStore((s) => s.navigateToSpecNode);
  const selectChangeset = useUiStore((s) => s.selectChangeset);
  const showC4 = useUiStore((s) => s.showC4);
  const treeRef = useRef<HTMLDivElement>(null);

  // The rows render from these, so a cold deep link (store set before the
  // data arrives) reveals the selected leaf once they load, not just its layer.
  const modelQuery = useModel();
  const specQuery = useSpec();
  const changesetsQuery = useChangesets();
  const { model: c4 } = useC4Model();
  const architectureState = useArchitectureLoadState();
  const model = modelQuery.derived;
  const spec = specQuery.derived;
  const modelState = loadStateOf(modelQuery);
  const specState = loadStateOf(specQuery);
  const changesetsState = loadStateOf(changesetsQuery);
  const changesetList = changesetsQuery.derived.list;
  const modelNodes = model.nodes.length;
  const changesetCount = changesetList.length;

  // Model type groups (#592): collapsed until opened. Local state on purpose —
  // not in uiStore or the URL — so opening a group pushes no history.
  const [openGroups, setOpenGroups] = useState<ReadonlySet<string>>(() => new Set());
  const toggleGroup = useCallback((key: string) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  }, []);

  // The type group holding the selected Model element, once the model has it.
  const selectedGroup = useMemo(() => {
    if (view !== 'model' || !layerId || !selectedId) return null;
    const node = model.nodesByLayer[layerId]?.find((n) => n.id === selectedId);
    return node ? typeGroupKey(layerId, node.type) : null;
  }, [view, layerId, selectedId, model.nodesByLayer]);

  // Open the selection's group whenever the selection changes (or the model it
  // needs arrives), wherever it was made. Closing it afterwards sticks until
  // the next selection.
  useEffect(() => {
    if (!selectedGroup) return;
    setOpenGroups((prev) => (prev.has(selectedGroup) ? prev : new Set(prev).add(selectedGroup)));
  }, [selectedGroup, selectedId]);
  const selectedGroupOpen = selectedGroup !== null && openGroups.has(selectedGroup);

  // Changeset groups (#625): Open starts expanded, Closed collapsed. Local
  // state for the same reason as the type groups: a toggle pushes no history.
  const [openChangesetGroups, setOpenChangesetGroups] = useState<ReadonlySet<ChangesetGroupKey>>(
    () => new Set<ChangesetGroupKey>(['open']),
  );
  const toggleChangesetGroup = useCallback((key: ChangesetGroupKey) => {
    setOpenChangesetGroups((prev) => {
      const next = new Set(prev);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  }, []);

  // The group holding the selected changeset, once the list has it: opened on
  // every selection change, so a deep link to an applied changeset shows its row.
  const selectedChangesetGroup = useMemo(() => {
    if (view !== 'changesets' || !changesetId) return null;
    const cs = changesetList.find((c) => c.id === changesetId);
    return cs ? changesetGroupKey(cs.status) : null;
  }, [view, changesetId, changesetList]);
  useEffect(() => {
    if (!selectedChangesetGroup) return;
    setOpenChangesetGroups((prev) =>
      prev.has(selectedChangesetGroup) ? prev : new Set(prev).add(selectedChangesetGroup),
    );
  }, [selectedChangesetGroup, changesetId]);
  const selectedChangesetGroupOpen =
    selectedChangesetGroup !== null && openChangesetGroups.has(selectedChangesetGroup);

  // Architecture rows start open (they always showed all their parts); the user can close one.
  const [closedC4, setClosedC4] = useState<ReadonlySet<string>>(() => new Set());
  const toggleC4 = useCallback((id: string) => {
    setClosedC4((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }, []);

  const c4Rows = useMemo(() => c4NavRows(c4), [c4]);
  // The scope actually drawn (a missing or unknown `?scope=` falls back to the default container).
  const drawn = view === 'architecture' && c4Level === 'component' ? resolveScope(c4, c4Level, c4Scope) : null;

  // The tree's items, and what each row's label and chevron do.
  const { items, actions, c4Parents, c4ParentOf } = useMemo(() => {
    const select = new Map<string, () => void>();
    const expand = new Map<string, () => void>();

    // Architecture: the C4 rows, nested as the C4 model nests them.
    const c4ParentOf = new Map<string, string>();
    const c4Parents: string[] = [];
    const c4Items: SidebarItem[] = [];
    const stack: { depth: number; item: SidebarItem; id: string }[] = [];
    for (const row of c4Rows) {
      while (stack.length > 0 && stack[stack.length - 1].depth >= row.depth) stack.pop();
      const parent = stack[stack.length - 1];
      const name = `${row.name}, ${row.childCount} ${row.childCount === 1 ? 'part' : 'parts'}`;
      const item: SidebarItem = {
        id: c4RowId(row.id),
        label: row.name,
        count: row.childCount,
        selectable: true,
        ariaLabel: name,
        title: name,
        attributes: { 'data-testid': `nav-c4-${row.id}` },
      };
      select.set(item.id, () => showC4('component', row.id));
      if (parent) {
        (parent.item.children ??= []).push(item);
        c4ParentOf.set(row.id, parent.id);
        if (!c4Parents.includes(parent.item.id)) {
          c4Parents.push(parent.item.id);
          expand.set(parent.item.id, () => toggleC4(parent.item.id));
        }
      } else {
        c4Items.push(item);
      }
      stack.push({ depth: row.depth, item, id: row.id });
    }
    const architectureChildren: SidebarItem[] = [
      {
        id: C4_CONTEXT_ROW,
        label: 'Context',
        attributes: { 'data-testid': 'nav-c4-context' },
      },
      {
        id: C4_CONTAINERS_ROW,
        label: 'Containers',
        count: architectureState === 'ready' ? (c4.childrenOf.get(C4_SYSTEM_ID)?.length ?? 0) : undefined,
        attributes: { 'data-testid': 'nav-c4-containers' },
      },
      ...c4Items,
      {
        id: C4_DEPLOYMENT_ROW,
        label: 'Deployment',
        attributes: { 'data-testid': 'nav-c4-deployment' },
      },
      {
        id: C4_DYNAMIC_ROW,
        label: 'Dynamic',
        attributes: { 'data-testid': 'nav-c4-dynamic' },
      },
      {
        id: C4_COVERAGE_ROW,
        label: 'Coverage',
        attributes: { 'data-testid': 'nav-c4-coverage' },
      },
      {
        id: C4_NAVIGATION_ROW,
        label: 'Navigation',
        attributes: { 'data-testid': 'nav-c4-navigation' },
      },
    ];
    select.set(C4_CONTEXT_ROW, () => showC4('context'));
    select.set(C4_CONTAINERS_ROW, () => showC4('container'));
    select.set(C4_DEPLOYMENT_ROW, () => showC4('deployment'));
    select.set(C4_DYNAMIC_ROW, () => showC4('dynamic'));
    select.set(C4_COVERAGE_ROW, () => showC4('coverage'));
    select.set(C4_NAVIGATION_ROW, () => showC4('navigation'));
    const architectureStatus = loadStatusItem(
      'status:architecture',
      architectureState,
      'could not load the model',
      'nav-architecture-status',
    );
    if (architectureStatus) architectureChildren.push(architectureStatus);
    else if (c4Rows.length === 0 && defaultComponentScope(c4) === null) {
      architectureChildren.push(hintItem('hint:architecture', 'no components'));
    }

    // Model and Schema: the layers, each a selectable parent.
    const layerItems = (sectionId: LayerSectionId): SidebarItem[] =>
      LAYER_ORDER.map((slug: LayerSlug) => {
        const id = layerRowId(sectionId, slug);
        const specInfo = spec.byLayer[slug];
        const modelNodesOfLayer = model.nodesByLayer[slug];
        const ready = (sectionId === 'spec' ? specState : modelState) === 'ready';
        // Schema counts come from the spec's node types (from `nodeSchemas` keys, so
        // data-model is non-zero), Model counts from the model.
        const count = !ready ? undefined : sectionId === 'spec' ? (specInfo?.typeCount ?? 0) : (modelNodesOfLayer?.length ?? 0);
        let children: SidebarItem[];
        if (sectionId === 'spec') {
          // Node-type names (`typeLabel`'s full singular: the Schema view names a type in full). The
          // leaf id is the spec_node_id (`<slug>.<shortname>`) so selecting it matches the graph node
          // id the canvas / inspector operate on.
          children = (specInfo?.typeIds ?? []).map((t) => {
            const specId = `${slug}.${t}`;
            const label = specTypeLabel(specInfo, slug, t).singular;
            const rowId = typeRowId(specId);
            select.set(rowId, () => navigateToSpecNode(specId, slug));
            return { id: rowId, label, title: label };
          });
        } else {
          // The layer's elements under their node type, A–Z (#592).
          children = groupByType(slug, modelNodesOfLayer ?? [], specInfo).map((group) => {
            const n = group.nodes.length;
            const name = `${group.label}, ${n} ${n === 1 ? 'element' : 'elements'}`;
            const rowId = groupRowId(group.key);
            expand.set(rowId, () => toggleGroup(group.key));
            return {
              id: rowId,
              label: group.label,
              count: n,
              ariaLabel: name,
              title: name,
              attributes: { 'data-testid': `nav-type-group-${group.key}` },
              children: group.nodes.map((node) => {
                const leafId = elementRowId(node.id);
                select.set(leafId, () => navigateToElement(node.id, slug));
                return { id: leafId, label: node.name, title: node.name };
              }),
            };
          });
        }
        // The label selects the layer and toggles it; the chevron only opens or closes it.
        select.set(id, () => toggleLayer(sectionId, slug));
        expand.set(id, () => toggleLayerExpanded(sectionId, slug));
        return { id, label: layerLabel(slug), count, selectable: true, children };
      });

    // Changesets: Open (staged) then Closed groups, each with its count (#625).
    const changesetChildren: SidebarItem[] = [];
    const changesetStatus = loadStatusItem(
      'status:changesets',
      changesetsState,
      'could not load changesets',
      'nav-changesets-status',
    );
    if (changesetStatus) changesetChildren.push(changesetStatus);
    else if (changesetList.length === 0) changesetChildren.push(hintItem('hint:changesets', 'no changesets'));
    else {
      for (const group of groupChangesetsByState(changesetList)) {
        const n = group.changesets.length;
        if (n === 0) continue;
        const name = `${group.label}, ${n} ${n === 1 ? 'changeset' : 'changesets'}`;
        const rowId = changesetGroupRowId(group.key);
        expand.set(rowId, () => toggleChangesetGroup(group.key));
        changesetChildren.push({
          id: rowId,
          label: group.label,
          count: n,
          ariaLabel: name,
          title: name,
          attributes: { 'data-testid': `nav-changeset-group-${group.key}` },
          children: group.changesets.map((cs) => {
            // The purpose (a dr CLI with purposes) rides in the row's name and tooltip: a row has no slot for it.
            const purpose = purposeLabel(cs.purpose);
            // A recorded record says so: nothing else tells it from an applied one in the Closed group.
            const recorded = cs.status === 'recorded';
            const label = [cs.name, purpose, recorded ? 'recorded' : null].filter(Boolean).join(' · ');
            const csId = changesetRowId(cs.id);
            select.set(csId, () => selectChangeset(cs.id));
            return {
              id: csId,
              label: cs.name,
              count: cs.changesCount,
              title: label,
              ariaLabel: label,
              attributes: { 'data-purpose': cs.purpose, 'data-recorded': recorded ? 'true' : undefined },
            };
          }),
        });
      }
    }

    // Sections are plain parents: a click opens one (and switches to its view), as `toggleSection` does.
    const counts: Record<SectionId, number | undefined> = {
      architecture: architectureState === 'ready' ? 2 + c4Rows.length : undefined, // Context, Containers, one per element with parts (Deployment, Coverage and Navigation are not counted)
      model: specState === 'ready' ? Object.keys(spec.byLayer).length || LAYER_ORDER.length : undefined,
      spec: specState === 'ready' ? Object.keys(spec.byLayer).length || LAYER_ORDER.length : undefined,
      changesets: changesetsState === 'ready' ? changesetList.length : undefined,
    };
    const sectionChildren = (id: SectionId): SidebarItem[] => {
      switch (id) {
        case 'architecture':
          return architectureChildren;
        case 'changesets':
          return changesetChildren;
        default: {
          // One status line per open Model / Schema section, never one per open layer.
          const status = loadStatusItem(
            `status:${id}`,
            id === 'spec' ? specState : modelState,
            id === 'spec' ? 'could not load the spec' : 'could not load the model',
            `nav-${id}-status`,
          );
          return [...(status ? [status] : []), ...layerItems(id)];
        }
      }
    };
    const items: SidebarItem[] = SECTIONS.map((section) => {
      const id = sectionRowId(section.id);
      expand.set(id, () => toggleSection(section.id));
      return { id, label: section.label, icon: section.icon, count: counts[section.id], children: sectionChildren(section.id) };
    });
    return { items, actions: { select, expand } as RowActions, c4Parents, c4ParentOf };
  }, [
    c4,
    c4Rows,
    architectureState,
    spec,
    specState,
    model.nodesByLayer,
    modelState,
    changesetList,
    changesetsState,
    showC4,
    toggleC4,
    toggleLayer,
    toggleLayerExpanded,
    toggleSection,
    toggleGroup,
    toggleChangesetGroup,
    navigateToElement,
    navigateToSpecNode,
    selectChangeset,
  ]);

  // The drawn C4 scope opens its ancestors, so its row is never hidden inside a closed one.
  useEffect(() => {
    if (!drawn) return;
    const ancestors: string[] = [];
    for (let id = c4ParentOf.get(drawn); id; id = c4ParentOf.get(id)) ancestors.push(c4RowId(id));
    if (ancestors.length === 0) return;
    setClosedC4((prev) => {
      if (!ancestors.some((id) => prev.has(id))) return prev;
      const next = new Set(prev);
      for (const id of ancestors) next.delete(id);
      return next;
    });
  }, [drawn, c4ParentOf]);

  // Which parents are open: the stores' sections and layers, and this tree's own groups.
  const expandedIds = useMemo(
    () => [
      ...[...expandedSections].map(sectionRowId),
      ...[...expandedLayers].map((key) => `layer:${key}`),
      ...[...openGroups].map(groupRowId),
      ...[...openChangesetGroups].map(changesetGroupRowId),
      ...c4Parents.filter((id) => !closedC4.has(id)),
    ],
    [expandedSections, expandedLayers, openGroups, openChangesetGroups, c4Parents, closedC4],
  );

  // The Sidebar reports the whole next open set: the one id that differs is the toggled row.
  const onExpandedChange = useCallback(
    (next: string[]) => {
      const before = new Set(expandedIds);
      const after = new Set(next);
      for (const id of new Set([...before, ...after])) {
        if (before.has(id) !== after.has(id)) actions.expand.get(id)?.();
      }
    },
    [expandedIds, actions],
  );
  const onSelectItem = useCallback((id: string) => actions.select.get(id)?.(), [actions]);

  // The Sidebar highlights one row: the deepest visible one holding the selection.
  const activeItemId = useMemo(() => {
    const candidates: string[] = [];
    if (view === 'model' || view === 'spec') {
      if (layerId) {
        if (selectedId) candidates.push(view === 'model' ? elementRowId(selectedId) : typeRowId(selectedId));
        candidates.push(layerRowId(view, layerId));
      }
    } else if (view === 'changesets') {
      if (changesetId) candidates.push(changesetRowId(changesetId));
    } else if (view === 'architecture') {
      if (c4Level === 'context') candidates.push(C4_CONTEXT_ROW);
      else if (c4Level === 'container') candidates.push(C4_CONTAINERS_ROW);
      else if (c4Level === 'deployment') candidates.push(C4_DEPLOYMENT_ROW);
      else if (c4Level === 'dynamic') candidates.push(C4_DYNAMIC_ROW);
      else if (c4Level === 'coverage') candidates.push(C4_COVERAGE_ROW);
      else if (c4Level === 'navigation') candidates.push(C4_NAVIGATION_ROW);
      else if (drawn) candidates.push(c4RowId(drawn));
    }
    candidates.push(sectionRowId(view));
    const visible = visibleRowIds(items, new Set(expandedIds));
    return candidates.find((id) => visible.has(id));
  }, [view, layerId, selectedId, changesetId, c4Level, drawn, items, expandedIds]);

  // Reveal the selection (#560): after any navigation — a nav click, a
  // cross-layer link, a deep link, back/forward — scroll the active row into
  // view. `nearest` leaves it alone when it's already visible.
  useEffect(() => {
    const active = treeRef.current?.querySelector<HTMLElement>('.sidebar__item--active');
    active?.scrollIntoView?.({ block: 'nearest' });
  }, [activeItemId, modelNodes, changesetCount, selectedGroupOpen, selectedChangesetGroupOpen, expandedSections]);

  return (
    <Sidebar
      ref={treeRef}
      className="drv-navtree"
      data-testid="nav-tree"
      sections={[{ items }]}
      activeItemId={activeItemId}
      expandedIds={expandedIds}
      onExpandedChange={onExpandedChange}
      onSelectItem={onSelectItem}
      showCollapseToggle={false}
    />
  );
}

export default NavTree;
