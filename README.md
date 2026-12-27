# Documentation Robotics Viewer

The browser front end of [Documentation Robotics](https://github.com/tinkermonkey/documentation_robotics) (DR):
it shows a project's multi-layer architecture model, its changesets and C4 diagrams, and hosts DrBot, the
model's chat agent. The `dr` CLI both **serves** the viewer and **feeds it data** over REST + WebSocket; this
repository builds the bundle it serves, and is the place to work on the viewer itself.

Built on the [Heimdall design system](https://github.com/tinkermonkey/heimdall) (`@tinkermonkey/heimdall-ui`): React 19 + TypeScript, Vite 6,
TanStack Router + TanStack Query, and Zustand 5.

## Features

- **Model view**: each of the 13 layers (Motivation, Business, Product, Security, Application, Technology, API,
  Data Model, Data Store, UX, Navigation, APM, Testing) as a graph, as lanes or a hive plot by node type, or as a
  page; an inspector with relationships, reach across layers and annotations; a trace of one element's reach
  across layers, as lanes or a 3D layer stack.
- **Schema view**: the spec's node types and relationship types per layer.
- **Changesets**: an inbox, a change-by-change review (keep / drop / ask DrBot), an Impact tab showing what a
  changeset reaches, drift before Apply, and Apply / Discard.
- **Architecture**: the model drawn as C4 System Context, Container and Component diagrams (with a changeset
  overlay and plan-vs-as-built verdicts), Deployment (one per environment) and Dynamic (one per navigation flow)
  diagrams, with export to SVG, PNG, Structurizr DSL and C4-PlantUML. Two more levels: Coverage (which link types
  the spec allows between layers and how many the model uses) and Navigation (the app's pages, their views and
  the routes between them). The diagrams follow Simon Brown's [C4 model](https://c4model.com/); the readings come
  from the dr CLI's spec mappings, and the viewer draws them.
- **DrBot**: live chat with the model's agent, in a floating or docked panel.
- Search across elements and node types, light and dark canvas, deep links for every selection.

[docs/CODEBASE.md](docs/CODEBASE.md) describes each feature and the code behind it in detail.

## Project structure

```
src/
├── apps/embedded/        # the application
│   ├── main.tsx          # boot: magic-link token, fetch interceptor, CSS and fonts, router
│   ├── router.tsx        # TanStack hash router: checkout picker, /p/:project/c/:checkout/... shell
│   ├── ui/               # presentation: Heimdall components + the viewer's own CSS files
│   ├── data/             # stateless React Query hooks and pure transforms over the API (no JSX)
│   ├── services/         # WebSocket / JSON-RPC client, chat service, error tracking
│   ├── stores/           # Zustand data stores (auth, chat, connection, checkout, local review)
│   └── types/ utils/ routes/
├── core/                 # framework-agnostic: the generated API client and types
├── constants/            # shared error ids
└── index.css             # base reset and font variable, loaded before Heimdall's CSS
tests/
├── unit/ integration/ components/   # Vitest
├── e2e/                             # Playwright + axe, against the built bundle
└── fixtures/ helpers/
docs/api-spec.yaml        # the dr CLI's OpenAPI spec (synced from upstream)
documentation-robotics/   # this project's own DR model and changesets
scripts/                  # build, packaging and API-spec helpers
```

## Using the viewer

The `dr` CLI ships with a release of this viewer, so using it needs no checkout of this repository:

```bash
npm install -g @documentation-robotics/cli
cd <a project with a documentation-robotics/ model>
dr visualize                          # starts the CLI's central process if none runs and opens this checkout
```

## Working on the viewer

### Prerequisites

- Node.js 20 or later (CI runs 20)
- The `dr` CLI with `dr serve` (0.8.0 or later; the latest is best): the viewer reads project data through the
  CLI's per-checkout routes. Some views need newer releases: the C4 diagrams 0.12.0, the Dynamic diagram 0.17.0,
  the flagged gaps in the Model inspector 0.19.0.

### Install

```bash
npm install
npx playwright install chromium   # only for the E2E suite
```

### Run against a model

The viewer needs the CLI's central process for its data. From a project with a model (this repository has one):

```bash
dr visualize --no-browser             # starts `dr serve` if none runs, and prints this checkout's link
```

The process listens on port 8080, or the next free one (`dr serve --status` shows it). To work on the viewer with
hot reload, run the Vite dev server, which proxies `/api`, `/health` and `/ws` to `:8080` (`DR_API_URL` /
`DR_WS_URL` point it elsewhere):

```bash
npm run dev                           # http://localhost:3001
```

Then open `http://localhost:3001/#/p/<project>/c/<checkout>/?token=<token>`, with the token from the link the CLI
printed.

### Build

```bash
npm run build                         # → dist/embedded/dr-viewer-bundle
dr serve --stop                       # --viewer-path applies only when the process starts
dr serve --foreground --viewer-path dist/embedded/dr-viewer-bundle
```

The build regenerates the API client from `docs/api-spec.yaml`, builds with `vite.config.embedded.ts` and packages
the bundle (with the licences of the fonts it redistributes).

## Tests

```bash
npm test               # Vitest: unit, integration and component tests
npm run test:types     # type-check the tests
npx tsc --noEmit       # type-check the app
npm run test:cov       # Vitest with coverage
npm run test:e2e       # Playwright E2E + axe WCAG 2.1 AA, light and dark
```

`npm run test:e2e` builds the bundle, and Playwright runs `scripts/e2e-server.sh`: `dr serve` on port 8099 in a
scratch farm whose one project is a clone of the repository's committed model, in `dr serve`'s test mode
(`--state-dir`). The script needs dr CLI 0.18.0 or later and says so with an older one. It then drives every view;
specs that need a mapping the CLI lacks (the C4 diagrams, Deployment, Dynamic) skip with a reason. To use a CLI
built from source:

```bash
DR_CLI="node <documentation_robotics>/cli/dist/cli.js" npm run test:e2e
```

[documentation/TESTING_STRATEGY.md](documentation/TESTING_STRATEGY.md) explains what the suite tests and why.

## API spec

`docs/api-spec.yaml` is the dr CLI's OpenAPI spec. `npm run sync:api-spec` fetches it from upstream and
`npm run client:generate` regenerates `src/core/types/api-client.ts` and `src/core/services/generatedApiClient.ts`
(never edit those by hand). The pre-commit hook syncs it on each commit (`HUSKY_OFFLINE=1` skips the fetch).

## CI

GitHub Actions, in [.github/workflows](.github/workflows):

- `test.yml`: the required gate (type checks, Vitest, build), plus a non-blocking Playwright E2E + axe job that
  installs the dr CLI and runs `npm run test:e2e`; it skips, with a warning in the job summary, while the installed
  CLI has no `dr serve`.
- `ci.yml`: checks the API spec is in sync, runs the tests and builds; on a `v*` tag it publishes a GitHub Release
  with the bundle as a zip, which the dr CLI's build downloads.

## Documentation

- [CHANGELOG.md](CHANGELOG.md): what changed in each release.
- [docs/CODEBASE.md](docs/CODEBASE.md): each feature and the code behind it, in detail (written for coding agents,
  readable by anyone). [CLAUDE.md](CLAUDE.md) holds the rules agents read before any change.
- [docs/api-spec.yaml](docs/api-spec.yaml): the dr CLI's REST API the viewer reads.
- [documentation-robotics/](documentation-robotics/): the viewer's own DR model; the viewer can show it.
- [design/](design/): design references (HTML prototypes) for some of the views.

## Contributing

Report a bug or ask for a change in [GitHub issues](https://github.com/tinkermonkey/documentation_robotics_viewer/issues).
To send a change, open a pull request against `main`; CI's required job runs `npx tsc --noEmit`, `npm run test:types`,
`npm test` and `npm run build`. A change to what the viewer does usually comes with a change to its DR model in
`documentation-robotics/`.

## License

MIT: see [LICENSE](LICENSE).
