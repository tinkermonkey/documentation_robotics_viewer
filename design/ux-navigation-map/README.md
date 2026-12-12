# Navigation map: design

The Architecture view gets a Navigation level: the application's screens drawn as a map. It is laid out by a **viewer-side subclass of Heimdall's orthogonal layout**, specialising semantics Heimdall's orthogonal layout already defines (pages, their views, navigation routes). The viewer owns the classification and the numbers.

Design only. The plan is the DR changeset `ux-navigation-map` (a feature, two services, two sub-views, three requirements and one constraint). Dated 2026-12-12; written while Heimdall 0.23.0 (orthogonal grid and bus trunks) is still being built, so it targets where that work is heading.

## Visual design

Four boards in `boards/` (Claude Design canvas, HTML prototypes, not code to lift; `boards/gen.js` generates them), published for review at https://claude.ai/artifact/9JVbAaVjnu5bvjpeYZTqWf. They follow the structure and presentation ux-navigation already defines (vision-statement.md, rebase-requirements.md and the reference sitemaps in `heimdall-layout-loop/design-material/ux-navigation/`):

- a top-down tree: depth is a row, the parent is centred over its children on a bus line, independent trees keep a trunk gap;
- a page's views fan to its right on the same row, 40px after the page, wrapping to lines inside the row band; fan edges are short grid stubs with no labels;
- pages are cards (colour bar on top, name, a few lines of description, a view count and an expand control); views are pills in one column to the right of their page, and a page with no views shows nothing there; each page expands and collapses on its own, and search expands the pages holding a match;
- selecting an edge (page to page, page to view, route) shows what triggers it, from the modelled flow step, or says nothing is modelled;
- in the nav, Architecture comes first and Navigation sits under it;
- routes are orthogonal dashed lines on lanes above the target row, leaving a view's right side and entering a page from its top, drawn only on demand, and nothing moves when they appear;
- views with no route sit in a "Not in tree" block, and the summary strip counts pages, roots, views and routes.

The boards are: default, search, a page in focus, an edge selected, all routes on, and thin data. The UX layer swatches are placeholders until the build takes them from `domain.ts`.

## Where the work stopped

| Place | State |
|---|---|
| Heimdall `layout="ux-navigation"` | Shipped in 0.9 (issue #237, discussion #238, PR #250). Its own tree layout (`uxNavLayout`) and channel router. Hardened by three layout-loop runs (10-26, 11-04, 11-05): Stage 1 13/13, Stage 3 passes on a 582-node sitemap. |
| Heimdall orthogonal engine | Already carries the ux-navigation shape: `isPageNode` fans a page's views to its right, `navigationRoute` routes last. But `GraphCanvas` still runs `uxNavLayout`, not the engine. |
| Heimdall #419 "Rebuild ux-navigation on the orthogonal layout" | Open, last in the 0.23.0 order: bus groups (#443, five commits on branch `443-bus-groups`, unmerged), branch-only trunk labels (#398), per-row and per-column pitch (#444), then #419. House shows it waiting on #444. |
| The requirements | Captured in `heimdall-layout-loop/design-material/ux-navigation/rebase-requirements.md` (written for exactly this rebase) and the vision checklist V-1 to V-8. |
| The viewer | Never started. No issue, no House task, no DR element, no code. The viewer is on heimdall-ui 0.19.1. |

So "left off" is two places: Heimdall's rebuild is queued behind #444, and the viewer has nothing.

Two things the requirements did not say, found while reading:

1. **The engine already carries the semantics.** `isPageNode`, `navigationRoute` and the view fan are in `orthogonalLayout.ts`, but `GraphCanvas` still runs a second layout beside it (`layout="ux-navigation"`, `uxNavLayout`, `uxNavEdgeVisibility.ts`). Austin's call (2026-12-12): use the defined semantics, subclass the engine, and remove the old layout now.
2. **The viewer's own model is a poor test of the layout.** It has 9 UX views, 25 sub-views and 4 routes; only 6 `maps-to` links join a view to a route, and the 29 `navigates-to` links run flow step to route, not route to route. Drawn faithfully, almost everything is an orphan. See "Data fit".

## Requirements carried over

From `rebase-requirements.md`, grouped as the changeset states them. "Open" items were never done in Heimdall and are part of this design.

| Requirement | Status |
|---|---|
| Caller classifies pages, structural edges and routes; never inferred (§1) | Kept: the subclass decides, Heimdall never guesses |
| Pages top-down, parent centred, trunk gap between trees, rows wrap toward 16:10 (§2) | Kept: engine does it, the cell pitch carries the fan |
| Views on the page's row, fixed gap right of it, in edge order; fan priced into the column (§3) | Kept: the existing view fan (`isPageNode`) |
| Long fans wrap (§3) | **Open**: new `viewWrap` option |
| No bezier fan edges, no labels on fan edges (§3) | Kept: fan edges are grid stubs, labels only in focus |
| Orphan views as one compact block (§4) | Kept: engine's isolate block |
| A shared view appears once per parent, routes attach to an instance (§4) | **Open**, decided below: the viewer materialises instances |
| Routes orthogonal, clear of every non-endpoint node, never sharing a segment, ports on the node boundary, cheapest clear path (§5) | Kept: orthogonal router, already beats the old numbers |
| Ports shared across edge kinds (§5) | **Open**: engine reserves port slots for all edge classes |
| Hover reveals routes, collapsed page also its views' routes (§5) | Kept, becomes a `revealEdges` hook |
| Fit-to-view includes route extents (§5) | **Open**: Heimdall framework fix |
| Route labels only in focus (§5, §6) | Kept, as `labelOnlyInFocus` |
| Deterministic; degenerate input visibly degenerate (§1, §2) | Kept; the summary strip makes it visible |

## Boundaries

```
viewer  data/navMap/navMapGraph.ts     model -> pages, sub-view instances, routes, summary   (pure)
        data/navMap/navMapLayout.ts    class NavMapLayout extends OrthogonalLayout            (pure)
        ui/NavMapCanvas.tsx            GraphCanvas, summary strip, hover and selection wiring
heimdall  OrthogonalLayout             class, domain-free hooks
          GraphCanvas                  accepts a layout engine instance; edge reveal; label focus
```

### What Heimdall already defines, and what it gains

The layout's semantics are already defined in Heimdall and the design uses them as they are: `isPageNode` (a page is an anchor that takes a grid cell and forms the layered tree; its non-page structural children fan to its right), `structural` edges (the tree), `navigationRoute` edges (routed last, with a higher crossing penalty) and the `scope` and `busTreeEdges` options. Nothing is renamed or generalised. The subclass supplies the classification and the numbers; the engine keeps the semantics.

`orthogonalLayout()` becomes a thin wrapper over an exported `OrthogonalLayout` class, so existing callers are untouched. What is new:

| Change | Why |
|---|---|
| `OrthogonalLayout` class; options and the node and edge classification become overridable members with today's defaults | so the viewer specialises by subclassing |
| `viewWrap` option: a long fan wraps after N cells | the open requirement in §3 |
| Port slots reserved across edge classes (tree, fan, route) | the open requirement in §5 |
| `GraphCanvas` `layoutEngine` prop: an `OrthogonalLayout` instance the canvas calls with its measured sizes, keeping the busy state, hover and fit | decision 2 |
| Fit-to-view includes route extents | the open requirement in §5 |
| The edge reveal in `uxNavEdgeVisibility.ts` (hover or selection shows a page's routes, a collapsed page also its views') becomes a `revealEdges` hook, and route labels in focus become `labelOnlyInFocus` | one reveal rule for the engine instead of branches on `layout` |

**Removed now (decision 1).** `layout="ux-navigation"`, `uxNavLayout.ts` (the d3-hierarchy tree), its channel router branch and `isNavigationRoute` go in Heimdall 0.23.0. The viewer never used them, and keeping them would leave two ways to place the same graph. What is kept is what helps: the reveal rule above and the layout-loop survey (Stage 1 and Stage 3) as the acceptance test for the new engine. This amends #419: its done-when becomes "the orthogonal engine, subclassed, places and routes the ux-navigation survey graphs, and the old layout is gone".

### What the viewer owns

```ts
class NavMapLayout extends OrthogonalLayout<NavMapNode, NavMapEdge> {
  // pages are UX views: isPageNode = n.kind === 'page'
  // containment (route aggregates route) is structural; route links are navigationRoute
  // fan: viewFanGap 40, viewSpacing 20, viewWrap 4
}
```

All of `page`, `sub-view`, `route-link` and the numbers live in `NavMapLayout` and `navMapGraph`.

## From the DR model to the map

| Map thing | DR source |
|---|---|
| Page | `ux.view` bound to a route (`navigation.route` `maps-to` `ux.view`) |
| Page tree | route `aggregates` route, carried to the bound views; a page with no parent route is a root |
| Sub-view | `ux.subview` composed by a page (`ux.view` `composes`) |
| Navigation route | route `navigates-to` route, carried to the bound views |

Never inferred. A view with no route binding, or a route with no parent, shows as what it is.

**Shared sub-views.** The viewer materialises one node per parent page (`subview@page`), as Heimdall discussion #238 chose ("approach B"). Heimdall stays 1:1 with node ids, and the old half-working synthetic ids go away with the old layout. A route to a shared sub-view attaches to the instance in the nearest page (same page, then fewest tree steps, then first by id): deterministic.

**Data fit.** The viewer's model is thin: 9 pages at best, 25 sub-views, no route-to-route `navigates-to`. The build includes modelling the viewer's own pages and navigation so the map has something worth drawing (target from `data-fit-scoring.md`: under 20% orphan sub-views). No spec change is needed: `route navigates-to route` and `route aggregates route` already exist in the catalog.

## What the reader sees and does

- **Where:** Architecture, a Navigation row beside Deployment and Coverage.
- **At rest:** the page tree as cards (name and a few lines of description), each page's sub-views in one column on its row, no routes.
- **Hover or select** a page or sub-view: its routes appear as traces; a collapsed page also shows its sub-views' routes. Nothing moves. Selection works from the keyboard (arrow keys step through pages, Enter selects), because hover alone is not enough for WCAG 2.1 AA.
- **Expand and collapse** each page to show or hide its sub-views one page at a time; the card says how many are hidden. **Search** expands the pages that hold a match and highlights it.
- **Click an edge** (page to page, page to view, or a route) to see what triggers the navigation, from the modelled flow step; if none is modelled it says so.
- **Show all routes** toggle for a first overview.
- **Click** opens the Inspector; a second action opens the element in Model.
- **Summary strip** over the map: pages, roots, sub-views, orphans, shared, routes. A model with no route hierarchy reads as the flat row it is.
- Route labels appear only on the focused route. Fit-to-view includes the routes' extent when they are shown.

## Build order

1. **Heimdall** (amends #419, in 0.23.0, after #443, #398 and #444): the class, `viewWrap`, port slots, fit extents, `layoutEngine`, `revealEdges`, `labelOnlyInFocus`; the ux-navigation layout removed. The layout-loop survey must still pass Stage 1 and Stage 3.
2. **Viewer 0.24.0** on that Heimdall: `navMapGraph`, `NavMapLayout`, canvas, summary, Navigation row under Architecture, tests, and the viewer's own navigation modelled in the same PR.

## Decisions (Austin, 2026-12-12)

1. Remove `ux-navigation` now, unless something helps build the right solution. Done above: the reveal rule and the survey are kept, the layout is removed.
2. Draw through a `GraphCanvas` layout engine (`layoutEngine`).
3. Navigation row under Architecture.
4. Pages are UX views, with routes forming the tree, using the semantics the layout already defines.
5. Ships in viewer 0.24.0.
