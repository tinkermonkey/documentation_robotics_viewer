# Claude Code Development Guide

## Project Overview

React visualization tool for multi-layer architecture documentation models, built on the **Heimdall design
system**. The app is both **served from** and **fed data by** the Documentation Robotics (`dr`) CLI — it is a
thin, Heimdall-native front end over the CLI's REST + WebSocket API.

**Tech Stack:** React 19 + TypeScript, `@tinkermonkey/heimdall-ui` (Heimdall design system, pinned via npm),
Vite 6, TanStack Router + TanStack Query, Zustand 5. No CSS framework: Heimdall's precompiled CSS plus the viewer's own CSS files.

**13 Architecture Layers** (spec 0.12+): Motivation, Business, Product, Security, Application, Technology,
API, Data Model, Data Store, UX, Navigation, APM, Testing.

> **History:** The UX was fully rebuilt on Heimdall (June 2026), replacing the previous React Flow +
> Flowbite + Storybook stack (its last leftover, Tailwind, went in #616). There is **no React Flow, Flowbite,
> Storybook or Tailwind** in the codebase; Playwright is used for the E2E suite only. The data/infrastructure
> layer (API client, WS/JSON-RPC, chat service, data stores, types) was kept; the entire presentation layer is new and lives under `src/apps/embedded/ui` + `data`.

## Development Principles

1. **Read first, always** - NEVER modify code you haven't read
2. **Edit, don't create** - prefer editing existing files; follow the patterns already in `ui/` and `data/`
3. **Compose Heimdall** - build screens from `@tinkermonkey/heimdall-ui` components + tokens, not from scratch
4. **Use TypeScript strictly** - all files strongly typed; `npx tsc --noEmit` must stay clean
5. **Test thoroughly** - run `npm test` (Vitest) before completing; for UI behavior also verify live with
   chrome-devtools / CDP (see Local Development and Testing)
6. **Avoid over-engineering** - only make requested changes

## Component Organization

```
src/
├── apps/embedded/              # The application
│   ├── main.tsx               # Boot: magic-link token (fragment or query; also on hashchange) + fetch interceptor + css/fonts + RouterProvider
│   ├── router.tsx             # TanStack hash router: / (picker), /p/:project/c/:checkout[/:section/:view] (the shell), old /:section/:view → picker
│   ├── routes/checkoutLinks.ts # pure: the dr CLI's link forms, fragment token, the picker's carried destination
│   ├── routes/historyPolicy.ts # pure: push / replace / coalesce for each URL write (graph moves, #619)
│   ├── routes/shellParams.ts   # pure: ?open= / ?seq= parsing, openGroups' normal form
│   ├── ui/                    # NEW Heimdall-based UX layer (presentation only)
│   │   ├── AppShell.tsx       # 4-pane flex frame (topbar / nav rail / canvas / chat drawer / statusbar)
│   │   ├── Topbar.tsx LeftRail.tsx NavTree.tsx StatusBar.tsx   # NavTree: a Heimdall Sidebar, Layer › Node type › Element (Model); Open / Closed changesets
│   │   ├── CheckoutPicker.tsx # picker page (bare /), topbar CheckoutSwitcher, CheckoutUnavailablePage
│   │   ├── TopbarSearch.tsx topbar-search.css     # type-ahead over elements + node types (data/search.ts)
│   │   ├── Canvas.tsx Inspector.tsx               # Model + Schema views (branch on uiStore.view);
│   │   │                                          # Inspector is a Heimdall DetailDrawer overlay INSIDE Canvas, not an AppShell column
│   │   ├── TraceView.tsx      # Model › Trace: GraphCanvas layer-lanes over data/trace.ts (title, Mode, Follow, Fold testing)
│   │   ├── ChangesetCanvas.tsx ChangesetInspector.tsx   # Changesets keeps a permanent Inspector column (not a drawer)
│   │   ├── ChangesetInbox.tsx ChangesetReviewPanel.tsx ChangeInspector.tsx ApplyReview.tsx  # per-change review
│   │   ├── CommitProgressBar.tsx  # a commit in flight: determinate from changeset.commit.progress, else indeterminate (#628)
│   │   ├── ChangeLinkCard.tsx ChangeNeighbourhood.tsx  # change inspector: link as source→predicate→target; reach as wrapped lanes
│   │   ├── reviewParts.tsx changeset-review.css   # review chips/swatches + styles
│   │   ├── ChangesetImpactView.tsx # Changesets › Impact tab: reach of the changed elements as lanes
│   │   ├── Tier1Panel.tsx     # Changesets inbox: Tier 1 state + month's spend (GET /api/tier1), read-only
│   │   ├── ArchitectureCanvas.tsx C4Diagram.tsx c4-diagram.css  # Architecture view: C4 diagrams (level control, breadcrumb,
│   │   │                                          # details drawer) + the POC renderer (boundary, C4 cards, right-angle arrows)
│   │   ├── DeploymentCanvas.tsx DeploymentDiagram.tsx ArchitectureLevelControl.tsx  # Architecture view, Deployment level:
│   │   │                      # environment selector, nested nodes + instances, "not deployed" footnote; the five-level control
│   │   ├── DynamicCanvas.tsx DynamicDiagram.tsx  # Architecture view, Dynamic level (#659): scenario selector, notice for the mapping's issues,
│   │   │                      # numbered arrows between a person, containers and external systems on GraphCanvas `layout="manual"`, steps list, drawer, Export menu
│   │   ├── CoverageCanvas.tsx CoverageHeatMap.tsx CoveragePair.tsx CoverageRules.tsx coverage.css  # Architecture view, Coverage level (#718):
│   │   │                      # the shell (Heat map / Rules tabs; the Rules tab is a slot, #719), the layer-pair heat map, one pair's panel + element matrix
│   │   ├── NavMapCanvas.tsx navmap.css  # Architecture view, Navigation level (#732): page cards + sub-view pills on GraphCanvas `layoutEngine`, routes on demand, "Not in tree", details drawer
│   │   ├── C4ChangesetPicker.tsx C4ChangesetBar.tsx c4Marks.ts opStyles.ts  # changeset overlay: picker, bar, mark words,
│   │   │                                          # op outlines shared with the Impact tab
│   │   ├── C4PlanComparisonBar.tsx verdictStyles.ts  # plan vs as built: the pair's bar + verdict marks
│   │   ├── c4DiagramMarks.ts C4ExportMenu.tsx  # one mark resolution (diagram + export); the Export menu
│   │   ├── ChatDrawer.tsx ChatPanel.tsx chatAdapter.ts   # DrBot live chat (floating panel / Dock)
│   │   ├── chatPanelLayout.ts chatAnchor.ts  # DrBot panel placement rule + the view area it anchors to
│   │   ├── LoadStatus.tsx     # the Loading… / failed-read line that replaces an empty hint on first load (#636)
│   │   ├── ErrorState.tsx     # the one layout for what the viewer can't show: what happened, what to do, a way back, the id asked for (#669)
│   │   ├── MarkdownText.tsx   # untrusted model prose as markdown (Heimdall ChatMarkdownContent): node pages, changeset descriptions
│   │   ├── markdownExcerpt.ts # pure: a card's one-paragraph excerpt of markdown, as inline tokens (inbox, #588)
│   │   ├── AnnotationsSection.tsx                 # Inspector annotations (Model elements)
│   │   ├── uiStore.ts         # Zustand UI state: view/layer/selection/changeset/canvasDark/chat*/inspectorWidth/expanded/c4*
│   │   ├── domain.ts          # 13-layer slug→color/label map (Product lime #A3E635)
│   │   └── domain-and-nav.css # 12-domain swatch CSS + the NavTree's Sidebar fit (Heimdall's bundle lacks DR domains)
│   ├── data/                  # Stateless hooks + transforms over the API (no UI)
│   │   ├── useModel.ts useSpec.ts useChangesets.ts useAnnotations.ts   # React Query hooks (scoped to the route's checkout)
│   │   ├── checkoutScope.ts useProjects.ts  # the current CheckoutRef, scoped query keys / event filter; GET /api/projects(+/checkouts)
│   │   ├── modelGraph.ts      # /api/model → GraphCanvas nodes/edges; dottedId() + dual-index link resolver
│   │   ├── specGraph.ts       # /api/spec → node-type graph
│   │   ├── relationships.ts   # in/out/cross-layer RelationshipLink derivation
│   │   ├── reach.ts followDepth.ts   # whole-model Heimdall layered index + inspector "followed across layers" reach
│   │   ├── coverage.ts useCoverage.ts  # pure: what the spec allows between layers vs what the model links (Coverage level)
│   │   ├── navMap/navMapLayout.ts navMapCanvasGraph.ts navMapTrigger.ts  # Navigation map (#732): NavMapLayout (an OrthogonalLayout subclass), the graph as GraphCanvas draws it (collapse, orphans set aside), what triggers an edge (flow steps)
│   │   ├── navMap/navMapGraph.ts  # pure: the model as the Navigation map's graph (#735): pages (views bound to a route), page tree, subview@page instances, navigation routes, orphans, summary
│   │   ├── trace.ts           # pure: an element's reach as a Trace (lanes per layer, Testing folded past 12), Model › Trace
│   │   ├── changesetImpact.ts # changeset over the model → multi-origin reach subgraph + per-layer blast radius
│   │   ├── modelOverlay.ts    # the model with a changeset applied (staged) or reverted (applied); netChanges is shared
│   │   ├── changesetReview.ts useChangesetReview.ts  # pure review model + verdict hook (server or localStorage)
│   │   ├── c4/                # the model as a C4 model: c4Model.ts (the dr CLI's `c4` mapping adapted: no C4 rule lives here),
│   │   │                      # mapping/ (mappedGraph.ts, useMappedGraph.ts: a model read through any spec mapping), c4Views.ts (one diagram per level + scope),
│   │   │                      # c4Layout.ts (a C4 view as Heimdall graph data + its compoundLayout, sync), c4Level.ts, useC4Model.ts (shared hook, useC4Overlay,
│   │   │                      # useC4Layout), c4Diff.ts (a changeset's C4 diff + union view),
│   │   │                      # c4PlanCompare.ts (a plan verification's verdicts lifted onto C4 boxes/arrows),
│   │   │                      # c4Export.ts (SVG / PNG / Structurizr DSL / C4-PlantUML of the drawn view),
│   │   │                      # deploymentModel/Views/Layout/Export.ts + useDeploymentModel.ts (the `c4-deployment` mapping),
│   │   │                      # dynamicModel/Views/Layout/Export.ts + useDynamicModel.ts (the `c4-dynamic` mapping: scenarios as numbered steps)
│   │   ├── planVerification.ts usePlanVerification.ts  # the dr CLI's plan-vs-as-built report (validated) + pairing
│   │   ├── tier1.ts useTier1.ts  # Tier 1 wire types (ChangeOrigin, Tier1Status) + origin/spend helpers + status hook
│   │   ├── loadState.ts       # pure: a read's first-load state (loading / error / ready; data in hand = ready)
│   │   ├── commitProgress.ts  # changeset.commit.progress guard + merge + wording; useCommitProgress / useOutsideCommitProgress
│   │   └── changesets.ts      # changeset op-row + diff helpers
│   ├── services/              # KEPT infra: websocketClient, jsonRpcHandler, chatService, errorTracker, chatValidation
│   ├── stores/                # KEPT data stores: authStore, chatStore, connectionStore (+ localReviewStore, checkoutStore)
│   ├── types/                 # chat, annotations, websocket, brands
│   └── utils/                 # fetchInterceptor (auth header), etc.
├── core/                      # Framework-agnostic, NO app/route deps
│   ├── services/generatedApiClient.ts   # AUTO-GENERATED from docs/api-spec.yaml (npm run client:generate)
│   ├── services/exceptionClassifier.ts
│   └── types/                 # model.ts, layers.ts, api-client.ts (generated), exceptions.ts
├── index.css                  # base reset (in `@layer reset`, below every unlayered rule) + --font-family-sans
```

**Architecture Rules:**
- **`ui/`**: presentation only. Composes Heimdall components; reads/writes `uiStore` (Zustand). No data fetching
  logic beyond calling `data/` hooks.
- **`data/`**: stateless hooks + pure transforms over the REST API via TanStack Query. No JSX.
- **`core/`**: NO route/store-from-app dependencies. Kept infrastructure and generated types only (no stores:
  model data comes from the `data/` React Query hooks).
- **Stores**: Zustand only (NO React context for state). Data stores in `stores/`; UI state in `ui/uiStore.ts`.
- **Generated code**: never hand-edit `core/types/api-client.ts` or `core/services/generatedApiClient.ts` —
  regenerate with `npm run client:generate` (runs in `npm run build`).

## Design System: Heimdall

Package `@tinkermonkey/heimdall-ui`, published to npm and pinned to an exact version (0.24.1 today; no `^`/`~` range —
`npm view @tinkermonkey/heimdall-ui versions` before bumping, and confirm `package-lock.json` actually
resolves it via `https://registry.npmjs.org/...` rather than reusing a stale git-resolved lockfile entry;
`npm install` alone won't force that switch if the currently-locked version number already satisfies the
new range, even when the resolution mechanism changed — use `npm install @tinkermonkey/heimdall-ui@<version>
--save-exact` to force a real re-resolve). Components imported from the package; `main.tsx` imports
`@tinkermonkey/heimdall-ui/css` and `@tinkermonkey/heimdall-ui/fonts` once, after `./index.css`.

**Tokens** are CSS custom properties — **always consume tokens, never raw hex**:
- Shell (always dark): `--shell-bg`, `--shell-surface`, `--shell-border`, `--shell-fg-1..4`
- Canvas (light default, flips with `body.dark-canvas`): `--canvas-bg`, `--canvas-surface`, `--canvas-card`,
  `--canvas-border`, `--canvas-fg-1..4`
- Accent: `--accent-primary` = amber `#FBBF24` (Heimdall's default; matches the design)
- Status: `--status-ok/-warn/-error/-emerald/-cyan/-amber/-rose/-violet`

Use them as `rgb(var(--canvas-bg))` etc. so the **dark-canvas toggle** (`uiStore.toggleCanvasDark` →
`body.classList.toggle('dark-canvas')`) flips every canvas region automatically.

**Key Heimdall components in use:** `GraphCanvas` / `GraphNode` / `GraphEdge` / `GraphInspector` /
`GraphToolbar` / `DetailDrawer`, `PageHeader`, `Sidebar`, `Statusbar`, `SegmentedControl`, `ChatContainer` /
`ChatMessage` (+ `ToolBlock` / `ThinkingBlock`) / `ChatComposer` / `ChatSuggestions` / `ChatMarkdownContent`,
`DiffViewer` / `SideBySideDiff`, `StatTile` / `StatGrid`, `StatusBadge` / `Badge` / `Chip`, `Button`,
`TextArea` / `TextInput`, `Select`, `Modal` / `ConfirmDialog` / `Toast`, `RowMenu`, `KVGrid`, `Icon`, and
from 0.10's layered-graph framework the headless `buildLayeredIndex` / `computeReach` (+ `followOptionLabel`).
heimdall-ui 0.11's `useLayeredGraph` + `GraphCanvas layout="layer-lanes"` drive the Changesets Impact
tab; the other framework views (`LayerStack`, `AdjacencyMatrix`, `HivePlot`, `LayeredGraphExplorer`) are
not used yet. (We hand-roll the `AppShell` rather than using `ShellLayout`; `NavTree` is a Heimdall `Sidebar`, #675.)

**Domain colors (load-bearing):** the 13 DR layer colors are NOT in Heimdall's bundle. They live in
`src/apps/embedded/ui/domain.ts` and are applied to graph node swatches via
`.graph-node[data-domain="<slug>"] .graph-node__swatch { background: <hex> }` in `domain-and-nav.css`.
Pass `domainColor` = the **layer slug** (e.g. `data-model`), not a hex.

**Styling Rules:**
1. Compose Heimdall components + tokens; the custom shell layout uses the `ui/*.css` files and inline styles
   (there is no utility-class framework).
2. NEVER hardcode hex in canvas regions — use `rgb(var(--canvas-*))` so dark mode flips it.
3. NEVER use dot notation — `List.Item` → `ListItem`.
4. Add `data-testid` to interactive elements (the E2E suite finds them by it).

## Data / API (the DR CLI)

The dr CLI's **central process** (`dr serve`, default `:8080`; `dr visualize` and DrBot's `review_open` run on it)
serves the built viewer AND the data API for **every project and git checkout** (main checkout + worktrees) of the
user's farm, behind one token (#623, documentation_robotics#1279).

**Checkout scope (#623).** Project data lives ONLY under `/api/projects/{project}/checkouts/{checkout}/...`; the
paths below are relative to that prefix (`/health` and `/api/spec` stay unscoped). The route
`/#/p/:project/c/:checkout/:section/:view` names the checkout: `router.tsx`'s `CheckoutShellRoute` puts it in
`stores/checkoutStore.ts` (not persisted), `websocketClient.setCheckout` and `chatService.setCheckout`, and clears
the previous checkout's selection (`uiStore.clearCheckoutSelection`). Data hooks read it through
`data/checkoutScope.ts` (`useCheckoutRef`, `scopedKey`, `SCOPED_QUERY`) and call the generated client's
`...apiprojectsprojectcheckoutscheckout...` operations; query keys are `[operationId, project, checkout, ...]`
(annotations: `['annotations', project, checkout, elementId]`), so checkouts never share a cache entry. The CLI's
link forms are read in `routes/checkoutLinks.ts`: `/#/p/<p>/c/<c>/` → Model view, `.../changesets/<id>[?element=<id>]`
→ that changeset (its change to the element selected, then `element` dropped), `.../elements/<id>` → Model view on
that element (dotted id or UUID; a missing one says so). `model/graph?node=` takes either too (#653): the router
replaces a dotted id with `?layer=` + the UUID once the model is in (`?layer=` may be left out; `useDefaultSelection`
waits for a selection), and `architecture/diagram?node=` / `?scope=` take a model element's id (#654, below). The token is in the fragment (`?token=` after the route);
`main.tsx` stores and strips it at boot and on `popstate`/`hashchange` (a link pasted into an open tab). A bare `/`
is the picker (`GET /api/projects`; one checkout in the farm opens directly); an old `/#/:section/:view` link opens
the picker, which carries its page over (`?next=`-style `formatNext`/`parseNext`). The topbar's `CheckoutSwitcher`
(Heimdall `Select`s; `GET /api/projects/{project}/checkouts`) sets the hash (no router hooks in `ui/`). A 404 on the
model read, `checkout.removed` or `server.stopping` shows `CheckoutUnavailablePage`. That page, a missing element link (`elements/<id>`), an unknown route (the router's `defaultNotFoundComponent`) and a changeset the
server doesn't have (`ChangesetGone`; it says whether the list shows it) all use `ui/ErrorState.tsx` (#669): a title and lead (what
happened), advice, `actions` (the way back, no back button needed) and `asked` (the id or address, in a copyable code box).
A new error state uses it; `variant="page"` sits on a canvas card over the shell because Heimdall's Buttons are made for canvas tokens. A restarted process has a
NEW token: open tabs can't reconnect until opened from a new link. The unscoped routes answer 410 on a CLI
past slice 4B (not used).

**REST:**
- `GET /health` → `{ status, version }` (no auth)
- `GET /api/model` → `{ nodes:[{id(UUID), spec_node_id, type, layer_id, name, description, attributes,
  source_reference, metadata}], links:[{id, source, target, type, source_layer_id?, target_layer_id?}] }`
- Flagged accepted gaps (#694, spec 0.21.0): a node may carry `accepted_gaps: [{ direction, predicate, other_spec_node_id,
  reason, decided_by, decided_at, changeset, disposition? }]`; `data/flaggedGaps.ts` reads only `disposition: 'flagged'` (a
  malformed entry is skipped) and keeps those no link satisfies (`openFlaggedGaps`: the predicate in the gap's direction to
  an element of `other_spec_node_id`), drawn by `ui/FlaggedGaps.tsx` in the Inspector and the `ChangeInspector` (the latter over
  `overlayModel`, so a link the changeset adds clears it). A dr CLI before 0.19.0 leaves `accepted_gaps` out of `/api/model` and shows
  no flags in the Inspector; changeset snapshots carry it.
- `GET /api/layers/:name`, `GET /api/spec` (per-layer `nodeSchemas` + `relationshipSchemas`),
  `GET /api/changesets`, `GET /api/changesets/:id` (+ `revision`, `origin`, `unstaged` tombstones, `review`,
  delete `blockers`), `PUT /api/changesets/:id/review` (`{ decisions: [{ sequence, verdict|null, note? }] }`),
  `POST /api/changesets/:id/commit` (optional `{ drop, deleteBlockedLinks }` → `dropped`, `linksDeleted`) /
  `POST /api/changesets/:id/discard` (staged only; 404 unknown, 409 not staged or model drifted, 422 failed
  validation or deletes still in use — body `{ error, blockers? }`)
- Changeset purposes (dr CLI with documentation_robotics#1188): list and detail carry `purpose`
  (`plan | chat | bootstrap | reconcile | verification | upgrade-record`), `actions` (`['commit','discard']` while
  staged, `['discard']` for a verification or upgrade record, `[]` once settled) and, on a record, `verifies` (the plan's id); the
  detail adds `scope: { since, codeCommit? }`. Commit refuses a record with a 409 naming the plan (its text
  mentions drift: `isVerificationRecordRefusal`, which matches either record, is checked before `isDriftError`).
  An upgrade record (`dr upgrade` / project_upgrade) holds the relationships a spec migration dropped, as
  staged relationship deletes with `origin.by: upgrade` (`rule` = the retired type); the changeset's own
  `origin.kind` is `upgrade`. Discard DELETES the
  changeset (GET answers 404, it leaves the list), so a new server has no `discarded` history.
- Changeset drift (dr CLI with documentation_robotics#1191): list and detail carry a required `drift`
  `{ state: none|content-free|drifted|not-applicable|unknown, blocksCommit, message }` (a record or settled
  changeset is `not-applicable`). The detail adds, when the base's hash changed, `warnings`, `baseIndex`,
  `overlapping { elements, relationships }` and `baseChanges` (exact `counts` and `layers`, lists cut at 50 with
  `truncated`). The commit route takes NO force. The server sends `changesets.updated` after a model reload, so
  drift stays current. Two generations: an OLDER CLI refuses a drifted commit (409) and says so with
  `blocksCommit: true`; a NEWER one (spec synced 2026-11-20) never refuses for drift: `blocksCommit` is
  deprecated and always false, a drifted plan lands over its overlaps, each overlap carries `consequence` (what
  landing does, for the person) and `resolve` (how to revise the plan, for the agent), the drift adds
  `notChecked { elements, relationships, sentence }` and `rebaselined`, `baseChanges.page { offset, limit,
  totals, returned, nextOffset?, more? }` pages the lists (`?driftLimit=` / `?driftOffset=` on the detail), and
  the commit result may carry `drift { message, overlapping? }`. The viewer shows all three: `rebaselined` (how
  often and when; counts then run from the re-baselined base and no overlap is cleared) beside the overlaps, a
  "Show more" that reads the next base-change page (`useDriftBasePages`, `?driftOffset=` = `page.nextOffset`, same
  `limit`), and the commit result's `drift` on the applied card (`toActionResult` validates it).
- Changeset status `recorded` (dr CLI, a verification record whose plan landed; `actions: ['discard']`) and the detail's
  `stillWriting` (a staged changeset only: the server's sentence when something is staging into it, or holds its
  lock, in the last 30 s; a snapshot that ages out). The viewer files `recorded` under History / Closed, outlined
  neutral (`RecordedChip`), `outcomeOf` says `as-built`, and the page shows `RecordedCard` (Discard record only).
  `stillWriting` warns (`StillWriting.tsx`: header chip, summary-card note with "Check again", the Apply dialog,
  which re-reads the detail as it opens and says "Apply anyway"); it never blocks Apply. The list carries no
  `stillWriting`. Design: the House task's "Agreed UX design".
- `GET /api/changesets/:id/verification?against=<as-built id>` (dr CLI with documentation_robotics' verification
  route; older: a non-JSON 404) → `changeset_verify`'s report for the plan `:id` against an as-built changeset:
  per element / relationship `matched` (exact | probable), `divergent`, `missing`, `unverifiable`, `unplanned`,
  `deletionsNotDone`, by dotted id, plus `asBuiltChangeset`, `confidence` `{ level, because[] }` and `notes`. There is NO overall `verdict` / `verdictText` since CLI 0.11.0 (documentation_robotics#1579; an older CLI still sends them, ignored): the bar shows the confidence and notes, the lists are the evidence (#672). Not in the generated client
  yet: `data/planVerification.ts` declares and validates it.
- `GET /api/tier1` → Tier 1 state + this month's spend (`Tier1Status`; read-only, never a credential value; an
  older dr CLI answers 404). Each change in `GET /api/changesets/:id` (and `unstaged[].change`) may carry
  `origin: { by: tier0|tier1|agent, rule?, provider?, model?, upstream?, p?: { layer, type }, confirmed? }`
- Annotations CRUD: `GET/POST /api/annotations`, `GET/PATCH/DELETE /api/annotations/:id`,
  `GET/POST /api/annotations/:id/replies`. Every route takes an optional `?changeset=` (id or name; dr CLI 0.12.0,
  documentation_robotics#1493): while a changeset is active the CLI stages an annotation in that changeset's own
  `annotations/` folder (it lands in the base annotations with the plan, is discarded with it, and its copy stays in
  the changeset folder as the record). A list read is the base annotations plus the named (default: the active)
  changeset's, each staged one marked `staged: { changeset: <name> }`. The REST commit result carries no
  `annotationsLanded` (the MCP tool's does); the viewer counts the changeset's staged list instead.

**WebSocket (JSON-RPC 2.0, `ws://:8080/ws`):** the client sends `{action: "subscribe" | "unsubscribe", project,
checkout}` for the checkout shown (on open, after each reconnect, and on a switch); every plain event is stamped
with `project` + `checkout`, and `websocketClient` drops events for another checkout (`isForCheckout` in the live
hooks too). New events: `checkout.removed`, `server.stopping`, `changeset.commit.progress` (#628). A server `{type: "error"}` frame is re-emitted as
`server.error`, never the transport's `error`. Chat methods `chat.send` / `chat.status` / `chat.cancel` carry
`project` + `checkout`; streaming notifications `chat.response.chunk` / `chat.tool.invoke` / `chat.thinking` /
`chat.usage` / `chat.error` / `chat.turn.queued` / `chat.turn.started` carry `conversation_id` + `project` +
`checkout`, and `chatService.isForThisConversation` drops any other conversation's or checkout's. A conversation
belongs to one checkout: switching checkout resets it (the greeting reseeds). `chat.turn.queued` →
`chatStore.turnQueued` → a status line in `ChatPanel` until `chat.turn.started`.

**Auth:** Bearer token. `main.tsx` captures a magic-link token from the fragment (the CLI's links) or the query
string, stores it, and cleans the URL; `utils/fetchInterceptor` adds the `Authorization` header; the WS
authenticates via `Sec-WebSocket-Protocol` (a new token after a REST fallback makes it try the websocket again).
For a live check use a scratch farm (`DR_FARM_PATH`) and `dr serve`'s test mode:
`dr serve --foreground --json --port <n> --state-dir <dir> --token-file <file>` (the token is the one you chose; the
process sweeps no other viewers). `scripts/e2e-server.sh` does exactly this.

**Data-shape gotchas (see `data/modelGraph.ts`):**
- `/api/model` `links[]` reference nodes by **UUID OR a canonical dotted id** `{layer}.{type}.{slug(name)}`.
  `dottedId()` builds it and the index keys nodes under both so all links resolve. The dotted id is also the
  **`elementId` the annotations API expects** (not the UUID).
- `/api/spec` node types come from `Object.keys(nodeSchemas)` — `layer.node_types` can be empty.
  `relationshipSchemas` carry `predicate`, `cardinality`, and cross-layer endpoints.

## Views & Features

- **Model view** — per-layer instance `GraphCanvas` (domain-colored nodes + intra-layer edges) +
  `GraphInspector` (properties, in/out + cross-layer relationships with click-to-navigate). `GraphCanvas` is
  keyed by `view:layerId:graphLayout:nodeMarginPreset` so it recenters on switch.
- **Model view by type** (#594) — a **View** control in the Model page header (left of Layout): Graph · Lanes
  by type · Hive by type (`uiStore.modelView`, persisted). Not a Layout value: Layout places the mixed graph,
  while these redraw the layer's own elements grouped by node type (Layout, Inter-layer and the settings flyout
  hide; Relations still filters the links). `data/typeBands.ts` builds the `useLayeredGraph` layering with
  `layerBy: 'kind'`: **Heimdall's "layer" is a DR node type there**, so the code says type band and `layerId`
  only ever means a DR layer. Bands are ordered with the least lane-skipping between linked types (exhaustive up
  to 7 types, greedy above), named with `data/typeLabel.ts`'s short plural (layer word dropped:
  "ApplicationService" → "Services"), and titled with the full count (`.drv-type-lanes` hides Heimdall's own
  count, which is of the nodes drawn). `ui/TypeLanesView.tsx`: `GraphCanvas layout="layer-lanes"`, a lane over
  `BAND_CAP` (48) folds its least-linked elements into a `more:<type>` node that expands on click; selection goes
  through `selectFromCanvas`; its `graphCanvasKey` gets a `:type-lanes` suffix so `?vp=` never crosses views.
  `ui/TypeHiveView.tsx`: `HivePlot`, offered for 3+ types (`HIVE_MIN_TYPES`; with fewer, Hive is disabled and
  lanes show). Heimdall still says "layer" in its own accessible names ("X, Goals layer"): an upstream gap.
- **Node type labels** (#605) — `data/typeLabel.ts` is the one display name for a node type, from the spec
  title (else the type id) and its layer: `singular` ("Application Component"), `plural` ("Application
  Components") and `short` (the plural without the layer's own leading word: "Components"). `short` only where
  the view is scoped to one layer (Model nav tree type groups, by-type lanes and hive); where layers mix (topbar
  search, the Impact tab's group nodes, Schema view, page headers and tables, `titleForSpecNode`) the full form.
  One element's type beside its layer ("application · Application Service": review rows, link ends, the change
  inspector's band and related rows, its neighbourhood, the Impact matches and focus line) is the full singular
  from `data/useTypeName.ts`; the pure review model takes it as `typeNameOf` (`ReviewItem.typeLabel`,
  `LinkEnd.typeName`) and falls back to the type id split into words.
  A count reads `withCount` → "Components · 37". Type ids stay ids (dotted ids, `NodeTypeBadge`, crumbs, the
  spec page's `title` fact, node-type tooltips). A bare lower-case id still splits at its layer's word
  ("applicationservice" → "Application Service"); compounds like OAuth / OpenAPI stay whole.
- **Schema view** — per-layer node-type graph + inspector from `/api/spec` (attributes, predicate edges with
  cardinality).
- **Architecture view: C4 diagrams** (proof of concept) — a fourth top-level view (`#/architecture/diagram`,
  first in the nav accordion) that draws the model as C4 System Context, Container and Component diagrams.
  The reading itself is the dr CLI's: the `c4` spec mapping (rules as data in documentation_robotics'
  `spec/mappings/c4`, maintained through Context Studio) applied by the CLI's engine. The viewer holds no C4 rule
  and never applies one: it asks (documentation_robotics#1401, viewer #662).
  - `data/mapping/mappedGraph.ts` (generic, nothing C4 specific): the wire types (`MappedGraph`), `fetchMappedGraph`
    (`GET /api/projects/{p}/checkouts/{c}/mappings/{id}`: the checkout's model, active changeset projected) and
    `postMappedGraph` (`POST` the same route with `{ nodes, links }`: a model the viewer built, read the same
    way; nothing is stored). `toMappingPayload` sends each node with its dotted id as `path`, so a mapped element
    is named as the viewer names it. An older CLI without the route (404 with no JSON `error`, or an answer
    that isn't a mapped graph) is `MappingRequestError` status 0, `isMappingUnavailable`, and isn't asked again.
    `useMappedGraph(id)` / `useMappedModel(id, base, model, key)` (`useMappedGraph.ts`) are the React Query
    reads, scoped `[mapped-graph, project, checkout, ...]` and invalidated on the websocket `model.updated`
    (`useLiveModelUpdates`). A second mapping needs a presentation, not a second client.
  - `c4Model.ts`: `c4FromMapped(graph, model)` adapts the mapped graph into what the diagrams draw: elements (id =
    the dotted id of the first source), relationships (with the model `linkIds` behind them), `elementOf` /
    `anchorsOf` (model element → the C4 element it is, or is folded onto), `unplaced` (counted, never dropped
    silently) and `issues` (the engine's and the CLI's own). The mapping makes the one synthetic system box
    (`C4_SYSTEM_ID`), and stand-in containers (`container:app`, `container:unassigned`) with an issue each.
    `EMPTY_C4_MODEL` (the system alone) is drawn while the answer is on its way.
  - `useC4Model.ts`: `useC4Model()` reads the checkout's mapped graph; `useC4Overlay` and `useC4PlanComparison`
    build the changeset-overlaid model client-side (`modelOverlay.ts`: that stays here, it is a view of a
    changeset) and send it to the mapping (`POST`), cached per base model and changeset revision. `c4OverlayOf`
    is the pure diff of the two sides.
  - `c4Views.ts`: `buildC4View(model, level, scope)`. Outside elements lift to their nearest ancestor that isn't
    an ancestor of the scope; relationships merge per pair (labels, link count). Context and Container show
    every person and external system, linked or not; a Component diagram shows linked outsiders, capped at
    `OUTSIDE_CAP` (12, most linked first, the rest counted). `resolveScope` falls back to the container with the
    most components. `c4NavRows` feeds the nav tree.
  - `c4Layout.ts`: `c4Graph(view)` turns a view into Heimdall `GraphNodeData` / `GraphEdgeData` (the scope's
    boundary is a node, `C4_BOUNDARY_ID`, and the parent of its in-scope boxes; every card a fixed
    `C4_CARD` 232x124) and `layoutC4View` runs Heimdall's headless `compoundLayout` on it, synchronously: boxes,
    the boundary rectangle, routes and label positions (`findClearLabelPosition`). `GraphCanvas` lays out the
    same graph with the same engine, so the SVG / PNG export (`c4Export.ts`) draws what the canvas draws; an
    e2e test compares the two. `useC4Layout` is a `useMemo` of it. No cache, no loader, no layout library.
  `ui/C4Diagram.tsx` draws that graph with Heimdall's `GraphCanvas layout="compound"`: `renderNode` makes a
  card of `GraphNodeCard` (the kind's icon, status chip, roll-up chip and drill button laid over it; the
  off-screen measuring pass gets an empty box of the same size, found through `useGraphCanvas()` throwing),
  `renderEdge` draws `GraphEdgeShape` in a `<g>` that sets `--graph-edge` / `--graph-edge-strong` for a mark or the
  selection, the boundary is the compound group (dashed, titled "Name [Kind]"), roving focus over the cards
  (arrows move to the nearest card, Enter opens a card with parts, Space selects, Escape clears), the toolbar
  and fullscreen are the canvas's own, and a visually hidden list repeats the arrows. The `nodes` / `edges`
  props are memoised on the view and marks only, so a selection never re-runs the layout. Heimdall fits a
  diagram once, to the canvas as it is at mount, so `ArchitectureCanvas` draws a diagram only after its changeset
  (and the bar above it) has loaded. `ui/ArchitectureCanvas.tsx` adds the header
  (level control), the scope breadcrumb, a `DetailDrawer` for the selected box (its model elements link into the
  Model view through `navigateToElement`) and a footnote saying how much of the model the rules placed. State:
  `uiStore.c4Level` / `c4Scope` / `c4SelectedId` (not persisted), `showC4` (a navigation: bumps `navSeq`, so the
  router pushes) and `selectC4` (replaces). URL: `?level=` / `?scope=` / `?node=`; in this section `node` is a C4
  element id, and the router returns early so it never reaches the Model selection. A link from the dr CLI's
  `viewer_link` names them by MODEL element id (dotted id or UUID, `level` and `scope` optional): once the diagram is
  settled, `ArchitectureCanvas` reads them through `data/c4/c4Link.ts` (`resolveC4Link`: `elementOf` / `anchorsOf`, then
  the diagram that shows the box: person, system, external system on Context; container on Container; component on its
  parent's Component diagram) and `restoreC4`s the result (no history push); an id it can't place is dropped as before. DrBot's context names the
  diagram and the selected box's model elements. Known model gaps it exposes: no ownership (which system an
  element belongs to) and no container membership in the spec. Dynamic export is below (the Dynamic level entry).
  **Changeset overlay** (slice 2): `?changeset=` ⇄ `uiStore.c4ChangesetId` (not persisted; separate from the
  Changesets view's `changesetId`), set by the header's `C4ChangesetPicker` (staged, then applied; testid
  `c4-changeset-picker`), `showC4Overlay` (a navigation; keeps level, scope, selection) or the Changesets view's
  "Open in Architecture" (`showC4(level, scope, { changesetId })`). `data/modelOverlay.ts` (`overlayModel`) nets the
  changes and applies a STAGED changeset forward or REVERTS an applied one (it can't restore links a delete took
  at commit: the changeset doesn't record them, and the bar says so); `data/c4/c4Diff.ts` (`diffC4`) diffs the two
  C4 models, matching elements by their sources, into UNION ids (after id, else the removed element's base id,
  `ghost:` on a collision) with a status per box (added / removed / moved / changed / parts-changed), per arrow
  (added / removed / relabelled / relinked), a roll-up per ancestor, and the changes no diagram shows (`unshown`,
  `unresolved`, `netted`, counted, never dropped); `unionC4View` is the diagram drawn (after + ghosts).
  `useC4Overlay(changesetId)` (in `useC4Model.ts`, takes the id so `data/` never reads the store) caches it per
  model payload, spec and changeset payload. `C4Diagram`'s
  `overlay` prop: a ring in the op's `ui/opStyles.ts` outline (colour AND line style) clear of the selection
  outline, a text chip with a glyph (`ui/c4Marks.ts`: + added, − removed, → moved from X, ~ changed) and, past
  one, the changes behind it (#629: `changeCountLabel` of `sequences.length`, "~ changed · 12 changes", in the
  accessible name as "changed, 12 changes"), a "N changes inside" chip (`rollUpLabel`: the changeset's changes
  below the box, each once), ghosts (`c4-card--ghost`: faded, dotted, never drillable), arrows stroked in the op
  colour with their own dash pattern, a glyph on the label and, past one, its count at the end
  (`c4Layout.ts`'s `c4MarkedEdgeLabel` joins them; the canvas and the export wrap the label to
  `C4_EDGE_LABEL_MAX_WIDTH`, so none is cut); the status (with its count) is in every card's accessible name and
  in the hidden arrow list. A link change can count on its arrow and on both end boxes, so children's counts
  don't sum to the parent's chip: `ui/C4ChangesetBar.tsx` (`scope` prop) states the drawn scope's total instead
  ("81 changes inside Web App, each counted once", `scopeChangesLabel`, the same number as the chip followed),
  and the drawer says the chip counts each change once. The bar under the
  breadcrumb: name, purpose, "staged, shown applied" / "applied, shown reverted", `DriftBadge`, tally, scope
  total, legend, what the diagrams leave out, Review in Changesets, Clear. The drawer's "In this changeset" lists the changes
  behind the box (this box / inside it / its arrows), each `#seq` opening it in the Changesets review
  (`selectChangeset` + `selectChange`); a staged changeset's new box lists its model elements without links. A
  selection the drawn diagram doesn't hold is dropped once the overlay has loaded. DrBot's context names the
  overlaid changeset, how it is drawn and the selected box's status.
  **Plan vs as built** (slice 3): `?changeset=<plan>&built=<as-built>` ⇄ `uiStore.c4BuiltId` (not persisted; set
  with `showC4Overlay(planId, builtId)`, `showC4(level, scope, { changesetId, builtId })`; any overlay change without
  it clears it). The verdicts are the dr CLI's (`GET /api/changesets/:id/verification`), never a viewer matcher:
  `data/planVerification.ts` validates the report (malformed items dropped and counted) and pairs a plan with its
  verification records (`verifies`) first, then any verification / reconcile / bootstrap changeset by hand
  (`asBuiltChoices`); an older CLI reads as `unavailable` (the bar says so, the diagram shows the plan without
  verdicts). `useC4PlanComparison` (in `useC4Model.ts`) draws the model as the plan leaves it with the as-built laid
  over it (`comparisonModel`: staged sides applied, applied ones already in the model) and `compareC4Plan` lifts the
  verdicts onto it (report ids resolve exactly, loosely, or, for a slug the CLI shortened past 100 characters to
  `<cut>-<8 hex>`, by the one element of that type whose slug starts with the cut; a probable match's as-built
  twin is marked too): an element onto the C4 element it is or the ones it is folded onto, a relationship onto every
  arrow carrying its model link (`viewArrowVerdicts` per drawn view); a box shows its worst verdict (missing >
  divergent > probable > unverifiable > built; unplanned only alone, "unplanned additions" when only folded parts
  are), a box above counts its marked boxes ("17 inside"); what reaches no box is counted (`unshown`). Marks:
  `ui/verdictStyles.ts` (✓ emerald solid, ≈ cyan dashed, ≠ amber double, ∅ rose dotted, ? no outline, + violet
  groove; arrows by dash pattern), drawn by `C4Diagram`'s `comparison` prop in the overlay's slots (never both).
  `C4PlanComparisonBar` replaces the changeset bar (as-built picker, the CLI's verdict text, tally, legend, left
  out, Show the plan only, Clear); the drawer gets "Plan vs as built". Entry points: the changeset bar's "Compare
  with what was built" (a plan with a verification record of its own; other as-built changesets only through the
  bar's picker, never as a default) and the Changesets view's "Compare on the diagrams" (a
  plan with a record, or the record). The route runs `changeset_verify` on each read: a second or more.
  **Export** (slice 4): the header's `C4ExportMenu` (Heimdall `RowMenu`, items disabled until the diagram is laid
  out, a polite status line after each download) saves the diagram ON SCREEN as `<level>-<scope>.<ext>`
  (`exportFileName`: `container-software-system.svg`). `data/c4/c4Export.ts`: `toSvg` draws a standalone SVG from the
  view + layout (not a DOM capture; colours as hex from the live canvas tokens via `readExportPalette`, so a dark
  canvas exports dark; fonts named inline), `toPng` rasterises it through a canvas at 2x (browser only), `toPlantUml`
  writes C4-PlantUML (level's stdlib include, macro per kind, `*_Boundary` for the scope, `Rel` per arrow) and
  `toStructurizr(view, c4Model, marks)` a workspace nested as Structurizr requires (components in their nearest
  container via `c4Ancestors`, containers in the system) with ONE view of the level's kind that `include`s exactly
  the drawn ids. Identifiers are `[A-Za-z_]\w*`, unique per file; quotes become single quotes. Marks: `C4Diagram` and
  the export share `ui/c4DiagramMarks.ts` (`cardMark` / `edgeMark` / `isGhost`; `toExportMarks` resolves each token
  to a colour): drawn as rings and chips in the SVG, `$tags` + `AddElementTag` / `AddRelTag` with a legend in
  PlantUML, tags + `styles` (and `//` legend lines at the top) in Structurizr. An overlay arrow's dash lives in
  `c4-diagram.css` on screen and in `OVERLAY_EDGE_DASH` for the export: change both together.
- **Architecture view: Deployment diagram** (#658) — a fourth level of the Architecture view beside Context,
  Container and Component (`level=deployment`; the environment is the scope: `?scope=environment:production`).
  Like C4 it is the dr CLI's reading, not the viewer's: the `c4-deployment` spec mapping (documentation_robotics
  PRs #1758, #1765, #1767, #1773) draws deployment nodes and infrastructure nodes nested by their `parentId`, and
  container instances (`<container>@<host>`) inside the node that runs them. `data/c4/deploymentModel.ts`
  adapts the mapped graph (`deploymentFromMapped`), `deploymentViews.ts` builds one view per environment root
  (default the first; `environment:unassigned` last), `deploymentLayout.ts` lays it out with Heimdall's compound
  layout and `ui/DeploymentDiagram.tsx` draws it on `GraphCanvas layout="compound"` with `GraphNodeCard`s, so the
  toolbar, lock, fullscreen and viewport history are the C4 diagram's. `connects` arrows (infrastructure links) are
  dashed and undirected; `uses` arrows between instances are solid. Containers with no instance are listed in a
  "not deployed" footnote, not drawn. Keyboard: cards and groups (the environment, nodes holding boxes) are ONE roving
  Tab stop (heimdall-ui 0.19.1 `groupTabStopId`, `onGroupFocus`, `onGroupKeyDown`, `groupsRef`); arrows go to the nearest
  card or group header strip, Enter/Space select, Escape clears. Export reuses `ExportMenu` (`deployment-<env>.svg|png|dsl|puml`).
  **Graceful degradation**: a CLI without the mapping answers 404 (`isMappingMissing`); the level stays in the
  control and its page says the mapping is missing and which CLI carries it, never an error. Tests replay
  `tests/fixtures/c4-deployment-mapping.json` (`tests/helpers/deploymentMapped.ts`); E2E
  (`tests/e2e/deployment.spec.ts`) replays it through `page.route`, and its real-CLI tests skip with a reason
  when the server lacks the mapping (`deploymentMappingAvailable`).
- **Architecture view: Dynamic diagram** (#659) — a sixth level of the Architecture view beside Context, Container, Component
  and Deployment (`level=dynamic`, nav row "Dynamic" after Deployment, `data-testid="nav-c4-dynamic"`; `c4LevelOf` reads it as `context`;
  the scenario is the scope: `?scope=<flow dotted id>`, no scope or an unknown one opens the first scenario and the URL is corrected).
  Like C4 and Deployment it is the dr CLI's reading, not the viewer's: the `c4-dynamic` spec mapping (dr CLI 0.17.0) makes one
  scenario of each navigation flow (`sequences[]`: `participants`, numbered `steps` with `sourceId` / `targetId` / `label` /
  `stepId` / `rule`, `issues`). There are no call cascades: a step is a flow step that opens a view in another container.
  `data/c4/dynamicModel.ts` adapts the mapped graph (`dynamicFromMapped`; the same elements and ids as the Container diagram,
  via `c4FromMapped`, so a participant is that diagram's box; a malformed scenario or step is dropped and counted in
  `unreadable`; `shortStepLabel` cuts an arrow's text from the step's whole description), `dynamicViews.ts` builds one view per
  scenario (participants in order of first appearance; two steps on one pair are two arrows, `step:<n>`), `dynamicLayout.ts`
  lays it out and `ui/DynamicDiagram.tsx` draws it on `GraphCanvas layout="manual"` with the Container diagram's `c4-card`s.
  It does not use `compound`: compound routing draws parallel arrows between one pair on top of each other, so the layout is
  its own: participants in a row, each arrow a square-cornered U on its own lane under the row (nested, labelled `N. text`), ports
  spread along the card bottoms; an invisible extent node (`DYNAMIC_EXTENT_ID`) keeps the lanes in the canvas's fit, because
  Heimdall fits to nodes, not edges. `ui/DynamicCanvas.tsx`: header (level control, scenario `Select` when there are several, step
  count), an "About this scenario" bar (the flow's description, the mapping's issues as a notice, "Open the flow in Model"), the
  diagram, a collapsible Steps list (the keyboard path to an arrow), and a `DetailDrawer` for a card (its steps, its model
  elements) or a step (its whole text, rule, the flow step in the Model view). `?node=` is a participant id, `step:<n>`, or a
  model element id the router resolves through `elementOf`. Keyboard: cards are ONE roving Tab stop (arrows move to the nearest
  card, Enter/Space select, Escape clears); steps through the list. A CLI without the mapping answers 404 (`isMappingMissing`):
  the page says so and names the CLI release, never an error; a model with no flows and a flow with no steps each have a message.
  Tests replay `tests/fixtures/c4-dynamic-mapping.json` (`tests/helpers/dynamicMapped.ts`); E2E (`tests/e2e/dynamic.spec.ts`) replays
  it through `page.route`, and its real-CLI tests skip with a reason when the server lacks the mapping (`dynamicMappingAvailable`).
  **Export** (#747): the header's `ExportMenu` (the Deployment level's generic one, `ui/C4ExportMenu.tsx`: disabled until the diagram is laid out, a polite status
  line after each download) saves the scenario on screen as `dynamic-<scenario>.<ext>` (`dynamicFileName`: `dynamic-explore-the-model-flow.svg`). `data/c4/dynamicExport.ts`:
  `toDynamicSvg` draws from `layoutDynamicView`'s boxes and routes (not a DOM capture): `c4Export`'s `svgCard` per participant, each step's square-cornered arrow and its
  `N. text` label, colours as hex from the live canvas tokens (`readExportPalette`, so a dark canvas exports dark); the PNG is `toPng` of it at 2x. `toDynamicStructurizr`
  writes the participants, one relationship per distinct step (source, target, text) and ONE `dynamic` view, scoped to the software system (`*` when no container takes part),
  whose relationships are ordered `1:` … `n:` (the step numbers); `toDynamicPlantUml` the `C4_Dynamic.puml` include, the participants (containers in a `System_Boundary`) and a
  `Rel(…, $index="n")` per step. The text formats carry each arrow's short text (what the screen draws), not the flow step's whole description. The screen marks no card, so
  the scenario's issues travel as the SVG's `<desc>` and as `//` / `'` comments in the text formats. E2E (`dynamic.spec.ts`) downloads all four and compares the SVG's cards with the canvas's.
- **Architecture view: Coverage** (#718, heimdall-ui 0.19.1) — a fifth level of the Architecture view (`level=coverage`,
  nav row "Coverage" under Deployment, `data-testid="nav-c4-coverage"`): which link types the spec allows between
  layers and how many this model uses. The baseline is computed in the viewer, not by the dr CLI: `data/coverage.ts`
  (`buildCoverage(spec, model, index)`) takes each `/api/spec` relationship schema as one allowed link type (source
  type, predicate, destination type) and matches each model link by `"<src layer.type>|<tgt layer.type>|<link type>"`,
  ends resolved through `buildModelIndex` (UUID or dotted id). A type is used when it has at least one link; a link
  with no schema is off-spec and one whose ends don't resolve is counted apart, never dropped. Totals are
  cross-layer only (the diagonal is context); a pair is `<source>:<target>` (`pairKey` / `parsePairKey`), its state
  `none | gap | partial | full | off-spec`. `useCoverage()` is the hook (model + spec load states; no baseline when the
  spec has no relationship schemas, and the page says so). `ui/CoverageCanvas.tsx` is the shell: page header, a
  Heat map / Rules `SegmentedControl`, the level control, then the body. `CoverageHeatMap.tsx`: three `StatTile`s, a
  Link types / Links metric control, and for Link types a viewer-drawn 13x13 grid of `used/allowed` cells (Heimdall's
  `AdjacencyMatrix aggregate="layer"` carries counts only, no allowed baseline, so it cannot draw used/allowed or the
  dashed "allowed, none modelled" cells); the Links metric uses `AdjacencyMatrix aggregate="layer"` with
  `onLayerCellSelect`. `CoveragePair.tsx`: a pair's panel (chips, progress bar, reading, link-type list with link
  counts, Open element matrix, Open rules for this pair) and `CoveragePairMatrix`, a Heimdall `AdjacencyMatrix` of the
  pair's own elements. State: the pair is `uiStore.c4Scope`, plus `coverageTab` (`map | matrix | rules`) and
  `coverageMetric` (`types | links`), none persisted; `showCoverage(pair, tab)` and `setCoverageMetric` navigate
  (`navSeq`, so a history step), `restoreCoverage` is the router's. URL: `?level=coverage&scope=<pair>&tab=matrix|rules
  &metric=links`; an unknown pair is dropped. **Rules tab (#719):** `ui/CoverageRules.tsx`, given the `Coverage`, the open pair (null: every pair) and the model. Lists the spec's relationship rules (each `LinkType`: source type, predicate, destination type, cardinality, required) grouped by layer pair in spec order, each with whether the model uses it (`linkIds`) and, opened, its model links (a way into the Model view); a status filter (All / Modelled / Not modelled) and a text filter are local to the tab; a group heading opens that pair, "All pairs" clears it; the model's links the spec has no rule for close the list. Test ids `coverage-rules`, `coverage-rule` (`data-used`), `coverage-rule-toggle`, `coverage-rules-status`, `coverage-rules-search`, `coverage-rules-all`, `coverage-rules-offspec`. Nothing is recounted: the numbers are `data/coverage.ts`'s. DrBot's context names the open pair.
- **Architecture view: Navigation** (#732, heimdall-ui 0.24.0) — a sixth level of the Architecture view (`level=navigation`,
  nav row "Navigation" under Coverage, `data-testid="nav-c4-navigation"`; `c4LevelOf` reads it as `context`): the app's pages,
  the views each holds and how a reader moves between them. `data/navMap/navMapGraph.ts` (#735) builds the graph; `navMapCanvasGraph`
  turns it into `GraphCanvas` nodes and edges (orphans set aside for the "Not in tree" block, one page collapsed at a time with its
  routes carried to the page); `navMapLayout.ts` is `class NavMapLayout extends OrthogonalLayout` (overrides `isPageNode`,
  `isStructural`, `isNavigationRoute`; `viewWrap` 4), one instance passed as `layoutEngine`. Tree and fan edges are structural and
  always drawn; a route (`navigates-to`) is drawn only when it touches the hovered or selected node, `labelOnlyInFocus` shows its
  label. Edge objects given to `renderEdge` carry no custom fields: the canvas keeps an id to role map. Selecting an edge opens the
  details drawer's "What triggers it": the modelled flow steps that `navigates-to` the route it arrives at (`navMapTrigger.ts`;
  steps that happen on the route it leaves from win), or a line saying the model has none. The drawer is the canvas's own
  `DetailDrawer` (the Inspector is tied to the Model/Schema selection), with "Open in Model". Heimdall has no blue token, so the page
  band is `--status-violet`, a root `--status-emerald`, a route `--status-cyan`. A summary strip under the map (`ui/NavMapSummary.tsx`, `data/navMap/navMapSummary.ts`) counts pages, roots, sub-views, views not in the
  tree, shared and routes, carries the legend, and for a thin model says so (`degenerate`: a model whose routes aggregate nothing reads as the flat row it is). A
  controls row above the map holds Find (Heimdall `FilterBar`, `data/navMap/navMapSearch.ts` over `data/search.ts`'s tiers: a match
  expands the page holding it and is marked, clearing it puts the reader's collapse back), Routes (On demand / All / Off: All is `showAllRelations`, Off hides route lines in CSS, so
  nothing re-lays-out either way) and Expand all / Collapse all. Keyboard (`data/navMap/navMapKeyboard.ts`): every card (page, sub-view, view not in the tree) is one roving Tab stop;
  arrows move to the nearest card (Up/Down stay among pages or among views first), Home/End, Enter/Space select, Escape clears, focus pans the card into view. Selection is
  `uiStore.c4SelectedId` (a node or a route edge id) in `?node=`, via `selectC4`, so Back and Forward replay it; the viewport is `?vp=` (`c4CanvasKey`). The Inspector is not reused
  (it is tied to the Model/Schema selection); the DetailDrawer stays. `NAV_MAP_VIEW_WRAP` (`navMapLayout.ts`, 4) is the one constant for how many views a row holds. Test ids `navmap`,
  `navmap-page(-node|-toggle|-count)`, `navmap-subview`, `navmap-orphan(s)`, `navmap-edge` (`data-role`), `navmap-details(-name|-open|-route)`,
  `navmap-trigger(-panel|-none|-anywhere|-more)`, `navmap-summary(-pages|-roots|-sub-views|-orphans|-shared|-routes|-notes)`, `navmap-controls`, `navmap-find(-status)`,
  `navmap-routes-control`, `navmap-expand-all`, `navmap-collapse-all`, `navmap-empty`.
- **Node page descriptions** (#593) — `PageView` shows the record's own `description` in a "Description"
  section above the stats and facts, as markdown via `ui/MarkdownText.tsx` (Heimdall `ChatMarkdownContent`:
  react-markdown, no raw HTML, `javascript:` links stripped; `.drv-markdown` sets it as 14px `--canvas-fg-2` page
  prose, so plain text reads as before). Shown in full, never collapsed. A layer page's generated lead is
  `PageData.summary` (plain text, above it); the description is never a fact. Reuse `MarkdownText` for any other
  model prose.
- **Changeset descriptions as markdown** (#588) — the dr CLI writes a changeset's description as markdown (an
  intent, an **In scope** list with ids in code spans, a **Done when**; documentation_robotics#1210); plain text
  from an older CLI reads as before. `ChangesetCanvas` shows it above the review list through
  `FoldableMarkdownText` (`MarkdownText.tsx`): a text over `FOLD_CHARS` (420) or `FOLD_LINES` (6) non-blank lines
  (`isLongText`, by source, never measured) folds to ~6 lines under a mask fade behind a Show more / Show less
  `.drv-linkbtn` (`aria-expanded`, `aria-controls`); `.drv-markdown--compact` keeps the old 13px / 1.5. The inbox
  card shows `MarkdownExcerpt`: `ui/markdownExcerpt.ts` takes the first paragraph (a lone heading skipped, a list's
  first item, fences / rules / HTML tags dropped) and splits it into inline tokens (code spans, strong, emphasis; a
  link keeps only its text, so the card has no nested link), rendered as React text, clamped to two lines. The
  `ChangesetInspector` overview does NOT show the description: the canvas header beside it already does.
- **Inspector selection drawer** (`Inspector.tsx`, both Model + Schema) — a Heimdall `DetailDrawer` overlay
  floating over the graph area's right edge, not a permanent sidebar column: translucent/blurred (0.9 opaque since heimdall-ui 0.22.0), auto-hides
  (`open={!!metadata}`) when nothing's selected, resizable via its own left-edge handle (local `width` state,
  default 320px). Rendered inside `Canvas.tsx`'s `position: relative` graph wrapper (must be — that's the
  ancestor `DetailDrawer` overlays), graph-mode only. Changesets keeps its own permanent
  `ChangesetInspector` column (not converted to a drawer). Its two "free" corners (top-left/bottom-left —
  the right edge is flush against the canvas) are rounded via a `.detail-drawer` override in
  `domain-and-nav.css` using `--radius-lg`, the same "normal" radius other floating Heimdall panels use;
  Heimdall's own `DetailDrawer.css` ships it flush (no radius at all).
- **Graph layout/display controls** — split by how often they're used (Model + Schema views):
  - **Page header** (`GraphHeaderControls` in `Canvas.tsx`, left of the graph/page toggle, graph mode only):
    Layout (`graphLayout`: Clustered `force-clustered` / Organic `organic` default / Orthogonal — the only
    three offered; a persisted force/galaxy/radial-tree falls back to organic), Relations
    (`showAllRelations`), Inter-layer (`showInterLayerNodes`, Model only). The header gets a `canvas-header`
    class whose CSS (`domain-and-nav.css`) lets the actions wrap below the title in a narrow canvas —
    Heimdall's `PageHeader` never wraps and otherwise crushes the title.
  - **Settings flyout** (`GraphControls`, gear top-left over the graph): Display (`nodeDisplay`, Model only),
    Node margin (`nodeMarginPreset`), Boundaries (`showClusterBoundaries`, Clustered only). Collapsed to a
    transparent `.graph-toolbar__btn` icon; hover/focus expands a translucent panel. The gear and panel sit
    in ONE `pointer-events: auto` box with the space between them as `paddingTop` — they used to be
    separate boxes with a pointer-events-none margin between, so a slow move from the gear to the panel
    "left" and closed it. Mouse-leave closes after `FLYOUT_CLOSE_DELAY_MS` (cancelled by re-entering); blur
    closes at once. Collapse is `relatedTarget`-based (`collapseIfLeavingFlyout`), so moving between
    controls inside it doesn't close it.
  "Structural" relations use
  `data/predicates.ts`'s `isStructuralEdge` — a hardcoded DR predicate `category` classification
  (mirrors `ui/domain.ts`'s hardcoded layer colors; not exposed by `/api/model` or `/api/spec`). The
  built-in `GraphToolbar` (zoom/lock/fullscreen + galaxy's live-simulation toggle) is pinned
  `toolbarPosition="bottom-left"` — not bottom-right, which collides with the Inspector `DetailDrawer`
  floating over the graph's right edge whenever a node is selected — forced into a vertical stack via a
  `.graph-toolbar--bottom-left` override in `domain-and-nav.css` (Heimdall only stacks vertically for
  `left-center`/`right-center` natively).
  `GraphCanvas`'s `onBackgroundClick` reuses `selectLayer(layerId)` (clearing `selectedId`/`focus` back to
  `'layer'`) so clicking empty canvas deselects — the only way the Inspector drawer's auto-hide is
  reachable.
- **Selection auto-centers (except on-canvas clicks), Fullscreen includes the overlay chrome** (heimdall-ui
  0.7.0) — `GraphCanvas`'s `centerOnSelect` (Model + Schema) pans to the selected node when the selection
  comes from elsewhere: a NavTree click, a cross-layer navigate-to link, a URL-restored deep link. It is
  turned OFF while the current selection came from clicking that node in the graph (re-centering under the
  pointer was distracting): `Canvas.tsx` records `{ id, navSeq }` in `canvasClick` via `selectFromCanvas`,
  which EVERY on-canvas select path must use — `GraphCanvas`'s `onNodeSelect` and the `ModelCardNode`/
  `PillNode` `onSelect` (they handle their own click). A new selection or a `navSeq` bump re-enables it.
  `fullscreenContainerRef={canvasAreaRef}` — a ref on `Canvas.tsx`'s
  graph-mode `position: relative` wrapper — points the built-in toolbar's Fullscreen button at that
  wrapper instead of `GraphCanvas`'s own root, so `GraphControls` and `Inspector` (both its siblings,
  outside what the native Fullscreen API would otherwise render) stay visible while fullscreen.
- **Predicate hover explanations wait 3s** (`PREDICATE_TOOLTIP_DELAY_MS` in `ui/PredicateTooltip.tsx`) —
  predicates are also click targets (navigate / select the edge), and a quick tooltip covered them while
  aiming. `PredicateTooltip` (inspector, page tables, edge inspector) passes it as `RichTooltip`'s
  `openDelay`; keyboard focus still opens immediately. Graph edges do NOT use heimdall's `edgeTooltip` prop
  (it pins the tooltip above the edge midpoint — right over the predicate label it explains, with a fixed
  200ms delay): `Canvas.tsx` feeds `onEdgeHover` into `ui/useHoverDwell.ts` and, after 3s, renders the same
  `TooltipCard` the layer/element pills use (exported from `RichTooltip.tsx`), anchored to the edge's label
  via `ui/edgeTooltipAnchor.ts` and auto-placed on a side with room (`track` follows it through pan/zoom,
  `passThrough` keeps it out of the pointer's way). That hover state is local to Canvas — never route edge
  hover through the store or the `edges` memo (re-runs the layout; see `useEdgeInteraction.ts`).
- **Changesets view: review, change by change** — the view opens on an inbox (`ChangesetInbox`, no
  changeset selected; `AppShell` no longer auto-selects one and hides the inspector column): staged changesets
  *waiting on you* / *waiting on DrBot* (every change decided, some asks) with review progress, then *applied
  and discarded*. Opening/closing a changeset PUSHES history; a `#/changesets/list` entry without `?changeset=`
  is the inbox. A changeset's Review tab (`ChangesetReviewPanel`) gives each change a verdict — Keep / Drop /
  Ask DrBot — instead of one Apply for the lot (DrBot stages under `dr visualize --with-changesets`, never
  commits). `data/changesetReview.ts` is the pure model (see its header): review-weight groups (blocked
  deletes, routine updates with a bulk "Keep N routine", new elements, new links, removals), add-then-delete
  "cancel out" pairs folded away (never a delete with blockers: the server checks every staged delete), effective decisions (a decision on a change rewritten after it no longer
  counts), the server's drop cascade (dropping an add leaves out its links/updates), dropped link deletes a
  kept element delete contradicts (`conflicts`, Apply waits), the since-your-review diff (revised / new /
  withdrawn / carried over, from `revision`, `unstaged` tombstones and `review.lastReviewedRevision`) and the
  apply plan. `reviewCounts` is the decided / total / asked definition shared with the dr CLI's list (total =
  staged minus pair members; a change cascaded from a dropped add counts as decided); the inbox works it out
  from the detail + local verdicts for an older CLI. A kept delete that gains a blocker the reviewer hadn't
  seen (`localReviewStore.blockersSeen`, recorded per keep) goes back to "needs decision". A summary card (headline, tally, pills, `ProgressBar`, Discard / Keep the other N / Apply) and
  Show (Since your review · Needs decision · Decided · All) / Group by (Review weight · Layer · Sequence)
  `SegmentedControl`s sit over the rows, then a legend: the CHANGE chip is a filled Heimdall `Chip` with a
  glyph (`+ element`, `+ link`, `~ update`, `− delete`), YOUR DECISION an outlined round pill with a glyph
  (`VerdictChip` → `.drv-verdict`; Needs decision dashed) in its own labelled column. A link row is a
  `LinkChain` [source] —predicate→ [target] built from `ReviewItem.ends` (name, layer, type from the dotted
  id, `isNew` = this changeset adds it → dashed); there are no "new source/target" chips (they read as a
  source reference). An element add's chip is "N new links · o out · i in". The change inspector opens with
  a layer band ("Adds to Product layer · as a feature"), labelled Change / Your decision / Decided by rows,
  `ChangeLinkCard` for a link, `ChangeNeighbourhood` (wrapped lanes, not a GraphCanvas: Heimdall lanes are
  one row per layer and unreadable at 380px), links grouped Out of / Into (other end's type + layer, NEW, a
  decision only when it isn't Keep) and an always-shown Source reference. A row selects `uiStore.changeSeq` (not persisted, cleared on a
  changeset switch), and the permanent inspector column becomes `ChangeInspector`: decision + note (Ask DrBot
  with a note also posts it as an annotation on the element — not for an element only this changeset adds), a
  blocked delete's Resolve choices (Delete the links too = keep, Keep the element = drop; radios only pick,
  Confirm records, Clear verdict clears), before/after per changed field (field in amber), source, the
  changeset's other changes on that element, the JSON diff and comments; with no change selected it shows the
  changeset overview (`BlastRadius`, StatTiles). Apply does NOT need a verdict on every change (#573):
  `model.canApply` waits only on an undecided delete still in use (`blockedUndecided`), an ask or a drop
  conflict; every other undecided change lands as kept (`apply.undecided`, in neither body list — the server
  lands what it isn't told to drop). `model.ready` still means "every change decided". Apply opens
  `ApplyConfirm` (what lands, what's left out incl. cascades, links deleted with their elements, how many
  undecided land as kept) and commits through the generated
  `usePostapichangesetschangesetIdcommit` with body `{ drop, deleteBlockedLinks }` (BOTH lists, always — the
  server only applies reviewed-commit rules when the body names either); a committed changeset shows
  `AppliedResult` (landed by layer, what was left out, how many landed without a decision — server mode only). Refusals inline: 409 drift (an older dr CLI: "nothing was written, your
  decisions are kept"), 422 `blockers` (named per delete), else the server's `{ error }`.
  **Commit progress** (#628, needs documentation_robotics#1361): while the commit request runs, the summary card's
  decided bar gives way to `ui/CommitProgressBar.tsx` (Apply, Keep and Discard stay shut). `data/commitProgress.ts`
  reads the server's `changeset.commit.progress` frame (`{ type, changesetId, applied, total, phase?, layer?,
  failed?, project, checkout }`; phases validating → applying → saving → reloading → done; a JSON-RPC
  notification with the same params is read too) through `toCommitProgress` (string id, non-negative integer
  counts, `applied` clamped to `total`, text phase/layer, `failed` only as `true`; anything else dropped) and
  `mergeCommitProgress` (other changesets ignored, never backwards within a phase). Determinate: "Applying 340
  of 1,200 changes · saving" + layer, `role="progressbar"` with `aria-valuenow`/`-max`. Before the first frame or
  on an older dr CLI: indeterminate, "Applying N changes…" (N in the server's measure: what lands plus the folded
  add-then-delete pairs, so the first frame's total matches), a sliding fill (still under reduced motion), no
  `aria-valuenow`. A polite `role="status"` region (mounted empty, text set in an effect) speaks at the start,
  each phase and each quarter (`commitProgressAnnouncement`). A refusal after progress keeps the bar frozen in rose
  ("Stopped at 4 of 30 · validating") above the inline error until a decision changes (`commit.reset()`). The
  `StatusBar` shows a compact bar for a commit this tab didn't start (the CLI's MCP `changeset_commit`, DrBot):
  `useOutsideCommitProgress` skips ids `markOwnCommit` registered and keeps it until `done` (then 1.5 s) or
  `failed` (shown stopped, 5 s), with a 60 s cap after the last frame. A separate `dr changeset commit` process
  sends nothing.
  Verdicts: `useChangesetReview` → its own `useMutation` over the generated client's
  `putapichangesetschangesetIdreview`, with hook-level `onMutate` (cancel detail fetches, optimistic write) /
  `onError` (revert only that PUT's verdicts on the CURRENT cached detail — never a stale snapshot, which would
  wipe a websocket refetch) and a mutation `scope` per changeset so PUTs run one at a time, in order; the
  detail refetches when the last queued PUT settles. Apply / Discard clear the changeset's local verdicts. **Older dr CLI**
  (no `review` in the detail, or the PUT answers 404/405 without a JSON `{ error }`): verdicts live in
  localStorage (`stores/localReviewStore.ts`, key `dr-viewer-local-review`, by changeset id + sequence), Drop
  is hidden with an explanation, and Apply sends no body. The generated mutation hooks are typed without
  variables — pass a body through `mutateWithBody`. Two hooks in `AppShell` keep the cache fresh past its
  5-minute `staleTime`: `useLiveModelUpdates` (`data/useModel.ts`) refetches model + changesets on the
  server's `model.updated` WebSocket broadcast (any model-file write: CLI, DrBot, an Apply);
  `useLiveChangesetUpdates` (`data/useChangesets.ts`) refetches changesets on the server's
  `changesets.updated` broadcast (any write under `documentation-robotics/changesets/`, every verdict, Apply
  and Discard). Styles: `ui/changeset-review.css` (tokens + Heimdall `--semantic-*` chip colours only).
- **Changesets by purpose** (#575) — `data/changesetPurpose.ts` reads `purpose` / `actions` / `verifies` /
  `scope` (known values only, as `tier1.ts` does) and renders them, never inferring from names
  (`-as-built`) or descriptions. Apply and Discard (summary card) come from `canDo(cs, move)`: the server's
  `actions`, else (an older dr CLI) any staged changeset. A verification record gets Discard only (no Apply, no
  bulk keep). The bulk keep reads "Keep all N" before anything is decided, "Keep the other N" after, and
  "Keep N, not the M blocked deletes" when blocked deletes are left out (`keepRestLabel`). The inbox (`inboxGroups`): Waiting on you / on DrBot = plans, chat and changesets with
  no known purpose; "Ready to land as built" = bootstrap / reconcile; "Verification records", each paired with
  its plan (a plan's card links its records); "Upgrade records" (what a spec upgrade dropped: review, restore by
  hand in a plan, discard); History (with a PURPOSE column). The canvas eyebrow names the
  purpose, `PurposeNote` gives its lifecycle (a record leads with its plan and what extraction read), NavTree
  puts the purpose in the row's title / accessible name. A 404 detail shows `ChangesetGone`; a discard on a
  server that sends `actions` returns to the inbox with a toast (`ChangesetReviewPanel`'s `onGone`).
- **Drift before Apply** (#576) — `data/changesetDrift.ts` validates `drift` (as `tier1.ts` does; malformed
  dropped, none from an older dr CLI; `consequence` / `resolve` / `notChecked` / `page` optional, kept only when
  well formed) and `driftTone` reads it: `blocks` (server's `blocksCommit`: an older CLI that refuses),
  `overlaps` (`drifted` without `blocksCommit`: a newer CLI that lands it over its overlaps), `quiet`
  (content-free), `unchecked` (unknown), `settled` (not-applicable). `ui/DriftNotice.tsx`: `DriftBadge` ("Base
  changed since this was staged", the message as its title) on `blocks` (rose) and `overlaps` (amber), on the
  inbox card, canvas header and inspector. `DriftApplyNote` on the summary card before Apply (which stays
  enabled: the person decides): on `blocks` the server will likely refuse the commit, with the way forward (ask
  DrBot to restage; no "land anyway": the REST commit has no force); on `overlaps` Apply lands it over what the
  base changed (see each consequence, or ask DrBot to restage first); or it says plainly that drift couldn't be
  checked. `ApplyConfirm`'s `drift` prop: on `blocks` the drift 409 is the expected outcome; on `overlaps` it
  lists every overlap with its consequence (`DriftOverlapList`) before the commit, as the API asks.
  `DriftSection` in the inspector overview lists the overlaps (each with its consequence; `resolve` is for the
  agent and not shown), `notChecked`'s sentence, and base changes per layer (a cut list said as cut, from `page`
  totals when sent), content-free as a quiet line, a record's message as information. With no `drift` the 409
  after confirm is the only signal on an older CLI, as before (the backstop). Not shown yet: `rebaselined`,
  paging past the first page, and the commit result's `drift`.
- **Who decided a change, and Tier 1's spend** — `codebase_extract` records each staged change's `origin`
  (Tier 0 rule / Tier 1 decision model / the agent). The wire types are the generated OpenAPI schemas, aliased
  in `data/tier1.ts` (one place to adjust when the contract moves). Nothing from the wire reaches React
  unchecked: `originOf` keeps only string `by`/`rule`/`provider`/`model`/`upstream`, a known `confirmed` and
  numeric probabilities (a hand-edited `changes.yaml` must not blank the viewer), and `toTier1Status` coerces
  the status to renderable types (strings default to '', bad credential / per-source entries are dropped). A
  review row shows an outlined badge under its op chip (`OriginBadge` in `reviewParts.tsx`: Tier 0 neutral,
  Tier 1 cyan dashed, Agent violet, an unknown decider cut short), with rule / provider / model / upstream /
  probabilities / confirmation in a `RichTooltip` on hover. The card is portaled but React bubbles its events
  into the row `<button>`, so `keepCardEventsOut` stops those. The `ChangeInspector` repeats the details in a
  "Decided by" section (the keyboard path). A "Decided by" `SegmentedControl` (keys `all` / `none` /
  `by:<decider>`, with counts) filters the rows and the since-your-review section (its counts too) — offered
  only when some change carries an origin; "Keep N routine" then keeps only the shown ones. `Tier1Panel` (in
  the inbox, above the history) reads `GET /api/tier1` via `useTier1`: on / capped / no-credentials /
  misconfigured get a card (state, provider + model, spend bar against the cap — `month.percentUsed` when sent,
  else rounded down like the CLI; amber with the server's 80% warning (from `summary`) on `nearCap`, rose at the
  cap — reset date, spend per source, where each credential comes from, cache, warnings, the server's
  `reason`); a $0 cap says Tier 1 asks nothing (no bar, no reset date); off is one folded line. It offers no
  action: the server's `note` names the `dr analyzer tier1` command. A 404 (older dr CLI), 405/501 or a
  non-Tier1Status body hides it; that failure isn't retried within the fetch, but the query is asked again
  when the inbox mounts, on `changesets.updated` and on window focus, which picks up an upgraded server. Other
  errors (retried once) show one muted line. `ui/ErrorBoundary.tsx` wraps the review panel, the change
  inspector and the Tier 1 panel so a bad payload degrades locally.
- **Changeset Impact tab** (heimdall-ui 0.11) — a Review (Changes once applied) / Impact `SegmentedControl` in
  `ChangesetCanvas`'s header swaps the review list for `ChangesetImpactView`: what the changeset reaches
  outside itself, before Apply. `data/changesetImpact.ts` lays the changeset over the model first (a STAGED
  changeset's added elements and `relationship-add`s join the graph; ends of relationship changes are
  marked `relink`), then runs the multi-origin `computeReach` from every marked element at
  `uiStore.inspectorFollow` (shared with the Model inspector's Follow control) and returns the reached
  subgraph. The view renders it as lanes (`skipLayerRouting: 'gutter'`, `intraLinks: 'bundled'`, a
  Reached / All `nodeLabels` toggle) with every origin in a CONTROLLED `selectedIds`; isolation goes
  through `onNodeSelect`, not `onSelectedIdsChange` (the lanes' own click toggles the primary off, which
  never yields a single id). Heimdall's default lane node has no status slot, so ops are a scoped
  `<style>` keyed on `[data-node-id]` (each op a distinct outline style as well as colour) — keeping the
  default node's chips, tags and roving keyboard focus that a `renderNode` would lose. Changes whose
  element isn't in the current model are counted ("n changes not in the model"), not dropped silently.
  `ChangesetInspector`'s `BlastRadius` shows the same reach per layer in the changeset overview. Verify the
  lanes' fit in a visible browser or headless Chrome: a hidden Browser pane throttles animation frames
  and the mount fit never lands. A large changeset is narrowed four ways: **Find** (Heimdall `FilterBar`;
  matches listed beside the lanes, changed first, ↑↓ + Enter), **focus** (`uiStore.impactFocus`, a dotted id
  or UUID: `changesetImpact(…, focus)` reaches from that element only; set by a lane click, a match, or the
  change inspector's Open in Impact, which also sets `uiStore.changesetTab`), **Show** Changes only /
  Changes + reach plus facet filters with counts (`impactFacets` / `filterImpact`: op, layer, type, link
  category — sets of what's HIDDEN, empty = everything), and **Large lanes** (`groupLargeLanes`: a lane over
  `GROUP_THRESHOLD` folds each type with 2+ elements into a `group:` node named "Application Components · 12"
  (full plural, from the spec via `typeName`); clicking one expands it).
  `changesOf` maps an element to the changes touching it (Open its change).
- **DrBot panel** (#597, `ChatDrawer.tsx`) — a floating, non-modal panel (`role="dialog"`, `aria-modal="false"`,
  "DrBot") under the topbar launcher (`data-testid="topbar-drbot-toggle"`), at the top-right of the view's area
  below its page header, so it never reflows the canvas or wraps/covers the header. The view registers that area
  with `useChatAnchor(ref)` (`ui/chatAnchor.ts`: Canvas's graph area, ChangesetCanvas's body); the panel is
  `position: fixed`, placed from the anchor's rect via a ResizeObserver (no polling). `chatPanelLayout.ts` is the
  pure placement rule: left of an open Inspector `DetailDrawer` (Inspector publishes `inspectorWidth` /
  `inspectorHasContent` to `uiStore`); when the area can't fit panel + drawer + 240px of graph, the panel takes the
  drawer's place and sets `chatCoversDrawer` (Inspector's `open` is `hasContent && !chatCoversDrawer`, so the
  drawer returns when DrBot closes); under 720px it fills the area. 440×640 default, resized from the left edge
  (a keyboard separator: ←/→, Shift, Home/End) and the bottom-left corner, 340–820px wide, ≥360px tall. Opening
  focuses the composer; Escape INSIDE the panel (an `onKeyDown` on it, never `window`, so Escape on the canvas
  still clears the selection) closes it and refocuses the launcher. Dock (header button) → an in-flow column
  (`role="complementary"`) at the row's end, 320–760px with a splitter, that collapses to a 32px rail tab; the
  launcher expands a collapsed dock. `chatPanelSize` / `chatDocked` / `chatDockWidth` / `chatDockCollapsed` persist
  (clamped on hydration). Streaming is live WS/JSON-RPC.
  `chat.send` may run for minutes (Claude Code + tools): the client timeout is `CHAT_SEND_TIMEOUT_MS`
  (15 min) — it was 60s, which cut answers off mid-way with a timeout error. The `dr visualize` server's
  `chat.tool.invoke` is snake_case (`tool_name`/`tool_input`) with a `tool_use_id`: once with
  `status: executing`, then again with `completed` or `failed` (a permission denial is `failed`).
  `chatService.handleToolInvoke` matches them by id; a notification without an id or status (an older
  server) gets a local id and is marked completed when the reply moves on (next tool, text) or ends.
  `chat.response.complete` is the end-of-turn result and is ignored. `chat.send` carries the conversation
  id, so the server resumes DrBot's Claude Code session and it remembers the conversation; `reset()` starts
  a new id. The context still goes with each message: `ChatPanel` builds a `<viewer-context>` block (`data/chatContext.ts`: view, layer, selected
  element by name + dotted id + type + uuid, or Schema node type / relationship / changeset) from the live
  store at send time, and `chatService.sendMessage(text, context)` prepends it to the text sent. The thread
  shows only what the user typed.
  `chatAdapter.ts` maps our `parts` union onto Heimdall's message/tool/thinking blocks.
- **Followed across layers** (Model inspector, heimdall-ui 0.10) — below Outgoing/Incoming, a Follow
  control (Direct / +1 layer / +2 layers, `uiStore.inspectorFollow`, persisted, default +1) lists the
  selection's reach past its direct links: `data/reach.ts` builds a whole-model `buildLayeredIndex`
  (`layerBy: 'domainColor'` = layer slug, `LAYER_ORDER` layers) and runs `computeReach`, which continues
  from elements reached over cross-layer links, along cross-layer links, into any layer but the
  selection's own. A reach strip (`.drv-reach-strip`, one segment per layer, width ∝ elements reached,
  domain colours) sits above the rows. A followed row (`FollowedRow`) leads with the target and a `+n` hop
  badge; its arrow + predicate go on the "via X → predicate" line, because they describe the link from the
  via element, not the selection (a leading `→ predicate` read as the selection's own relationship — as in
  Heimdall's `ReachInspector`, not its `GraphInspector`). Its accessible name spells out layer, depth and
  "via X, which <predicate> it" (the visual badge is `aria-hidden`). Direct Outgoing/Incoming rows to
  another layer show that layer's name (`.drv-rel-layer`, `originLayer` prop). `FollowDepth` /
  `FOLLOW_DEPTHS` live in the dependency-free `data/followDepth.ts` so `uiStore` doesn't import
  heimdall-ui. The `.graph-inspector__empty-mini` suppression in `domain-and-nav.css` is scoped to
  `GraphInspector`'s own root so this section's empty state still shows. Not built from the prototype
  (Claude Design canvas, design #6): hop-2 ghost nodes on the graph (would re-run the layout on every
  selection). "Open trace in Lanes" opens the Trace view (below).
- **Trace view** (#648, heimdall-ui 0.19.1) — a fourth option in the Model View control (Graph · Lanes by type · Hive
  by type · Trace) and the Inspector's "Open trace in Lanes" button (`inspector-open-trace`, offered when the element
  reaches anything and isn't the trace already open). Trace is NOT a persisted `modelView` value: it is
  `uiStore.traceId` (not persisted, URL `?trace=`), which replaces the layer graph while set; the View control shows
  Trace then, and is disabled with nothing selected. `data/trace.ts`'s `traceOf(layered, id, follow, { fold,
  expanded })` runs `computeReach` and returns nodes, one edge per predicate (`category` structural / relational),
  per-layer lanes and the fold: Testing (`TRACE_FOLD_LAYERS`) folds into one `fold:testing` node ("N tests") once it
  holds more than `TRACE_FOLD_THRESHOLD` (12). `ui/TraceView.tsx` draws it with `GraphCanvas layout="layer-lanes"`
  and its own bar: "Trace of <name>", "N elements in M layers", per-layer count chips, a Mode control (Lanes · Stack, #716) and the shared Follow control (`inspectorFollow`), and a "Fold testing" toggle. The fold is
  `uiStore.openGroups` membership only (`'testing'` in it = unfolded; the toggle and a click on the fold node call
  `openGroup` / `closeGroup`), so it is a graph move (`expand`), is in `?open=`, and Back replays it. Actions:
  `openTrace(id, layerId)` (a destination: bumps `navSeq`; clears `openGroups` unless it is the same trace),
  `selectTraceNode` (a select move that keeps the trace, selects in the nav tree) and `restoreTrace` (the router's;
  no move). Every other navigation (`setView`, `selectLayer`, `navigateToElement`, `setModelView`, ...) clears
  `traceId`, so choosing another View leaves the trace. The router canonicalises `?trace=` (a dotted id becomes the
  UUID, layer and node filled from the element; one the model lacks is dropped by replace) and `useDefaultSelection`
  leaves a deep link alone. Viewport: `traceCanvasKey` (`trace:<id>:<follow>`) is the `?vp=` scope,
  `traceLanesKey` adds the fold to the canvas's React key.
  **Stack** (#716, a second tier): the Mode control's Stack draws the SAME `useLayeredGraph` (origin, Follow depth,
  fold) as heimdall-ui's `LayerStack`, the 3D layer stack (`data-testid="trace-stack"`), instead of the lanes' `GraphCanvas`.
  `uiStore.traceMode` (`'lanes' | 'stack'`, not persisted) is the URL's `?tab=stack` (absent: Lanes; read and written
  only while a trace is open, `restoreTraceMode` is the router's). `setTraceMode` is a destination (bumps `navSeq`, like
  the Coverage metric), so Back leaves the Stack. A click on a stack node comes through `useLayeredGraph`'s `onSelect`
  (set only in Stack mode, so the lanes' own `onNodeSelect` never double-reports); a click on nothing is the
  background click. The Stack's camera is the scene's own, so it has no `?vp=`: `traceCanvasKey` takes the mode
  (`trace:<id>:<follow>:stack`) and a lanes viewport never applies to it. The scene keeps clear of the Inspector drawer.
- **Annotations** — REST CRUD + replies in the inspector for Model elements. `useLiveAnnotationUpdates`
  (`data/useAnnotations.ts`, mounted in `AppShell`) refetches on the server's `annotation.added` (that
  element's list), `annotation.updated` / `annotation.deleted` (the whole `['annotations']` prefix — they carry
  no `elementId`) and `annotation.reply.added` (that annotation's replies), so comments an agent writes
  through the MCP tools appear without a reload. It only invalidates, so the echo of the viewer's own writes
  never inserts twice. On a delete it drops the replies query only after the lists refetch and only if
  inactive — removing one a still-mounted thread observes refetches it, and that's a 404.
  **Staged annotations** (#649): `useAnnotations(elementId, changeset?)` and every write take the changeset. A
  staged annotation shows a "staged · lands with the plan" chip (`StagedChip`); its edit / resolve / delete /
  replies name `annotation.staged.changeset` so they stay in that changeset's folder whichever is active. A NEW
  comment goes to the `changeset` prop: the change inspector passes the open changeset while it is staged (so an
  Ask DrBot note is staged with the plan), the Model inspector passes none (the server's default, the active
  changeset, applies). Query keys extend `annotationsKey(ref, elementId)` with the changeset, so the live
  handlers' prefix invalidation covers them; `changesetAnnotationsKey` is the changeset-wide list
  (`useChangesetAnnotations`: the list read with the changeset named, cut to what it marks staged — it works for a
  landed changeset too). `ui/ChangesetAnnotations.tsx` lists them in the Changesets inspector (any element, the
  plan's or not; a row opens the change on its element when there is one), and the Apply confirm and the applied
  card say "N annotations land with it". An older CLI ignores `?changeset=`, marks nothing, and shows none.
- **Footer versions** (#573) — the rail's `SPEC` is `/api/spec`'s `schemas['manifest.json'].specVersion`
  (any schema's `specVersion` as fallback; `data/serverVersions.ts` `specVersionOf`, used by `useSpec`); the
  status bar's `cli` is `/health`'s `cliVersion` (`useCliVersion`). The top-level `version` of `/health` and
  `/api/spec` is the API's own hardcoded "0.1.0" — never show it; show "—" when a version is missing.
  The API spec requires `cliVersion` since 2026-11-19; an older dr CLI sends none, so the status bar reads `cli —` there.
- **First load says Loading…** (#636) — a read that hasn't answered yet is never shown as an empty fact.
  `data/loadState.ts`'s `loadStateOf(query)` reads a React Query result as `loading` (no data, no error) /
  `error` (no data, failed) / `ready` (data in hand, even mid-refetch or after a failed refetch, so a
  `model.updated` or focus refetch never flashes back); `combineLoadStates` merges several (error wins, then
  loading). `ui/LoadStatus.tsx` is the one line that replaces an empty hint (NavTree uses a Sidebar status row instead, built from `LOADING_TEXT`) (`role="status"`, text set after
  mount so it's announced; `role="alert"` on error, or plain text with `alertOnError={false}`: one failed read
  raises ONE alert, the canvas's). `busyProps(state)` puts `aria-busy` on a region, only one with no
  `LoadStatus` inside (a busy subtree may hold back its status line until it's gone): the rail footer and the
  status bar. Used by NavTree (no section / layer / Containers counts until their read is ready; Model and
  Schema count the spec's layers; ONE Loading… per open section, never per open layer, in place of "no
  changesets" / "no components"; errors plain text), Canvas (graph: its view's read; page: model + spec;
  header meta `…`), LeftRail (`SPEC …`, `…` for the counts, "—" for a failed read) and StatusBar (`loading
  model…`, `cli …` until `/health` answers: `useCliVersion` returns `{ version, state }`). "—" still means
  "the server sent none". A new region that shows counts or an empty hint should go through these.
- **Nav tree on the Sidebar** (#675) — `ui/NavTree.tsx` builds one `SidebarItem` tree (row ids prefixed `section:` /
  `layer:` / `group:` / `el:` / `type:` / `csgroup:` / `cs:` / `c4row:`) and two maps: `select` (a label click) and
  `expand` (a chevron or whole-row toggle). Open state is controlled (`expandedIds`): `uiStore.expandedSections` +
  `expandedLayers` plus local group / changeset-group / closed-C4 state; `onExpandedChange` diffs the next set and calls
  the one `expand` action. Sections are plain parents (`toggleSection`); layers are `selectable` (label → `toggleLayer`,
  chevron → `toggleLayerExpanded`, which selects nothing). The Sidebar highlights ONE row (`aria-current="page"`,
  `.sidebar__item--active`): `activeItemId` is the first of leaf → layer → section that is currently visible. Tests find
  rows by `data-testid`, role / name and `aria-current`, and a layer's label button only after its read answered (the row
  is rebuilt as a parent when its children arrive). E2E `rowsAfter` / `layerLabel` / `openLayer`: a parent's children are
  its following siblings.
- **Nav tree type groups** (#592) — a Model layer opens onto its node types (`data/navTreeGroups.ts`: the
  type label's short plural, its count in the row's badge like the layer rows, A–Z, a single-element type still grouped; the
  accessible name says "Components, 37 elements"), each holding its elements (A–Z); Schema leaves are the full
  singular ("Application Component"). Groups start collapsed; their open state is LOCAL to `NavTree` (not `uiStore`, not the URL), so
  opening one pushes no history. The selected element's group opens on every selection change (nav, graph,
  deep link, cross-layer), and the reveal effect re-runs when it does. E2E `openLayer` opens the first group.
- **Nav tree changeset groups** (#625) — the Changesets section groups its rows under **Open** (`status` staged,
  expanded by default) and **Closed** (every other status: applied / discarded, as the inbox's History; collapsed by
  default), each in the list's order (newest first) with its count in the badge and an accessible name like "Open, 3
  changesets" (`navTreeGroups.ts`'s `groupChangesetsByState` / `changesetGroupKey`). An empty group is hidden; "no
  changesets" shows only when both are. Open state is LOCAL to `NavTree`, as for type groups; the selected
  changeset's group opens on every selection change (a deep link to an applied changeset shows its row). Each row
  keeps its purpose in its title / accessible name. E2E `openChangesetGroups` opens both before clicking a row.
- **Topbar search** (`ui/TopbarSearch.tsx`, `data/search.ts`) — type-ahead over `/api/model` elements and
  `/api/spec` node types; `/` (outside a field) or ⌘K / Ctrl+K focuses it. Tiers: exact > prefix > word start >
  substring > fuzzy (in order, few fragments, offered only when fewer than 5 names match better); the best 50
  are grouped by layer, the group holding the best match first. An ARIA 1.2 combobox (`aria-activedescendant`,
  listbox of `role=group`s, each option `aria-label`led whole since the highlight splits its text); the popup
  reuses Heimdall's `command-palette__*` classes (CommandPalette itself is a modal with text-only labels).
  An element goes through `navigateToElement`, a node type through `navigateToSpecNode`, as the nav tree does.
- **Light/dark canvas** toggle in the topbar. **Light is the default** (`uiStore`'s `canvasDark: false`, #596),
  and **DrBot starts closed** at any width (`chatOpen: false`, #597) — both apply only on a first-ever visit; a
  persisted choice always wins after that.
- **Preference persistence** (`uiStore.ts`, `zustand/middleware`'s `persist`) — `canvasDark`, `chatOpen`
  (DrBot open/closed) and the DrBot panel's size / dock state, and the graph settings (`graphLayout`/`showClusterBoundaries`/`showAllRelations`/
  `nodeMarginPreset`/`nodeDisplay`/`showInterLayerNodes`), the Model `modelView` and the inspector's `inspectorFollow` survive a
  reload via localStorage (key `PERSIST_KEY` = `dr-viewer-ui-preferences`,
  see its `partialize`). Navigation state (view/layerId/selectedId/changesetId/mode/focus/expanded*) is
  deliberately EXCLUDED from persistence — that's the URL router's job instead (below), so the two
  mechanisms never fight over which one is authoritative for "where you are."
- **URL routing for left-panel selections** (`router.tsx`'s `AppShellRoute`) — `?layer=`/`?node=`/
  `?changeset=` search params two-way sync with `uiStore.layerId`/`selectedId`/`changesetId`, on top of
  the existing `:section`/`:view` path sync. Covers selections from ANYWHERE (nav tree clicks, graph node
  clicks, cross-layer navigation), not just the nav tree, since they all drive the same store fields.
  `:view` carries the graph/page mode for Model + Schema (`#/model/page?...`). The effect skips navigating
  when the store already matches the URL, so back/forward never push duplicates. An entry with `?layer=` but
  no `?node=`/`?edge=` means nothing is selected: back/forward onto one clears the selection being left
  (otherwise the store → URL effect writes that node back onto the older entry).
  **History policy (#619): Back and Forward replay graph moves.** `routes/historyPolicy.ts`'s pure
  `decideHistoryStep` picks PUSH / REPLACE / COALESCE (a replace that keeps the entry the step it was) for each
  URL write. Destination changes PUSH: view, mode, layer, the Changesets tab, opening or closing a changeset,
  a deliberate navigation (`uiStore.navSeq`, bumped by `navigateToElement`/`navigateToElementWithEdge`/
  `navigateToSpecNode`/`showC4`/`showC4Overlay`), any selection in page mode. So do GRAPH MOVES,
  `uiStore.graphMove` (`{ seq, kind, target, at }`, written in the same store write as the state it changes):
  `select` (an on-canvas node or edge, `selectGraphNode`/`selectGraphEdge`, a background click
  `clearGraphSelection`, a C4 box `selectC4`, a reviewed change `selectChange`), `focus` (`focusImpact`) and
  `expand` (`openGroup`). `dwell` and `fit` (from `setGraphViewport(vp, cause)`) REPLACE; `recentre`
  (centerOnSelect) COALESCES when it centres on what the entry selects, else pushes; a repeat of the last push
  on the same target within `COALESCE_MS` (500ms, a double-click) coalesces. A clear (deselect, unfocus,
  closing a change) is a move with `target: null` and never coalesces, so a toggle's double-click is two
  steps, never an entry Back can't leave. `graphMove.seq` only rises (a checkout switch keeps it). A store change with no new move
  and no destination (a restore, a stale selection dropped) replaces. Restores never write a move: the router
  uses `selectNode`/`selectEdge`/`restoreC4`/`restoreChangeset`/`restoreOpenGroups`, and the code that drops
  a selection the data no longer holds uses `clearC4Selection`/`clearEdgeSelection` (a new UI path that
  clears a selection on its own must not record a move either, or it pushes). `C4Diagram` ignores a
  double-click's second click (`e.detail > 1`), so select + open is one step plus the drill. The state each
  move changes is in the URL, each param read only in its own view (`routes/shellParams.ts`): `?tab=impact`,
  `?seq=` (a number), `?focus=` (Impact focus) and `?open=` (the opened lanes / groups, `uiStore.openGroups`,
  sorted, comma-separated: the Model by-type lanes' folded types, the Impact tab's `layer|type` groups, a Trace's unfolded `testing` lane;
  cleared with the layer, changeset, view or Model view, and by a navigation into another view).
  `?focus=` / `?open=` stay in the URL on the Review tab while the changeset is open, so returning to Impact
  finds them. The router restores the Changesets view in one
  write (`restoreChangeset`). **Back / Forward in flight (#749):** the browser moves its hash first; the router
  (on `popstate`, a task later) and React follow, and a diagram being left can report its mount fit or a dwell in
  between. The store → URL effect would then REPLACE the entry Back reached with the one being left, and Back is
  undone (the comparison's `?built=` lost). So a viewport-only write (`dwell` / `fit`, nothing else new) is dropped
  while the browser's params differ from the `search` the render holds (`isBrowserAheadOfRender`) or the store moved
  under the render (`isStaleViewportWrite`, both pure, in `routes/historyPolicy.ts`). Compare the browser against
  `search` (the matched route), never `useLocation`: the router's location leads its matches by a render.
  Not built: a cap or grouping of long explorations (the issue's optional item;
  a browser history entry can't be merged after the fact, so it would have to coalesce while exploring).
- **Viewport history** (`?vp=centerX,centerY,zoom,tag`, heimdall-ui 0.9.4; #619) — `ui/useViewportHistory.ts`
  spreads onto the Model/Schema `GraphCanvas`, the Impact lanes' `GraphCanvas` and `C4Diagram`: it records
  `uiStore.graphViewport` on `onViewportDwell` (pan/zoom settled) and on every `onViewportNavigate` (the mount
  fit too, so every entry carries a viewport Back can restore; centerOnSelect; toolbar/fullscreen fit), with
  the cause as a graph move, and restores via `initialViewport` (reload/deep link/a remount on back/forward)
  or a silent `viewportRef.setViewport` (back/forward; the silent call also cancels a pending centerOnSelect
  report). The router writes it into `?vp=` and never pushes for it (a dwell or fit replaces, a recentre
  coalesces), so each history entry holds the last view seen there. A viewport is tagged with the key of the
  canvas it belongs to, `liveCanvasKey` (`ui/graphViewport.ts`): `graphCanvasKey` (Model/Schema, also the
  GraphCanvas React key), `impactCanvasKey` (changeset, focus, follow depth; not the Labels control, which isn't in the URL: the
  lanes' React key adds it, `impactLanesKey`) `traceCanvasKey` (trace element, follow depth; the fold is `traceLanesKey`) or
  `c4CanvasKey` (level, scope, overlay, as-built; also `C4Diagram`'s React key); none on the inbox or the
  Review tab. A layer, view, layout, focus or diagram change drops it rather than applying world coordinates
  to a different layout. The URL's `tag` is `scopeTag(key)`: layout/display settings live in each viewer's
  preferences, not the URL, so a `?vp=` from an older history entry or someone else's link only applies when
  its tag matches the live canvas (a tagless three-number link always applies); otherwise the router drops
  it, replacing the entry in place rather than pushing. Kept on page-mode URLs so toggling back to graph
  returns to the same view. `C4Diagram` is a `GraphCanvas`, so it reports the same events: a dwell `C4_DWELL_MS` (1500) after `onUserGesture`'s `end` or a zoom button, `fit` (`mount` /
  `toolbar`) and `imperative` navigates, world coordinates, and its `viewportRef` / `initialViewport`. After
  a drag-pan flick the dwell lands ~4–5s later (heimdall's inertia tail + 1.5s `dwellMs`); in a hidden Browser
  pane rAF is throttled and it lands later still, so check dwell timing in a visible or headless browser.

## Local Development & Verification

```bash
# Backend (API + WS): the dr CLI's central process for the farm (this repo's own model can be one of its projects)
dr visualize --no-browser   # starts `dr serve` if none runs and prints this checkout's link; --no-auth is refused (see Auth above)

# Frontend (Vite :3001, proxies /api,/health,/ws → :8080)
npm run dev

# Production build → dist/embedded/dr-viewer-bundle (served by: dr visualize --viewer-path <bundle>)
npm run build

# Tests
npm test            # Vitest: unit + integration + component (~1380 tests)
npm run test:watch  # Vitest watch
npm run test:cov    # Vitest with coverage
npm run test:types  # type-check the tests (tsconfig.test.json)
npm run test:e2e    # Playwright E2E (builds, serves the bundle via scripts/e2e-server.sh = dr serve, drives it)

# Type check (must be clean)
npx tsc --noEmit

# Regenerate the API client from docs/api-spec.yaml
npm run client:generate
```

**Verify UI changes live** as well as in the tests: open the app with the chrome-devtools MCP (or a headless Chrome
over CDP) and check rendering, console, and network. Machine note: this Vite setup's watcher can serve stale
transforms after edits — if a change doesn't appear, restart the dev server and `rm -rf node_modules/.vite`.

## Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Node swatch is gray | `domainColor` is a hex, or domain CSS missing | Pass the layer **slug**; ensure `domain-and-nav.css` has `.graph-node[data-domain="<slug>"]` |
| Graph stays panned after switching layer | `GraphCanvas` auto-centers once | Key it by `view:layerId` |
| Edges/relationships empty | Link endpoint id not resolved | Use `modelGraph` dual-index (UUID + dotted id) |
| Annotation POST 400 | Wrong `elementId` | Use `dottedId(node)` (`layer.type.slug`), not the UUID |
| Color doesn't flip in dark mode | Hardcoded hex | Use `rgb(var(--canvas-*))` |
| `DetailDrawer` overlays the wrong region (e.g. whole app row, not just the graph) | Rendered outside the intended `position: relative` ancestor | Render it as a sibling *inside* that ancestor — `Inspector` lives in `Canvas.tsx`'s graph wrapper, not `AppShell.tsx` |
| Floating overlay's buttons are unclickable / read behind another panel | Two absolutely-positioned overlays anchor to the same edge with no explicit stacking order | Prefer moving one to a non-colliding corner if there's a free one (see `GraphToolbar`'s `toolbarPosition="bottom-left"`, moved off `"bottom-right"` specifically to stop colliding with the Inspector `DetailDrawer`); if both must share an edge, give the one that should win an explicit higher `z-index` instead |
| GraphCanvas overflows its box onto content below | Heimdall's `.graph-canvas` has `min-height: 360px`; a smaller fixed-height box with an absolutely positioned canvas can't contain it | Keep the canvas in normal flow (`flex: 1`) inside a box whose min-height is ≥ 360px (see `NeighborhoodGraphView`) |
| A RichTooltip swallows the click on its own trigger | No side had room, so clamping put the card over the trigger and the mouseup landed on it | `computeTooltipPosition` tries all four sides, then sets `overlapsAnchor` → the card gets `pointer-events: none` |
| `?vp=` stripped on load in dev only | StrictMode re-runs the router's store → URL effect with a stale closure where `graphViewport` isn't seeded yet | Read `useUiStore.getState()` inside that effect for the viewport (router.tsx does) |
| A component test's seeded store state is gone after render | `renderWithProviders` resets `uiStore` first | Render, then drive the store inside `act()` (see `ArchitectureCanvas.spec.tsx`'s `renderAt`) |
| Fonts fall back to system | woff2 404 (served as HTML) | Since heimdall-ui 0.11 `@tinkermonkey/heimdall-ui/fonts` uses relative URLs, so Vite emits the woff2 files into `assets/` — keep that import in `main.tsx`; there is no `public/fonts` copy any more. `scripts/package-embedded.cjs` copies the fonts' OFL licence texts into the bundle's `licenses/fonts/` (required when redistributing them) and fails if heimdall-ui stops shipping them |
| Stale UI after an edit | Vite transform cache | Restart dev server + `rm -rf node_modules/.vite`. Before debugging a code change that "isn't taking effect," `fetch()` the source path from the live page and grep the response for a string unique to your edit — cheaper than assuming the logic is wrong |
| `userEvent.click()` on a 2nd element inside a hover-tracked overlay doesn't fire its handler | happy-dom/user-event doesn't reliably exclude a shared ancestor when synthesizing the pointer path between two different click targets, so a spurious `mouseleave` collapses (unmounts) the panel mid-click | Use `fireEvent.click()` for that specific multi-step interaction instead of `userEvent.click()` — confirms it's a test-environment artifact, not a product bug (verify live too) |

## Testing

The Heimdall-era suite (Vitest + Playwright) — see [documentation/TESTING_STRATEGY.md](documentation/TESTING_STRATEGY.md):

- **Vitest** (`npm test`, **~1200 tests**): `tests/unit/` pure-function transforms (`modelGraph` dotted-id /
  445-link resolution, `chatAdapter`, `changesets` op-folding, `specGraph`, `relationships`, `reach`, `changesetImpact`, `uiStore`,
  `predicates`, and `c4/`: the C4 rules, model, views and layout over a hand-built model in `tests/unit/c4/fixture.ts`), `tests/integration/` infra over a mock WebSocket + MSW (the **WS double-emit** regression,
  `jsonRpcHandler`, `chatService` streaming, data hooks), `tests/components/` Testing Library renders of the
  `ui/` layer. Helpers + real API fixtures live in `tests/helpers/` + `tests/fixtures/`.
- **Playwright** (`npm run test:e2e`, **94+ tests** in `tests/e2e/`, 20 of them (Architecture, `c4MappingAvailable`) skipped only against a CLI older than 0.12.0; CI installs the latest CLI, so they run there): drives the **production bundle** served
  by `dr serve` on a dedicated port (`scripts/e2e-server.sh`: a scratch farm whose one project, `viewer`, is a
  clone of the repo's committed model, checkout `main`, in `dr serve`'s test mode; `DR_CLI` overrides the command,
  e.g. a CLI built from source). The script chooses the token and writes it to `tests/e2e/.server.json`,
  `tests/e2e/fixtures.ts` puts it in every page's localStorage and request header, so specs import `test` /
  `expect` from `./fixtures`, routes from `helpers.ts`'s `ROUTES` (`#/p/viewer/c/main/...`) and scoped API
  URLs from its `api()`. Shell, model/schema/changesets/architecture views, URL routing + localStorage
  persistence, live chat single-render (double-emit), annotations CRUD (self-cleaning), and **axe** WCAG
  2.1 AA on every view in light + dark.
- **CI**: `.github/workflows/test.yml` — Vitest + `test:types` + build are the required gate; the E2E job is
  separate and skips (with a warning) while the installed dr CLI has no `dr serve`. `failOnFlakyTests` is on in
  CI (`playwright.config.ts`): a test that passes only on its retry fails the job, so a flake is fixed at its cause
  (#749). E2E needs **dr CLI 0.18.0 or later** (`scripts/e2e-server.sh` checks): an older `dr serve` blocks its whole
  event loop for ~90 s on `GET .../layers/<layer>/report`, so the first node page stalls and every later test times
  out on `page.goto` (#738). A Back/Forward race shows with `--repeat-each=20` on the one test. The script stops only the `dr serve` it started (the launcher and its child by pid, never by name, process group or `dr serve --stop`), on SIGTERM and, through a watcher in its own process group, after a SIGKILL of the script too (`tests/unit/e2eServerScript.spec.ts`).

Tests assert **our** code (transforms, adapter, store, composition, flows) — not Heimdall or the CLI. Add tests
alongside changes; for UI behavior also verify live with chrome-devtools / CDP.

## Accessibility Standards (WCAG 2.1 AA)

All components must meet **WCAG 2.1 Level AA**:
- All interactive elements keyboard accessible; logical tab order; Escape closes overlays; visible focus.
- Heimdall components ship accessible roles/labels — preserve them and pass meaningful `aria-*`/labels.
- Maintain sufficient contrast in both light and dark canvas.

## DR Slash Commands

- `/dr-model <request>` - Add/update/query architecture model elements
- `/dr-validate` - Validate DR model schema and references
- `/dr-changeset <request>` - Manage isolated architecture changes
- `/dr-init [name]` - Initialize new DR architecture model
- `/dr-map <path>` - Generate a DR model from an existing codebase
- `/dr-relate`, `/dr-design`, `/dr-sync`, `/dr-verify`, `/dr-info` - relationship wiring, design, sync, verify, overview

## Notes for Agents

- Project skills: `documentation_robotics_viewer-build` (build and check the bundle) and
  `documentation_robotics_viewer-api-sync` (sync the API spec, regenerate the client). The stale agents and
  skills for the removed stack were deleted (#616).
- When touching the data layer, mind the dotted-id resolution and the `/api/spec` shape above.
