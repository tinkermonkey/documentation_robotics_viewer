# Technology

[← Back to README](../README.md)

Infrastructure, platforms, systems, and technology components.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 34    |
| Intra-Layer Relationships | 35    |
| Inter-Layer Relationships | 9     |
| Inbound Relationships     | 3     |
| Outbound Relationships    | 6     |

**Cross-Layer References**:

- **Upstream layers**: [Application](./05-application-layer-report.md), [UX](./10-ux-layer-report.md)
- **Downstream layers**: [API](./07-api-layer-report.md), [Application](./05-application-layer-report.md)

## Intra-Layer Relationships

*This layer has >30 elements. Summary table shown instead of diagram.*

| Element                                                  | Type                  | Relationships |
| -------------------------------------------------------- | --------------------- | ------------- |
| `technology.artifact.embedded-app-bundle`                | `artifact`            | 5             |
| `technology.artifact.open-api-specification`             | `artifact`            | 1             |
| `technology.node.developer-workstation`                  | `node`                | 2             |
| `technology.node.dr-serve-development`                   | `node`                | 4             |
| `technology.node.dr-serve-e2e`                           | `node`                | 4             |
| `technology.node.dr-serve-installed-cli`                 | `node`                | 4             |
| `technology.node.git-hub-actions-runner`                 | `node`                | 2             |
| `technology.node.git-hub-releases`                       | `node`                | 2             |
| `technology.node.user-workstation`                       | `node`                | 1             |
| `technology.node.vite-dev-server`                        | `node`                | 2             |
| `technology.path.app-to-dr-cli-https-path`               | `path`                | 0             |
| `technology.path.app-to-dr-cli-web-socket-path`          | `path`                | 0             |
| `technology.path.release-publish-path`                   | `path`                | 2             |
| `technology.path.vite-proxy-path`                        | `path`                | 2             |
| `technology.systemsoftware.axe-core-playwright`          | `systemsoftware`      | 1             |
| `technology.systemsoftware.happy-dom`                    | `systemsoftware`      | 1             |
| `technology.systemsoftware.heimdall-ui`                  | `systemsoftware`      | 0             |
| `technology.systemsoftware.msw`                          | `systemsoftware`      | 1             |
| `technology.systemsoftware.nodejs`                       | `systemsoftware`      | 4             |
| `technology.systemsoftware.playwright`                   | `systemsoftware`      | 2             |
| `technology.systemsoftware.react-19`                     | `systemsoftware`      | 3             |
| `technology.systemsoftware.tan-stack-react-query`        | `systemsoftware`      | 0             |
| `technology.systemsoftware.tan-stack-router`             | `systemsoftware`      | 1             |
| `technology.systemsoftware.type-script-59`               | `systemsoftware`      | 1             |
| `technology.systemsoftware.vite-6`                       | `systemsoftware`      | 2             |
| `technology.systemsoftware.vitest`                       | `systemsoftware`      | 2             |
| `technology.systemsoftware.zustand-5`                    | `systemsoftware`      | 1             |
| `technology.technologyinterface.rest-https-interface`    | `technologyinterface` | 3             |
| `technology.technologyinterface.web-socket-interface`    | `technologyinterface` | 2             |
| `technology.technologyprocess.open-api-type-generation`  | `technologyprocess`   | 2             |
| `technology.technologyprocess.playwright-test-execution` | `technologyprocess`   | 1             |
| `technology.technologyprocess.vite-build-pipeline`       | `technologyprocess`   | 3             |
| `technology.technologyservice.dr-cli-rest-server`        | `technologyservice`   | 5             |
| `technology.technologyservice.web-socket-model-service`  | `technologyservice`   | 4             |

## Inter-Layer Dependencies

```mermaid
flowchart TB
  classDef current fill:#f9f,stroke:#333,stroke-width:2px
  motivation["Motivation"]
  business["Business"]
  product["Product"]
  security["Security"]
  application["Application"]
  technology["Technology"]
  api["API"]
  data_model["Data Model"]
  data_store["Data Store"]
  ux["UX"]
  navigation["Navigation"]
  apm["APM"]
  testing["Testing"]
  application --> technology
  technology --> api
  technology --> application
  ux --> technology
  class technology current
```

## Inter-Layer Relationships Table

| Relationship ID                                                      | Source Node                                             | Dest Node                                                           | Dest Layer    | Predicate    | Cardinality  | Strength |
| -------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------- | ------------- | ------------ | ------------ | -------- |
| `application.applicationcomponent.depends-on.technology.artifact`    | `application.applicationcomponent.embedded-viewer-spa`  | `technology.artifact.embedded-app-bundle`                           | `technology`  | `depends-on` | many-to-many | medium   |
| `technology.node.serves.application.applicationcomponent`            | `technology.node.dr-serve-e2e`                          | `application.applicationcomponent.embedded-viewer-spa`              | `application` | `serves`     | many-to-many | medium   |
| `technology.node.serves.application.applicationcomponent`            | `technology.node.dr-serve-installed-cli`                | `application.applicationcomponent.embedded-viewer-spa`              | `application` | `serves`     | many-to-many | medium   |
| `technology.node.serves.application.applicationcomponent`            | `technology.node.vite-dev-server`                       | `application.applicationcomponent.embedded-viewer-spa`              | `application` | `serves`     | many-to-many | medium   |
| `technology.technologyservice.serves.api.openapidocument`            | `technology.technologyservice.dr-cli-rest-server`       | `api.openapidocument.dr-cli-visualization-server-open-api-document` | `api`         | `serves`     | many-to-many | medium   |
| `technology.technologyservice.serves.application.applicationservice` | `technology.technologyservice.dr-cli-rest-server`       | `application.applicationservice.mapped-graph-client`                | `application` | `serves`     | many-to-many | medium   |
| `technology.technologyservice.serves.application.applicationservice` | `technology.technologyservice.web-socket-model-service` | `application.applicationservice.commit-progress`                    | `application` | `serves`     | many-to-many | medium   |
| `ux.view.depends-on.technology.systemsoftware`                       | `ux.view.changesets-view`                               | `technology.systemsoftware.heimdall-ui`                             | `technology`  | `depends-on` | many-to-many | medium   |
| `ux.view.depends-on.technology.systemsoftware`                       | `ux.view.model-view`                                    | `technology.systemsoftware.heimdall-ui`                             | `technology`  | `depends-on` | many-to-many | medium   |

## Element Reference

### Embedded App Bundle {#embedded-app-bundle}

**ID**: `technology.artifact.embedded-app-bundle`

**Type**: `artifact`

Production Vite build output; bundled React application (JS/CSS) packaged as an embeddable archive via package-embedded.cjs script

#### Attributes

| Name         | Value   |
| ------------ | ------- |
| artifactType | archive |

#### Relationships

| Type        | Related Element                                        | Predicate    | Direction |
| ----------- | ------------------------------------------------------ | ------------ | --------- |
| inter-layer | `application.applicationcomponent.embedded-viewer-spa` | `depends-on` | inbound   |
| intra-layer | `technology.systemsoftware.vite-6`                     | `realizes`   | outbound  |
| intra-layer | `technology.node.dr-serve-e2e`                         | `composes`   | inbound   |
| intra-layer | `technology.node.dr-serve-installed-cli`               | `composes`   | inbound   |
| intra-layer | `technology.node.git-hub-releases`                     | `composes`   | inbound   |
| intra-layer | `technology.technologyprocess.vite-build-pipeline`     | `accesses`   | inbound   |

### OpenAPI Specification {#openapi-specification}

**ID**: `technology.artifact.open-api-specification`

**Type**: `artifact`

OpenAPI 3.0 REST API contract (docs/api-spec.yaml) describing the DR CLI server endpoints; source for TypeScript client generation

#### Attributes

| Name         | Value         |
| ------------ | ------------- |
| artifactType | configuration |

#### Relationships

| Type        | Related Element                                         | Predicate  | Direction |
| ----------- | ------------------------------------------------------- | ---------- | --------- |
| intra-layer | `technology.technologyprocess.open-api-type-generation` | `accesses` | inbound   |

### Developer Workstation {#developer-workstation}

**ID**: `technology.node.developer-workstation`

**Type**: `node`

A developer's computer running the viewer from source: the Vite dev server beside a dr serve that supplies the data. Environment: development.

#### Attributes

| Name          | Value             |
| ------------- | ----------------- |
| environment   | development       |
| instanceCount | 1                 |
| nodeType      | physical-server   |
| zone          | developer machine |

#### Relationships

| Type        | Related Element                        | Predicate  | Direction |
| ----------- | -------------------------------------- | ---------- | --------- |
| intra-layer | `technology.node.dr-serve-development` | `composes` | outbound  |
| intra-layer | `technology.node.vite-dev-server`      | `composes` | outbound  |

### dr serve (development) {#dr-serve-development}

**ID**: `technology.node.dr-serve-development`

**Type**: `node`

The dr CLI's central process (dr serve --foreground, default port 8080) that a developer runs beside the Vite dev server: the data API and WebSocket for every project and checkout of the farm, behind one token. It does not serve the viewer in this environment; the Vite dev server does. A host process, so nodeType container.

#### Attributes

| Name          | Value             |
| ------------- | ----------------- |
| environment   | development       |
| instanceCount | 1                 |
| nodeType      | container         |
| zone          | developer machine |

#### Relationships

| Type        | Related Element                                         | Predicate  | Direction |
| ----------- | ------------------------------------------------------- | ---------- | --------- |
| intra-layer | `technology.node.developer-workstation`                 | `composes` | inbound   |
| intra-layer | `technology.technologyservice.dr-cli-rest-server`       | `realizes` | outbound  |
| intra-layer | `technology.technologyservice.web-socket-model-service` | `realizes` | outbound  |
| intra-layer | `technology.path.vite-proxy-path`                       | `connects` | inbound   |

### dr serve (E2E) {#dr-serve-e2e}

**ID**: `technology.node.dr-serve-e2e`

**Type**: `node`

The dr serve that scripts/e2e-server.sh starts for the Playwright suite: port 8099, a scratch farm whose one project is a clone of the committed model, --state-dir and --token-file so it is isolated from any other dr process, serving dist/embedded/dr-viewer-bundle through --viewer-path. Stopped, and its scratch farm removed, when Playwright ends. A host process, so nodeType container.

#### Attributes

| Name          | Value                |
| ------------- | -------------------- |
| environment   | ci                   |
| instanceCount | 1                    |
| nodeType      | container            |
| zone          | GitHub-hosted runner |

#### Relationships

| Type        | Related Element                                         | Predicate  | Direction |
| ----------- | ------------------------------------------------------- | ---------- | --------- |
| inter-layer | `application.applicationcomponent.embedded-viewer-spa`  | `serves`   | outbound  |
| intra-layer | `technology.artifact.embedded-app-bundle`               | `composes` | outbound  |
| intra-layer | `technology.technologyservice.dr-cli-rest-server`       | `realizes` | outbound  |
| intra-layer | `technology.technologyservice.web-socket-model-service` | `realizes` | outbound  |
| intra-layer | `technology.node.git-hub-actions-runner`                | `composes` | inbound   |

### dr serve (installed CLI) {#dr-serve-installed-cli}

**ID**: `technology.node.dr-serve-installed-cli`

**Type**: `node`

The dr CLI's central process (dr serve, or the one dr visualize starts; default port 8080) on a user's workstation: serves the bundled viewer and the data API and WebSocket for every project and checkout of the user's farm, behind one token (the viewer's pages carry it in the URL fragment). --viewer-path serves a bundle from another directory, such as a local npm run build. A host process, so nodeType container.

#### Attributes

| Name          | Value        |
| ------------- | ------------ |
| environment   | production   |
| instanceCount | 1            |
| nodeType      | container    |
| zone          | user machine |

#### Relationships

| Type        | Related Element                                         | Predicate  | Direction |
| ----------- | ------------------------------------------------------- | ---------- | --------- |
| inter-layer | `application.applicationcomponent.embedded-viewer-spa`  | `serves`   | outbound  |
| intra-layer | `technology.artifact.embedded-app-bundle`               | `composes` | outbound  |
| intra-layer | `technology.technologyservice.dr-cli-rest-server`       | `realizes` | outbound  |
| intra-layer | `technology.technologyservice.web-socket-model-service` | `realizes` | outbound  |
| intra-layer | `technology.node.user-workstation`                      | `composes` | inbound   |

### GitHub Actions Runner {#github-actions-runner}

**ID**: `technology.node.git-hub-actions-runner`

**Type**: `node`

The GitHub-hosted runner (ubuntu-24.04 for the Playwright E2E job, ubuntu-latest for the others) that type-checks, runs Vitest, builds the bundle and runs the E2E suite on every push and pull request, and on a v\* tag zips dr-viewer-bundle and publishes the GitHub Release. Environment: ci.

#### Attributes

| Name          | Value                |
| ------------- | -------------------- |
| environment   | ci                   |
| instanceCount | 1                    |
| nodeType      | virtual-machine      |
| zone          | GitHub-hosted runner |

#### Relationships

| Type        | Related Element                        | Predicate  | Direction |
| ----------- | -------------------------------------- | ---------- | --------- |
| intra-layer | `technology.node.dr-serve-e2e`         | `composes` | outbound  |
| intra-layer | `technology.path.release-publish-path` | `connects` | inbound   |

### GitHub Releases {#github-releases}

**ID**: `technology.node.git-hub-releases`

**Type**: `node`

Where the tag-triggered CI job publishes dr-viewer-bundle-&lt;version&gt;.zip (softprops/action-gh-release), and where the dr CLI's build downloads the bundle it ships (scripts/download-viewer.sh in documentation_robotics). The only hosting the repository publishes to; the viewer has no web deployment of its own. Environment: release.

#### Attributes

| Name        | Value                  |
| ----------- | ---------------------- |
| environment | release                |
| nodeType    | network-infrastructure |
| zone        | github.com             |

#### Relationships

| Type        | Related Element                           | Predicate  | Direction |
| ----------- | ----------------------------------------- | ---------- | --------- |
| intra-layer | `technology.artifact.embedded-app-bundle` | `composes` | outbound  |
| intra-layer | `technology.path.release-publish-path`    | `connects` | inbound   |

### User Workstation {#user-workstation}

**ID**: `technology.node.user-workstation`

**Type**: `node`

A user's computer with the dr CLI installed. The CLI package carries a copy of the viewer bundle (its build downloads dr-viewer-bundle-&lt;version&gt;.zip from the viewer's GitHub Release into src/viewer, then copies it to dist/viewer), so dr serve serves the viewer with no viewer checkout. Environment: production.

#### Attributes

| Name          | Value           |
| ------------- | --------------- |
| environment   | production      |
| instanceCount | 1               |
| nodeType      | physical-server |
| zone          | user machine    |

#### Relationships

| Type        | Related Element                          | Predicate  | Direction |
| ----------- | ---------------------------------------- | ---------- | --------- |
| intra-layer | `technology.node.dr-serve-installed-cli` | `composes` | outbound  |

### Vite Dev Server {#vite-dev-server}

**ID**: `technology.node.vite-dev-server`

**Type**: `node`

The Vite dev server, started by npm run dev on port 3001 (strictPort): serves the viewer from source with hot reload and proxies /api, /health and /ws to a dr serve (DR_API_URL and DR_WS_URL, default localhost:8080). The page is opened with the token from the link dr prints. A host process, so nodeType container (the spec has no process type).

#### Attributes

| Name          | Value             |
| ------------- | ----------------- |
| environment   | development       |
| instanceCount | 1                 |
| nodeType      | container         |
| zone          | developer machine |

#### Relationships

| Type        | Related Element                                        | Predicate  | Direction |
| ----------- | ------------------------------------------------------ | ---------- | --------- |
| inter-layer | `application.applicationcomponent.embedded-viewer-spa` | `serves`   | outbound  |
| intra-layer | `technology.node.developer-workstation`                | `composes` | inbound   |
| intra-layer | `technology.path.vite-proxy-path`                      | `connects` | inbound   |

### App to DR CLI HTTPS Path {#app-to-dr-cli-https-path}

**ID**: `technology.path.app-to-dr-cli-https-path`

**Type**: `path`

HTTPS communication path from browser application to the DR CLI REST server; carries JSON model management requests and responses

#### Attributes

| Name     | Value          |
| -------- | -------------- |
| pathType | point-to-point |
| protocol | https          |

### App to DR CLI WebSocket Path {#app-to-dr-cli-websocket-path}

**ID**: `technology.path.app-to-dr-cli-web-socket-path`

**Type**: `path`

Persistent WebSocket path between browser application and DR CLI server; carries JSON-RPC 2.0 real-time model update messages

#### Attributes

| Name     | Value         |
| -------- | ------------- |
| pathType | bidirectional |
| protocol | websocket     |

### Release Publish Path {#release-publish-path}

**ID**: `technology.path.release-publish-path`

**Type**: `path`

The CI job's upload of the bundle zip to the GitHub Release (HTTPS, with GITHUB_TOKEN).

#### Attributes

| Name     | Value          |
| -------- | -------------- |
| pathType | point-to-point |
| protocol | https          |

#### Relationships

| Type        | Related Element                          | Predicate  | Direction |
| ----------- | ---------------------------------------- | ---------- | --------- |
| intra-layer | `technology.node.git-hub-actions-runner` | `connects` | outbound  |
| intra-layer | `technology.node.git-hub-releases`       | `connects` | outbound  |

### Vite Proxy Path {#vite-proxy-path}

**ID**: `technology.path.vite-proxy-path`

**Type**: `path`

The Vite dev server's proxy (server.proxy in vite.config.embedded.ts): /api and /health over HTTP and /ws over WebSocket, from port 3001 to the dr serve at DR_API_URL / DR_WS_URL.

#### Attributes

| Name     | Value          |
| -------- | -------------- |
| pathType | point-to-point |
| protocol | http           |

#### Relationships

| Type        | Related Element                        | Predicate  | Direction |
| ----------- | -------------------------------------- | ---------- | --------- |
| intra-layer | `technology.node.dr-serve-development` | `connects` | outbound  |
| intra-layer | `technology.node.vite-dev-server`      | `connects` | outbound  |

### Axe Core Playwright {#axe-core-playwright}

**ID**: `technology.systemsoftware.axe-core-playwright`

**Type**: `systemsoftware`

axe-core accessibility checks (WCAG 2.1 AA) run by the Playwright E2E suite on every view, light and dark.

#### Attributes

| Name         | Value          |
| ------------ | -------------- |
| softwareType | developer-tool |

#### Relationships

| Type        | Related Element                        | Predicate    | Direction |
| ----------- | -------------------------------------- | ------------ | --------- |
| intra-layer | `technology.systemsoftware.playwright` | `depends-on` | outbound  |

### Happy DOM {#happy-dom}

**ID**: `technology.systemsoftware.happy-dom`

**Type**: `systemsoftware`

DOM implementation for Vitest component tests.

#### Attributes

| Name         | Value          |
| ------------ | -------------- |
| softwareType | developer-tool |

#### Relationships

| Type        | Related Element                    | Predicate    | Direction |
| ----------- | ---------------------------------- | ------------ | --------- |
| intra-layer | `technology.systemsoftware.vitest` | `depends-on` | inbound   |

### Heimdall UI {#heimdall-ui}

**ID**: `technology.systemsoftware.heimdall-ui`

**Type**: `systemsoftware`

@tinkermonkey/heimdall-ui — the Heimdall design system, pinned to an exact npm version (0.16.0); provides the app shell components (PageHeader, GraphCanvas, GraphInspector, ChatContainer, SideBySideDiff, StatTile, etc.), the GraphCanvas layouts with their viewport events (onViewportDwell / onViewportNavigate, silent setViewport) and usePanZoom (onUserGesture), which replaced the old React Flow + custom layout-engine stack in the June 2026 UX rebuild

#### Attributes

| Name         | Value   |
| ------------ | ------- |
| softwareType | library |

#### Relationships

| Type        | Related Element           | Predicate    | Direction |
| ----------- | ------------------------- | ------------ | --------- |
| inter-layer | `ux.view.changesets-view` | `depends-on` | inbound   |
| inter-layer | `ux.view.model-view`      | `depends-on` | inbound   |

### MSW {#msw}

**ID**: `technology.systemsoftware.msw`

**Type**: `systemsoftware`

Mock Service Worker: mocks the DR CLI REST API in integration and component tests.

#### Attributes

| Name         | Value          |
| ------------ | -------------- |
| softwareType | developer-tool |

#### Relationships

| Type        | Related Element                    | Predicate    | Direction |
| ----------- | ---------------------------------- | ------------ | --------- |
| intra-layer | `technology.systemsoftware.vitest` | `depends-on` | inbound   |

### Node.js {#node-js}

**ID**: `technology.systemsoftware.nodejs`

**Type**: `systemsoftware`

JavaScript runtime environment powering the build toolchain, dev server, and test execution pipeline

#### Attributes

| Name         | Value            |
| ------------ | ---------------- |
| softwareType | language-runtime |

#### Relationships

| Type        | Related Element                            | Predicate    | Direction |
| ----------- | ------------------------------------------ | ------------ | --------- |
| intra-layer | `technology.systemsoftware.playwright`     | `depends-on` | inbound   |
| intra-layer | `technology.systemsoftware.react-19`       | `depends-on` | inbound   |
| intra-layer | `technology.systemsoftware.type-script-59` | `depends-on` | inbound   |
| intra-layer | `technology.systemsoftware.vite-6`         | `depends-on` | inbound   |

### Playwright {#playwright}

**ID**: `technology.systemsoftware.playwright`

**Type**: `systemsoftware`

@playwright/test 1.60 — end-to-end browser automation framework; runs the tests/e2e suite (92 tests) against the built production bundle served by a `dr serve` of its own (scripts/e2e-server.sh: its test mode, with --state-dir, --token-file and --json, over a scratch farm holding a clone of the committed model), including @axe-core/playwright WCAG 2.1 AA checks on every view in light + dark. The Architecture specs skip against a dr CLI without the C4 mapping route (0.12.0). No longer used for unit/integration tests or Storybook (both removed in the Heimdall rebuild) — those run under Vitest.

#### Attributes

| Name         | Value          |
| ------------ | -------------- |
| softwareType | developer-tool |

#### Relationships

| Type        | Related Element                                 | Predicate    | Direction |
| ----------- | ----------------------------------------------- | ------------ | --------- |
| intra-layer | `technology.systemsoftware.axe-core-playwright` | `depends-on` | inbound   |
| intra-layer | `technology.systemsoftware.nodejs`              | `depends-on` | outbound  |

### React 19 {#react-19}

**ID**: `technology.systemsoftware.react-19`

**Type**: `systemsoftware`

Core UI rendering framework; component-based architecture with concurrent rendering, used via Vite plugin for JSX transformation

#### Attributes

| Name         | Value   |
| ------------ | ------- |
| softwareType | library |

#### Relationships

| Type        | Related Element                              | Predicate    | Direction |
| ----------- | -------------------------------------------- | ------------ | --------- |
| intra-layer | `technology.systemsoftware.nodejs`           | `depends-on` | outbound  |
| intra-layer | `technology.systemsoftware.tan-stack-router` | `depends-on` | inbound   |
| intra-layer | `technology.systemsoftware.zustand-5`        | `depends-on` | inbound   |

### TanStack React Query {#tanstack-react-query}

**ID**: `technology.systemsoftware.tan-stack-react-query`

**Type**: `systemsoftware`

@tanstack/react-query 5.51 — data-fetching/caching layer over the DR CLI REST API; powers the data/ hooks (useModel, useSpec, useChangesets, useAnnotations) that replaced the old client-side YAML/JSON-Schema parsing services

#### Attributes

| Name         | Value   |
| ------------ | ------- |
| softwareType | library |

### TanStack Router {#tanstack-router}

**ID**: `technology.systemsoftware.tan-stack-router`

**Type**: `systemsoftware`

@tanstack/react-router 1.139 — fully type-safe file-based client-side router; powers the embedded app route hierarchy

#### Attributes

| Name         | Value   |
| ------------ | ------- |
| softwareType | library |

#### Relationships

| Type        | Related Element                      | Predicate    | Direction |
| ----------- | ------------------------------------ | ------------ | --------- |
| intra-layer | `technology.systemsoftware.react-19` | `depends-on` | outbound  |

### TypeScript 5.9 {#typescript-5-9}

**ID**: `technology.systemsoftware.type-script-59`

**Type**: `systemsoftware`

Statically-typed JavaScript superset providing compile-time type safety across all source files, strict mode enabled

#### Attributes

| Name         | Value          |
| ------------ | -------------- |
| softwareType | developer-tool |

#### Relationships

| Type        | Related Element                    | Predicate    | Direction |
| ----------- | ---------------------------------- | ------------ | --------- |
| intra-layer | `technology.systemsoftware.nodejs` | `depends-on` | outbound  |

### Vite 6 {#vite-6}

**ID**: `technology.systemsoftware.vite-6`

**Type**: `systemsoftware`

Next-generation build toolchain and HMR dev server for the React application; handles TypeScript compilation, bundling, and WASM file copying

#### Attributes

| Name         | Value          |
| ------------ | -------------- |
| softwareType | developer-tool |

#### Relationships

| Type        | Related Element                           | Predicate    | Direction |
| ----------- | ----------------------------------------- | ------------ | --------- |
| intra-layer | `technology.artifact.embedded-app-bundle` | `realizes`   | inbound   |
| intra-layer | `technology.systemsoftware.nodejs`        | `depends-on` | outbound  |

### Vitest {#vitest}

**ID**: `technology.systemsoftware.vitest`

**Type**: `systemsoftware`

Unit, integration and component test runner (npm test).

#### Attributes

| Name         | Value          |
| ------------ | -------------- |
| softwareType | developer-tool |

#### Relationships

| Type        | Related Element                       | Predicate    | Direction |
| ----------- | ------------------------------------- | ------------ | --------- |
| intra-layer | `technology.systemsoftware.happy-dom` | `depends-on` | outbound  |
| intra-layer | `technology.systemsoftware.msw`       | `depends-on` | outbound  |

### Zustand 5 {#zustand-5}

**ID**: `technology.systemsoftware.zustand-5`

**Type**: `systemsoftware`

Lightweight Zustand state management library; provides multiple isolated stores (modelStore, layerStore, elementStore, crossLayerStore, etc.) with no Redux/Context coupling

#### Attributes

| Name         | Value   |
| ------------ | ------- |
| softwareType | library |

#### Relationships

| Type        | Related Element                      | Predicate    | Direction |
| ----------- | ------------------------------------ | ------------ | --------- |
| intra-layer | `technology.systemsoftware.react-19` | `depends-on` | outbound  |

### REST HTTPS Interface {#rest-https-interface}

**ID**: `technology.technologyinterface.rest-https-interface`

**Type**: `technologyinterface`

HTTPS interface point exposing DR CLI REST API endpoints to the browser application; typed against the generated OpenAPI client

#### Attributes

| Name     | Value |
| -------- | ----- |
| protocol | https |

#### Relationships

| Type        | Related Element                                         | Predicate     | Direction |
| ----------- | ------------------------------------------------------- | ------------- | --------- |
| intra-layer | `technology.technologyservice.dr-cli-rest-server`       | `assigned-to` | outbound  |
| intra-layer | `technology.technologyprocess.open-api-type-generation` | `serves`      | outbound  |
| intra-layer | `technology.technologyprocess.vite-build-pipeline`      | `serves`      | outbound  |

### WebSocket Interface {#websocket-interface}

**ID**: `technology.technologyinterface.web-socket-interface`

**Type**: `technologyinterface`

WebSocket interface providing full-duplex communication channel for real-time JSON-RPC 2.0 model update notifications

#### Attributes

| Name     | Value     |
| -------- | --------- |
| protocol | websocket |

#### Relationships

| Type        | Related Element                                          | Predicate     | Direction |
| ----------- | -------------------------------------------------------- | ------------- | --------- |
| intra-layer | `technology.technologyservice.web-socket-model-service`  | `assigned-to` | outbound  |
| intra-layer | `technology.technologyprocess.playwright-test-execution` | `serves`      | outbound  |

### OpenAPI Type Generation {#openapi-type-generation}

**ID**: `technology.technologyprocess.open-api-type-generation`

**Type**: `technologyprocess`

Code-generation process using openapi-typescript to produce src/core/types/api-client.ts from the OpenAPI spec; enforces client-server type contract at build time

#### Relationships

| Type        | Related Element                                       | Predicate  | Direction |
| ----------- | ----------------------------------------------------- | ---------- | --------- |
| intra-layer | `technology.technologyinterface.rest-https-interface` | `serves`   | inbound   |
| intra-layer | `technology.artifact.open-api-specification`          | `accesses` | outbound  |

### Playwright Test Execution {#playwright-test-execution}

**ID**: `technology.technologyprocess.playwright-test-execution`

**Type**: `technologyprocess`

Automated test pipeline running 1170 Playwright tests across unit, integration, and E2E configs (playwright.config.ts, playwright.e2e.config.ts, playwright.auth.config.ts)

#### Relationships

| Type        | Related Element                                       | Predicate | Direction |
| ----------- | ----------------------------------------------------- | --------- | --------- |
| intra-layer | `technology.technologyinterface.web-socket-interface` | `serves`  | inbound   |

### Vite Build Pipeline {#vite-build-pipeline}

**ID**: `technology.technologyprocess.vite-build-pipeline`

**Type**: `technologyprocess`

Automated build sequence: copy WASM assets → generate OpenAPI client → check API version → Vite bundle → package embedded artifact; produces the deployable app

#### Relationships

| Type        | Related Element                                       | Predicate  | Direction |
| ----------- | ----------------------------------------------------- | ---------- | --------- |
| intra-layer | `technology.technologyinterface.rest-https-interface` | `serves`   | inbound   |
| intra-layer | `technology.artifact.embedded-app-bundle`             | `accesses` | outbound  |
| intra-layer | `technology.technologyservice.dr-cli-rest-server`     | `realizes` | outbound  |

### DR CLI REST Server {#dr-cli-rest-server}

**ID**: `technology.technologyservice.dr-cli-rest-server`

**Type**: `technologyservice`

HTTP compute service exposing the DR model management REST API; the embedded app connects to this service to read/write architecture model elements

#### Attributes

| Name        | Value   |
| ----------- | ------- |
| serviceType | compute |

#### Relationships

| Type        | Related Element                                                     | Predicate     | Direction |
| ----------- | ------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `api.openapidocument.dr-cli-visualization-server-open-api-document` | `serves`      | outbound  |
| inter-layer | `application.applicationservice.mapped-graph-client`                | `serves`      | outbound  |
| intra-layer | `technology.node.dr-serve-development`                              | `realizes`    | inbound   |
| intra-layer | `technology.node.dr-serve-e2e`                                      | `realizes`    | inbound   |
| intra-layer | `technology.node.dr-serve-installed-cli`                            | `realizes`    | inbound   |
| intra-layer | `technology.technologyinterface.rest-https-interface`               | `assigned-to` | inbound   |
| intra-layer | `technology.technologyprocess.vite-build-pipeline`                  | `realizes`    | inbound   |

### WebSocket Model Service {#websocket-model-service}

**ID**: `technology.technologyservice.web-socket-model-service`

**Type**: `technologyservice`

Persistent WebSocket messaging service on the DR CLI server; delivers real-time model change events to connected browser clients via JSON-RPC 2.0

#### Attributes

| Name        | Value     |
| ----------- | --------- |
| serviceType | messaging |

#### Relationships

| Type        | Related Element                                       | Predicate     | Direction |
| ----------- | ----------------------------------------------------- | ------------- | --------- |
| inter-layer | `application.applicationservice.commit-progress`      | `serves`      | outbound  |
| intra-layer | `technology.node.dr-serve-development`                | `realizes`    | inbound   |
| intra-layer | `technology.node.dr-serve-e2e`                        | `realizes`    | inbound   |
| intra-layer | `technology.node.dr-serve-installed-cli`              | `realizes`    | inbound   |
| intra-layer | `technology.technologyinterface.web-socket-interface` | `assigned-to` | inbound   |

---

Generated: 2026-12-07T20:34:56.911Z | Model Version: 0.1.0
