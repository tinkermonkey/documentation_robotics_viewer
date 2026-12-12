# Navigation map: design

The Architecture view gets a Navigation level: the application's screens drawn as a map. It is laid out by a **viewer-side subclass of Heimdall's orthogonal layout**, so Heimdall stays a general graph layout library and every page, view and route term lives here.

Design only. The plan is the DR changeset `ux-navigation-map` (a feature, two services, two sub-views, three requirements and one constraint). Dated 2026-12-12; written while Heimdall 0.23.0 (orthogonal grid and bus trunks) is still being built, so it targets where that work is heading.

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

1. **The engine already breaks the new rule.** `isPageNode`, `navigationRoute` and "views" are in `orthogonalLayout.ts` and in `GraphCanvas` (`isPageNode`, `isNavigationRoute`, `layout="ux-navigation"`, `uxNavEdgeVisibility.ts`). Rebuilding #419 as written would deepen that. It should become generic seams instead.
2. **The viewer's own model is a poor test of the layout.** It has 9 UX views, 25 sub-views and 4 routes; only 6 `maps-to` links join a view to a route, and the 29 `navigates-to` links run flow step to route, not route to route. Drawn faithfully, almost everything is an orphan. See "Data fit".

## Requirements carried over

From `rebase-requirements.md`, grouped as the changeset states them. "Open" items were never done in Heimdall and are part of this design.

| Requirement | Status |
|---|---|
| Caller classifies pages, structural edges and routes; never inferred (§1) | Kept: the subclass decides, Heimdall never guesses |
| Pages top-down, parent centred, trunk gap between trees, rows wrap toward 16:10 (§2) | Kept: engine does it, the cell pitch carries the fan |
| Views on the page's row, fixed gap right of it, in edge order; fan priced into the column (§3) | Kept: generic "attachments" |
| Long fans wrap (§3) | **Open**: new `attachmentWrap` hook |
| No bezier fan edges, no labels on fan edges (§3) | Kept: fan edges are grid stubs, labels only in focus |
| Orphan views as one compact block (§4) | Kept: engine's isolate block |
| A shared view appears once per parent, routes attach to an instance (§4) | **Open**, decided below: the viewer materialises instances |
| Routes orthogonal, clear of every non-endpoint node, never sharing a segment, ports on the node boundary, cheapest clear path (§5) | Kept: orthogonal router, already beats the old numbers |
| Ports shared across edge kinds (§5) | **Open**: engine reserves port slots for all edge classes |
| Hover reveals routes, collapsed page also its views' routes (§5) | Kept, becomes a generic reveal hook |
| Fit-to-view includes route extents (§5) | **Open**: Heimdall framework fix |
| Route labels only in focus (§5, §6) | Kept, generic `labelOnlyInFocus` |
| Deterministic; degenerate input visibly degenerate (§1, §2) | Kept; the summary strip makes it visible |

## Boundaries

```
viewer  data/navMap/navMapGraph.ts     model -> pages, sub-view instances, routes, summary   (pure)
        data/navMap/navMapLayout.ts    class NavMapLayout extends OrthogonalLayout            (pure)
        ui/NavMapCanvas.tsx            GraphCanvas, summary strip, hover and selection wiring
heimdall  OrthogonalLayout             class, domain-free hooks
          GraphCanvas                  accepts a layout engine instance; edge reveal; label focus
```

### What Heimdall gains (generic, no viewer terms)

`orthogonalLayout()` becomes a thin wrapper over an exported class, so existing callers are untouched. Its hooks are protected methods with defaults that reproduce today's behaviour:

| Hook | Meaning | Replaces |
|---|---|---|
| `isAnchor(node)` | An anchor takes a grid cell and forms the layered tree. Default: every node. | `isPageNode` |
| attachments | A non-anchor with an anchor structural parent takes cells beside it on its row. Options: `attachmentSide` (default right), `attachmentGap`, `attachmentSpacing`, `attachmentWrap` (cells per line, default unbounded). | the fan, `viewFanGap`, `viewSpacing` |
| `routeClass(edge)` | `tree`, `cross` or `late`. `late` routes after the rest with a higher crossing penalty. | `structural`, `navigationRoute` |
| `orderChildren(parent, ids)` | Deterministic order of a parent's children and attachments. | edge order |

`GraphCanvas` gains three generic props, so the viewer's layout can drive it with no `layout` name of its own:

- `layoutEngine`: an `OrthogonalLayout` instance; the canvas calls it with its measured sizes, keeping the busy indicator and fit-to-view.
- `revealEdges(ctx)`: returns the edge ids to show for the hovered, selected and collapsed state. Replaces `visibleNavigationEdgeIds` and the `layout === "ux-navigation"` branches.
- `labelOnlyInFocus(edge)`: replaces the same branches for labels.

`layout="ux-navigation"`, `isPageNode`, `isNavigationRoute` and `uxNavLayout` stay as a deprecated shim in 0.23.x so nothing shipped breaks, and go once the viewer has moved. This amends #419: its done-when ("uxNavLayout places and routes through the engine") is met by the shim calling the class; the new work is the seams.

### What the viewer owns

```ts
class NavMapLayout extends OrthogonalLayout<NavMapNode, NavMapEdge> {
  isAnchor(n)      { return n.kind === 'page' }
  routeClass(e)    { return e.kind === 'route-link' ? 'late' : 'tree' }   // containment is tree, navigation is late
  // attachmentSide 'right', attachmentGap 40, attachmentSpacing 20, attachmentWrap 4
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

**Shared sub-views.** The viewer materialises one node per parent page (`subview@page`), as Heimdall discussion #238 chose ("approach B"). Heimdall stays 1:1 with node ids, and the old half-working synthetic ids go away. A route to a shared sub-view attaches to the instance in the nearest page (same page, then fewest tree steps, then first by id): deterministic.

**Data fit.** The viewer's model is thin: 9 pages at best, 25 sub-views, no route-to-route `navigates-to`. The build includes modelling the viewer's own pages and navigation so the map has something worth drawing (target from `data-fit-scoring.md`: under 20% orphan sub-views). No spec change is needed: `route navigates-to route` and `route aggregates route` already exist in the catalog.

## What the reader sees and does

- **Where:** Architecture, a Navigation row beside Deployment and Coverage.
- **At rest:** the page tree, each page's sub-views in a fan on its row, no routes.
- **Hover or select** a page or sub-view: its routes appear as traces; a collapsed page also shows its sub-views' routes. Nothing moves. Selection works from the keyboard (arrow keys step through pages, Enter selects), because hover alone is not enough for WCAG 2.1 AA.
- **Collapse** a page to hide its subtree; the badge counts what is hidden.
- **Show all routes** toggle for a first overview.
- **Click** opens the Inspector; a second action opens the element in Model.
- **Summary strip** over the map: pages, roots, sub-views, orphans, shared, routes. A model with no route hierarchy reads as the flat row it is.
- Route labels appear only on the focused route. Fit-to-view includes the routes' extent when they are shown.

## Build order

1. **Heimdall seams** (amends #419): the class and hooks, `layoutEngine`, `revealEdges`, `labelOnlyInFocus`, the open items above, shim for `ux-navigation`. After #444, same file as #443/#444, so it cannot start before they merge. Layout-loop survey must still pass ux-navigation Stage 1 and Stage 3.
2. **Viewer** on the Heimdall release that carries them: `navMapGraph`, `NavMapLayout`, canvas, summary, nav row, tests. Model the viewer's own navigation in the same PR.

## Open decisions

1. Keep the `ux-navigation` shim through 0.23.x and remove it after the viewer migrates (recommended), or remove it in the same release.
2. Draw through a new `GraphCanvas` `layoutEngine` prop (recommended: busy state, fit, hover reuse), or draw our own SVG as the C4 diagrams do.
3. Navigation row under Architecture (recommended, as Coverage was decided), or under Model.
4. Pages are UX views, with routes giving the tree (recommended: what users see), or pages are routes.
5. Which viewer milestone carries it. It needs the Heimdall release with the seams, so it follows 0.24.0 (Heimdall 0.23.0) and 0.25.0 (Dynamic diagram).
