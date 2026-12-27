# CLAUDE.md

What to know before any change. **`docs/CODEBASE.md` is the detailed reference** (each view, the code behind it, the API,
URL and history rules, tests): read its section for the area you're changing first, and only that section
(`grep -n '^##' docs/CODEBASE.md` lists them). When a change makes a section wrong, fix it in the same PR. Detail about one
view goes there, not here.

## What this is

A React viewer for Documentation Robotics (DR) architecture models. The `dr` CLI both **serves** the built app and **feeds**
it: the viewer is a thin front end over the CLI's REST + WebSocket API, built on the **Heimdall** design system.

**Stack:** React 19 + TypeScript, `@tinkermonkey/heimdall-ui` (exact npm version), Vite 6, TanStack Router + Query,
Zustand 5. Vitest and Playwright for tests. There is no React Flow, Flowbite, Storybook or Tailwind: don't add them.

**The 13 DR layers:** Motivation, Business, Product, Security, Application, Technology, API, Data Model, Data Store, UX,
Navigation, APM, Testing.

## Development principles

1. **Read first, always.** Never modify code you haven't read.
2. **Edit, don't create.** Prefer existing files; follow the patterns already in `ui/` and `data/`.
3. **Compose Heimdall.** Build screens from its components and tokens, not from scratch.
4. **Use TypeScript strictly.** `npx tsc --noEmit` stays clean.
5. **Test thoroughly.** Run `npm test` before finishing, and check UI changes live.
6. **Avoid over-engineering.** Only make the requested changes.

## Commands

```bash
npm run dev               # Vite on :3001, proxies /api, /health, /ws to :8080
dr visualize --no-browser # the backend: starts `dr serve` if none runs, prints this checkout's link (with its token; --no-auth is refused)
npm run build             # regenerates the client, then dist/embedded/dr-viewer-bundle
npx tsc --noEmit          # type check (must be clean)
npm test                  # Vitest: unit, integration, components (also test:watch, test:cov)
npm run test:types        # type-check the tests
npm run test:e2e          # Playwright against the built bundle, served by the dr CLI (0.18.0 or later)
npm run client:generate   # regenerate the API client from docs/api-spec.yaml
```

`dr visualize --viewer-path <bundle>` serves a build of yours. For a live check that leaves your own farm alone, use a
scratch farm and `dr serve`'s test mode (`docs/CODEBASE.md`, "Auth").

**Check UI changes live** too: chrome-devtools MCP or headless Chrome over CDP, looking at rendering, console and network.
Vite's watcher can serve stale transforms: if an edit doesn't appear, restart the dev server and
`rm -rf node_modules/.vite` before debugging the code.

## Architecture rules

Everything below is under `src/apps/embedded/` except `src/core/`.

- **`ui/`**: presentation only. Composes Heimdall; reads and writes `uiStore`. Fetches only by calling `data/` hooks.
- **`data/`**: stateless hooks and pure transforms over the REST API (TanStack Query). No JSX.
- **`stores/`**, `ui/uiStore.ts`: Zustand only, no React context for state. Data stores in `stores/`, UI state in `uiStore`.
- **`services/`**: websocket client, JSON-RPC handler, chat service. **`routes/`**: pure URL and history rules used by
  `router.tsx`.
- **`src/core/`**: framework-agnostic; never depends on routes or app stores.
- **Generated, never hand-edited:** `src/core/types/api-client.ts` and `src/core/services/generatedApiClient.ts`.
- **The CLI owns the readings.** C4, Deployment and Dynamic diagrams come from the CLI's spec mappings, plan verdicts from
  its verification report: the viewer draws them and holds no rule of its own.
- **Older CLIs keep working.** A missing route or field degrades to a message or a hidden feature, never an error. Validate
  what comes off the wire before React sees it.

## Styling rules

- **Always consume tokens, never raw hex**, as `rgb(var(--canvas-bg))`, so dark canvas (`body.dark-canvas`) flips them:
  - Shell (always dark): `--shell-bg`, `--shell-surface`, `--shell-border`, `--shell-fg-1..4`
  - Canvas (light by default): `--canvas-bg`, `--canvas-surface`, `--canvas-card`, `--canvas-border`, `--canvas-fg-1..4`
  - Accent `--accent-primary` (amber); status `--status-ok/-warn/-error/-emerald/-cyan/-amber/-rose/-violet`
- Custom layout goes in the `ui/*.css` files or inline styles; there is no utility-class framework.
- **Layer colors are ours, not Heimdall's:** `ui/domain.ts` and `ui/domain-and-nav.css`. Pass `domainColor` the **layer slug**
  (`data-model`), never a hex.
- Use flat component names (`ListItem`), never dot notation (`List.Item`).
- Put a `data-testid` on interactive elements; the E2E suite finds them by it.

## Accessibility Standards (WCAG 2.1 AA)

All components meet **WCAG 2.1 Level AA**; axe checks every view in light and dark.

- Every interactive element works from the keyboard, in a logical tab order, with visible focus; Escape closes overlays.
- Keep the roles and labels Heimdall components ship, and pass meaningful `aria-*`.
- Keep contrast sufficient on both the light and the dark canvas.

## Gotchas that cross areas

- **Everything is scoped to a checkout.** Project data lives under `/api/projects/{project}/checkouts/{checkout}/...`; query
  keys and websocket events carry both. Use `data/checkoutScope.ts` (`useCheckoutRef`, `scopedKey`).
- **Two ids per element.** Links name nodes by UUID **or** dotted id (`{layer}.{type}.{slug}`): resolve through
  `data/modelGraph.ts`'s index. Annotations take the dotted id (`dottedId(node)`), not the UUID.
- **`/api/spec` node types** come from `Object.keys(nodeSchemas)`; `layer.node_types` can be empty.
- **Loading is not empty.** A region that shows counts or an empty hint goes through `data/loadState.ts` and
  `ui/LoadStatus.tsx`; what can't be shown uses `ui/ErrorState.tsx`.
- **History:** a person's move on a graph pushes a history entry (`uiStore.graphMove`); a restore, or code dropping a stale
  selection, must not record a move. Read "URL, history and viewport" before touching selection, the router or `?vp=`.
- **Never re-run a layout on hover or selection:** keep that state out of the `nodes` / `edges` memos.
- **One name per node type:** `data/typeLabel.ts`. Model prose (markdown) renders through `ui/MarkdownText.tsx`.
- **`GraphCanvas`** centers once, so key it by view and layer; its `min-height` is 360px.

## Where to read in `docs/CODEBASE.md`

| Changing | Section |
|---|---|
| Which file does what | Source tree |
| Heimdall version bump, components in use, layer colors | Heimdall in this app |
| API client, checkout scope, REST, websocket, auth, CLI versions | Data and API (the dr CLI) |
| `Canvas`, `Inspector`, `TypeLanesView`, `TypeHiveView`, `TraceView`, type labels, graph controls | Model and Schema views |
| `C4*`, `Deployment*`, `Dynamic*`, `Coverage*`, `NavMap*`, `data/c4/`, `data/mapping/`, `data/navMap/` | Architecture view |
| `Changeset*`, `ApplyReview`, drift, commit progress, Tier 1, Impact tab | Changesets view |
| Comments on elements, staged annotations | Annotations |
| `Chat*`, `chatService`, `chatAdapter` | DrBot panel |
| `NavTree`, `TopbarSearch`, `StatusBar`, preferences, loading states | Shell |
| `router.tsx`, `routes/`, `useViewportHistory`, any new URL parameter | URL, history and viewport |
| Test suites, fixtures, CI, the E2E server | Testing |
| Something renders wrong or a test misbehaves | Common issues |

## Testing

Tests assert **our** code (transforms, adapter, store, composition, flows), not Heimdall or the CLI. Add them alongside the
change: `tests/unit/`, `tests/integration/` (mock WebSocket + MSW), `tests/components/` (Testing Library), `tests/e2e/`
(import `test` / `expect` from `./fixtures`, routes from `helpers.ts`'s `ROUTES`). In CI a test that passes only on its retry
fails the job: fix a flake at its cause.

## DR model and project skills

This repo keeps its own DR model in `documentation-robotics/`. Plan a change as a changeset (`/dr-plan`) and land it with the
PR; `/dr-verify` checks the model against the code.

Project skills: `documentation_robotics_viewer-build` (build and check the bundle) and
`documentation_robotics_viewer-api-sync` (sync the API spec, regenerate the client).
