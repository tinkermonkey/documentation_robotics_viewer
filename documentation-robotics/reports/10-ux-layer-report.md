# UX

[← Back to README](../README.md)

User interface components, screens, and user experience elements.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 54    |
| Intra-Layer Relationships | 37    |
| Inter-Layer Relationships | 641   |
| Inbound Relationships     | 588   |
| Outbound Relationships    | 53    |

**Cross-Layer References**:

- **Upstream layers**: [Application](./05-application-layer-report.md), [Navigation](./11-navigation-layer-report.md), [Testing](./13-testing-layer-report.md)
- **Downstream layers**: [Application](./05-application-layer-report.md), [Business](./02-business-layer-report.md), [Motivation](./01-motivation-layer-report.md), [Product](./03-product-layer-report.md), [Technology](./06-technology-layer-report.md)

## Intra-Layer Relationships

*This layer has >30 elements. Summary table shown instead of diagram.*

| Element                                         | Type               | Relationships |
| ----------------------------------------------- | ------------------ | ------------- |
| `ux.errorconfig.checkout-unavailable-error`     | `errorconfig`      | 0             |
| `ux.librarycomponent.app-shell`                 | `librarycomponent` | 3             |
| `ux.librarycomponent.change-link-card`          | `librarycomponent` | 0             |
| `ux.librarycomponent.change-neighbourhood`      | `librarycomponent` | 0             |
| `ux.librarycomponent.commit-progress-bar`       | `librarycomponent` | 1             |
| `ux.librarycomponent.drift-notice`              | `librarycomponent` | 0             |
| `ux.librarycomponent.error-boundary`            | `librarycomponent` | 0             |
| `ux.librarycomponent.error-state`               | `librarycomponent` | 0             |
| `ux.librarycomponent.left-rail`                 | `librarycomponent` | 2             |
| `ux.librarycomponent.load-status`               | `librarycomponent` | 1             |
| `ux.librarycomponent.markdown-text`             | `librarycomponent` | 0             |
| `ux.librarycomponent.model-card-node`           | `librarycomponent` | 0             |
| `ux.librarycomponent.nav-tree`                  | `librarycomponent` | 2             |
| `ux.librarycomponent.neighborhood-graph-view`   | `librarycomponent` | 0             |
| `ux.librarycomponent.node-type-badge`           | `librarycomponent` | 0             |
| `ux.librarycomponent.node-type-tooltip`         | `librarycomponent` | 0             |
| `ux.librarycomponent.pill-node`                 | `librarycomponent` | 0             |
| `ux.librarycomponent.predicate-tooltip`         | `librarycomponent` | 0             |
| `ux.librarycomponent.review-parts`              | `librarycomponent` | 0             |
| `ux.librarycomponent.rich-tooltip`              | `librarycomponent` | 0             |
| `ux.librarycomponent.status-bar`                | `librarycomponent` | 2             |
| `ux.librarycomponent.still-writing`             | `librarycomponent` | 0             |
| `ux.librarycomponent.topbar`                    | `librarycomponent` | 1             |
| `ux.statepattern.data-loading-pattern`          | `statepattern`     | 0             |
| `ux.subview.annotations-section`                | `subview`          | 1             |
| `ux.subview.c4-changeset-bar`                   | `subview`          | 1             |
| `ux.subview.c4-diagram`                         | `subview`          | 1             |
| `ux.subview.c4-export-menu`                     | `subview`          | 1             |
| `ux.subview.c4-plan-comparison-bar`             | `subview`          | 1             |
| `ux.subview.change-inspector-panel`             | `subview`          | 1             |
| `ux.subview.changeset-annotations`              | `subview`          | 1             |
| `ux.subview.changeset-impact-tab`               | `subview`          | 1             |
| `ux.subview.changeset-inbox`                    | `subview`          | 1             |
| `ux.subview.changeset-inspector`                | `subview`          | 0             |
| `ux.subview.changeset-review-list`              | `subview`          | 1             |
| `ux.subview.checkout-switcher`                  | `subview`          | 4             |
| `ux.subview.deployment-canvas`                  | `subview`          | 1             |
| `ux.subview.edge-inspector`                     | `subview`          | 1             |
| `ux.subview.hive-by-type`                       | `subview`          | 1             |
| `ux.subview.lanes-by-type`                      | `subview`          | 1             |
| `ux.subview.page-view`                          | `subview`          | 2             |
| `ux.subview.relationships-with-tooltips`        | `subview`          | 1             |
| `ux.subview.tier1-panel`                        | `subview`          | 1             |
| `ux.uxapplication.embedded-architecture-viewer` | `uxapplication`    | 1             |
| `ux.uxspec.architecture-exploration-spec`       | `uxspec`           | 9             |
| `ux.view.apply-review`                          | `view`             | 0             |
| `ux.view.architecture-view`                     | `view`             | 7             |
| `ux.view.changesets-view`                       | `view`             | 8             |
| `ux.view.checkout-picker-view`                  | `view`             | 1             |
| `ux.view.dr-bot-chat-drawer`                    | `view`             | 1             |
| `ux.view.inspector-drawer`                      | `view`             | 4             |
| `ux.view.model-view`                            | `view`             | 5             |
| `ux.view.schema-view`                           | `view`             | 3             |
| `ux.view.topbar-search`                         | `view`             | 1             |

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
  application --> ux
  navigation --> ux
  testing --> ux
  ux --> application
  ux --> business
  ux --> motivation
  ux --> product
  ux --> technology
  class ux current
```

## Inter-Layer Relationships Table

| Relationship ID                                                | Source Node                                                                                                                                              | Dest Node                                                       | Dest Layer    | Predicate    | Cardinality  | Strength |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ------------- | ------------ | ------------ | -------- |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.c4-changeset-diff`                                                                                                       | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.c4-diagram-export`                                                                                                       | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.c4-link-resolution`                                                                                                      | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.c4-model-transform`                                                                                                      | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.c4-plan-comparison`                                                                                                      | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.c4-view-scoping`                                                                                                         | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.changeset-model-overlay`                                                                                                 | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.changeset-op-rows`                                                                                                       | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.changeset-purpose`                                                                                                       | `ux.view.changesets-view`                                       | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.changeset-review-model`                                                                                                  | `ux.view.apply-review`                                          | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.chat-adapter`                                                                                                            | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.chat-anchor`                                                                                                             | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.chat-anchor`                                                                                                             | `ux.view.changesets-view`                                       | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.chat-anchor`                                                                                                             | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.chat-anchor`                                                                                                             | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.chat-anchor`                                                                                                             | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.chat-context-builder`                                                                                                    | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.chat-panel-layout`                                                                                                       | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.chat-service`                                                                                                            | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.deployment-view`                                                                                                         | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.graph-viewport-key`                                                                                                      | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.layer-domain-palette`                                                                                                    | `ux.view.apply-review`                                          | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.layer-domain-palette`                                                                                                    | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.layer-domain-palette`                                                                                                    | `ux.view.inspector-drawer`                                      | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.layer-domain-palette`                                                                                                    | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.layer-domain-palette`                                                                                                    | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.layer-domain-palette`                                                                                                    | `ux.view.topbar-search`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.layered-reach`                                                                                                           | `ux.view.inspector-drawer`                                      | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.load-state`                                                                                                              | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.load-state`                                                                                                              | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.mapped-graph-client`                                                                                                     | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.model-graph-transform`                                                                                                   | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.model-graph-transform`                                                                                                   | `ux.view.inspector-drawer`                                      | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.model-graph-transform`                                                                                                   | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.model-graph-transform`                                                                                                   | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.node-type-label`                                                                                                         | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.plan-verification`                                                                                                       | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.relationship-derivation`                                                                                                 | `ux.view.inspector-drawer`                                      | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.search-index`                                                                                                            | `ux.view.topbar-search`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.spec-graph-transform`                                                                                                    | `ux.view.inspector-drawer`                                      | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.spec-graph-transform`                                                                                                    | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.spec-graph-transform`                                                                                                    | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.structural-predicate-classifier`                                                                                         | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.structural-predicate-classifier`                                                                                         | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-c4model`                                                                                                             | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-changesets`                                                                                                          | `ux.view.changesets-view`                                       | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-edge-interaction`                                                                                                    | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-edge-interaction`                                                                                                    | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-hover-dwell`                                                                                                         | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-hover-dwell`                                                                                                         | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-model`                                                                                                               | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-model`                                                                                                               | `ux.view.inspector-drawer`                                      | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-model`                                                                                                               | `ux.view.topbar-search`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-projects`                                                                                                            | `ux.view.checkout-picker-view`                                  | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-spec`                                                                                                                | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-spec`                                                                                                                | `ux.view.inspector-drawer`                                      | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-spec`                                                                                                                | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-spec`                                                                                                                | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-spec`                                                                                                                | `ux.view.topbar-search`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-viewport-history`                                                                                                    | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-viewport-history`                                                                                                    | `ux.view.model-view`                                            | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.use-viewport-history`                                                                                                    | `ux.view.schema-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                | `application.applicationservice.verdict-styles`                                                                                                          | `ux.view.architecture-view`                                     | `ux`          | `serves`     | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.app-shell-sectionview-route`                                                                                                           | `ux.view.checkout-picker-view`                                  | `ux`          | `maps-to`    | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.checkout-shell-route`                                                                                                                  | `ux.view.architecture-view`                                     | `ux`          | `maps-to`    | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.checkout-shell-route`                                                                                                                  | `ux.view.changesets-view`                                       | `ux`          | `maps-to`    | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.checkout-shell-route`                                                                                                                  | `ux.view.model-view`                                            | `ux`          | `maps-to`    | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.checkout-shell-route`                                                                                                                  | `ux.view.schema-view`                                           | `ux`          | `maps-to`    | many-to-many | medium   |
| `navigation.route.uses.ux.errorconfig`                         | `navigation.route.checkout-shell-route`                                                                                                                  | `ux.errorconfig.checkout-unavailable-error`                     | `ux`          | `uses`       | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.index-route`                                                                                                                           | `ux.view.checkout-picker-view`                                  | `ux`          | `maps-to`    | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.accessibility-axe-wcag-2-1-aa-page-view-mode-view-name-view-page-mode-tone-canvas-zero-serious-80c4c060`                         | `ux.librarycomponent.app-shell`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.accessibility-axe-wcag-2-1-aa-topbar-search-open-topbar-search-with-results-open-tone-canvas-zero-e9283739`                      | `ux.view.topbar-search`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.accessibility-axe-wcag-2-1-aa-view-name-view-tone-canvas-no-serious-critical-violations-except-f5cdbb26`                         | `ux.librarycomponent.app-shell`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.accessibility-axe-wcag-2-1-aa-view-name-view-tone-canvas-no-serious-critical-violations-except-f5cdbb26`                         | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.annotations-create-edit-reply-resolve-delete-an-annotation`                                                                      | `ux.subview.annotations-section`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.annotations-section-add-adds-an-annotation-via-post-and-it-appears-in-the-list`                                                  | `ux.subview.annotations-section`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.annotations-section-delete-deletes-via-a-confirm-dialog-delete-and-removes-the-annotation`                                       | `ux.subview.annotations-section`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.annotations-section-edit-edits-an-annotation-via-patch-and-the-new-content-renders`                                              | `ux.subview.annotations-section`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.annotations-section-list-empty-state-lists-the-seeded-annotations-for-the-element-with-a-count`                                  | `ux.subview.annotations-section`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.annotations-section-list-empty-state-shows-the-empty-state-for-an-element-with-no-annotations`                                   | `ux.subview.annotations-section`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.annotations-section-replies-lazily-loads-posts-a-reply-via-the-disclosure`                                                       | `ux.subview.annotations-section`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.annotations-section-resolve-resolves-an-open-annotation-via-patch-and-shows-the-resolved-chip`                                   | `ux.subview.annotations-section`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-canvas-changeset-picker-lists-staged-changesets-before-applied-ones-with-none-first-83d2275f`                       | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-canvas-changeset-picker-selecting-a-changeset-overlays-it-a-navigation-and-keeps-the-cbf3ccc1`                      | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-canvas-changeset-picker-still-shows-a-changeset-the-list-does-not-hold-by-its-id`                                   | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-canvas-closes-the-details-from-their-close-button`                                                                  | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-canvas-drills-from-a-container-into-its-components-and-back`                                                        | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-canvas-opens-the-details-of-a-selected-box-and-a-model-element-from-them`                                           | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-canvas-shows-the-default-container-when-the-components-level-has-no-scope`                                          | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-canvas-switches-level-from-the-header-control`                                                                      | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-view-c4-diagrams-restores-level-and-scope-from-the-url-and-the-selected-box`                                        | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-view-c4-diagrams-selecting-a-box-pushes-a-history-entry-619-a-source-link-opens-the-9912d25c`                       | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.architecture-view-c4-diagrams-the-architecture-section-of-the-nav-tree-opens-the-diagrams`                                       | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-view-c4-diagrams-the-architecture-section-of-the-nav-tree-opens-the-diagrams`                                       | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.architecture-view-plan-vs-as-built-passes-axe-in-light-and-dark`                                                                 | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4-changeset-overlay-applied-changeset-shown-reverted-opens-no-model-view-link-from-a-box-whose-c399f26f`                        | `ux.subview.c4-diagram`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-draws-the-removed-box-as-a-ghost-that-can-be-selected-but-not-2c0926c4`                    | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-lets-go-of-a-selected-box-once-the-overlay-that-drew-it-is-ecf03bfc`                       | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-lists-the-arrows-with-their-status-for-assistive-technology`                               | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-marks-the-added-box-where-it-lands`                                                        | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-marks-the-changed-box-with-an-outline-and-a-chip-and-rolls-up-eb3c2150`                    | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-says-how-many-changes-are-inside-the-drawn-scope-the-number-65a1841e`                      | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-says-in-the-drawer-that-a-boxs-roll-up-counts-each-change-b4d602cf`                        | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-the-bar-names-the-changeset-and-says-what-differs-with-a-eb32f079`                         | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-export-menu-downloads-an-svg-named-after-the-diagram-holding-exactly-the-drawn-boxes`                                         | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4-export-menu-downloads-each-format-named-after-the-diagram`                                                                    | `ux.subview.c4-export-menu`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-export-menu-downloads-each-format-named-after-the-diagram`                                                                    | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-export-menu-downloads-the-text-formats-and-a-2x-png`                                                                          | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-export-menu-is-operated-from-the-keyboard-the-trigger-opens-it-and-arrows-move-between-the-items`                             | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-export-menu-offers-the-four-formats-all-disabled-until-the-diagram-is-laid-out`                                               | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-export-menu-says-so-when-an-export-fails-and-downloads-nothing`                                                               | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4-plan-comparison-bar-tallies-verdicts-and-cards-carry-glyphs`                                                                  | `ux.subview.c4-plan-comparison-bar`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-plan-comparison-bar-tallies-verdicts-and-cards-carry-glyphs`                                                                  | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-plan-comparison-marks-every-touched-card-with-a-glyph-and-words-never-colour-alone-and-says-it-45cc0787`                      | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-plan-comparison-rolls-the-verdicts-up-onto-the-box-that-holds-them-one-level-up`                                              | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-plan-comparison-the-bar-names-the-pair-says-the-verdict-and-tallies-it-with-a-legend`                                         | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-plan-comparison-the-drawer-lists-the-verdicts-behind-the-selected-box`                                                        | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4-plan-comparison-with-a-dr-cli-that-has-no-verification-route-says-so-and-draws-the-plan-without-a13fb022`                     | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4diagram-drawing-draws-no-boundary-on-a-context-diagram`                                                                        | `ux.subview.c4-diagram`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4diagram-drawing-draws-the-boundary-a-card-per-element-and-a-labelled-edge-per-relationship`                                    | `ux.subview.c4-diagram`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4diagram-drawing-marks-the-selected-card-and-the-arrows-that-touch-it`                                                          | `ux.subview.c4-diagram`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4diagram-drawing-selects-a-card-on-click-clears-it-on-a-second-click-and-opens-one-from-its-parts-0c452f03`                     | `ux.subview.c4-diagram`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4diagram-keyboard-clears-the-selection-with-escape`                                                                             | `ux.subview.c4-diagram`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4diagram-keyboard-keeps-the-cards-to-one-tab-stop`                                                                              | `ux.subview.c4-diagram`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.c4diagram-keyboard-moves-between-cards-with-the-arrow-keys-and-drills-in-with-enter`                                             | `ux.subview.c4-diagram`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.c4diagram-keyboard-moves-between-cards-with-the-arrow-keys-and-drills-in-with-enter`                                             | `ux.view.architecture-view`                                     | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-background-click-deselects-inspector-auto-hide-reachable-clicking-the-graph-background-cd2f7c86`                          | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-background-click-deselects-inspector-auto-hide-reachable-clicking-the-graph-background-cd2f7c86`                          | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-clicking-a-card-node-selects-it-and-af7cd081`                      | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-clicking-a-card-node-selects-it-and-af7cd081`                      | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-model-view-pill-mode-nodes-show-the-a652750f`                      | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-model-view-pill-mode-nodes-show-the-a652750f`                      | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-renders-model-view-nodes-as-cards-by-4b53099b`                     | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-renders-model-view-nodes-as-cards-by-4b53099b`                     | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-schema-view-always-renders-the-567be1ea`                           | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-schema-view-always-renders-the-567be1ea`                           | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-schema-view-pill-nodes-show-the-node-8f1d1e84`                     | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-schema-view-pill-nodes-show-the-node-8f1d1e84`                     | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-switching-display-to-pill-re-renders-c2879f33`                     | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-switching-display-to-pill-re-renders-c2879f33`                     | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-the-display-control-is-shown-in-model-18cdba76`                    | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-the-display-control-is-shown-in-model-18cdba76`                    | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-a-cross-layer-relationship-1fd1c5bd`                          | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-a-cross-layer-relationship-1fd1c5bd`                          | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-an-edge-predicate-selects-it-05f6330f`                        | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-an-edge-predicate-selects-it-05f6330f`                        | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-the-graph-background-clears-an-b1fc08a0`                      | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-the-graph-background-clears-an-b1fc08a0`                      | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-selecting-a-node-clears-an-edge-selection-b4f82fc6`                    | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-selecting-a-node-clears-an-edge-selection-b4f82fc6`                    | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-empty-state-shows-the-model-empty-hint-when-no-layer-is-selected`                                                         | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-empty-state-shows-the-model-empty-hint-when-no-layer-is-selected`                                                         | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-in-the-schema-view-waits-on-the-spec-loading-and-no-node-type-count-until-it-a506272e`                         | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-in-the-schema-view-waits-on-the-spec-loading-and-no-node-type-count-until-it-a506272e`                         | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-keeps-its-graph-and-count-through-a-background-refetch-no-flash-back-to-loading`                               | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-keeps-its-graph-and-count-through-a-background-refetch-no-flash-back-to-loading`                               | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-says-the-model-could-not-be-loaded-when-its-first-read-fails`                                                  | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-says-the-model-could-not-be-loaded-when-its-first-read-fails`                                                  | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-says-the-spec-could-not-be-loaded-when-the-schema-views-first-read-fails`                                      | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-says-the-spec-could-not-be-loaded-when-the-schema-views-first-read-fails`                                      | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-shows-loading-and-no-element-count-until-the-model-answers`                                                    | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-shows-loading-and-no-element-count-until-the-model-answers`                                                    | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-shows-loading-in-page-mode-instead-of-a-page-built-from-nothing`                                               | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-first-load-shows-loading-in-page-mode-instead-of-a-page-built-from-nothing`                                               | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-controls-flyout-keyboard-click-activation-escape-closes-the-panel-and-returns-focus-to-14b9637b`                    | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-controls-flyout-keyboard-click-activation-escape-closes-the-panel-and-returns-focus-to-14b9637b`                    | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-controls-flyout-keyboard-click-activation-the-toggle-button-itself-opens-the-panel-on-cd02a9a6`                     | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-controls-flyout-keyboard-click-activation-the-toggle-button-itself-opens-the-panel-on-cd02a9a6`                     | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-clicking-each-segmented-control-option-updates-the-975ca64c`                           | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-clicking-each-segmented-control-option-updates-the-975ca64c`                           | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-collapses-to-a-transparent-icon-by-default-and-expands-a002a4fb`                       | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-collapses-to-a-transparent-icon-by-default-and-expands-a002a4fb`                       | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-floats-graph-controls-over-the-graph-absolutely-28eee1a4`                              | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-floats-graph-controls-over-the-graph-absolutely-28eee1a4`                              | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-is-hidden-with-no-layer-selected-and-in-page-mode`                                     | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-is-hidden-with-no-layer-selected-and-in-page-mode`                                     | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-keeps-display-and-node-margin-in-the-settings-flyout-with-baab0b26`                    | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-keeps-display-and-node-margin-in-the-settings-flyout-with-baab0b26`                    | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-pins-the-built-in-graph-toolbar-bottom-left-not-bottom-71aea5e1`                       | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-pins-the-built-in-graph-toolbar-bottom-left-not-bottom-71aea5e1`                       | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-puts-layout-relations-and-inter-layer-in-the-page-header-ae017541`                     | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-puts-layout-relations-and-inter-layer-in-the-page-header-ae017541`                     | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-stays-expanded-while-focus-moves-onto-a-control-inside-87092302`                       | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-layout-display-control-strip-stays-expanded-while-focus-moves-onto-a-control-inside-87092302`                       | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-clicking-the-page-segment-swaps-graph-canvas-for-the-page-view-04041e08`                           | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-clicking-the-page-segment-swaps-graph-canvas-for-the-page-view-04041e08`                           | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-layer-focus-page-mode-overrides-the-header-with-the-layer-page-data-105ec488`                      | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-layer-focus-page-mode-overrides-the-header-with-the-layer-page-data-105ec488`                      | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-mode-persists-across-a-layer-switch-design-mode-toggle-persists-dd0eefb2`                          | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-mode-persists-across-a-layer-switch-design-mode-toggle-persists-dd0eefb2`                          | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-node-focus-page-mode-a-selected-model-element-renders-the-element-3b254150`                        | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-node-focus-page-mode-a-selected-model-element-renders-the-element-3b254150`                        | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-page-mode-with-a-layer-selected-but-no-node-focused-shows-the-select-363158ec`                     | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-graph-page-mode-toggle-page-mode-with-a-layer-selected-but-no-node-focused-shows-the-select-363158ec`                     | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-passes-center-on-select-and-a-fullscreen-container-ref-ce9665bc`                            | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-passes-center-on-select-and-a-fullscreen-container-ref-ce9665bc`                            | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-shows-the-edge-predicate-card-only-after-3s-of-hover-in-our-b31527f8`                       | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-shows-the-edge-predicate-card-only-after-3s-of-hover-in-our-b31527f8`                       | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-turns-center-on-select-off-for-a-click-on-a-graph-node-and-7c973b0d`                        | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-turns-center-on-select-off-for-a-click-on-a-graph-node-and-7c973b0d`                        | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-dark-and-light-canvas-modes-both-render-foreign-nodes-correctly`                                | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-dark-and-light-canvas-modes-both-render-foreign-nodes-correctly`                                | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-foreign-nodes-render-with-distinct-styling-without-fading-their-66cf3649`                       | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-foreign-nodes-render-with-distinct-styling-without-fading-their-66cf3649`                       | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-foreign-nodes-respect-show-all-relations-filter-exclude-orphans-b20714d2`                       | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-foreign-nodes-respect-show-all-relations-filter-exclude-orphans-b20714d2`                       | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-shows-the-inter-layer-toggle-only-in-model-view`                                                | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-shows-the-inter-layer-toggle-only-in-model-view`                                                | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-switching-layouts-preserves-inter-layer-nodes-c8d03f6e`                                         | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-switching-layouts-preserves-inter-layer-nodes-c8d03f6e`                                         | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-toggles-inter-layer-nodes-on-and-off`                                                           | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-toggles-inter-layer-nodes-on-and-off`                                                           | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-toggling-inter-layer-nodes-on-and-off-updates-the-graph-composition`                            | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-inter-layer-nodes-control-toggling-inter-layer-nodes-on-and-off-updates-the-graph-composition`                            | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-keyed-remount-on-view-layer-switch-switching-modelschema-for-one-layer-swaps-instances-for-b6ea5719`                      | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-keyed-remount-on-view-layer-switch-switching-modelschema-for-one-layer-swaps-instances-for-b6ea5719`                      | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-keyed-remount-on-view-layer-switch-switching-the-layer-swaps-the-rendered-node-set`                                       | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-keyed-remount-on-view-layer-switch-switching-the-layer-swaps-the-rendered-node-set`                                       | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-model-view-by-type-594-offers-no-view-control-in-the-schema-view`                                                         | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-model-view-by-type-594-offers-no-view-control-in-the-schema-view`                                                         | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-model-view-page-header-renders-instance-model-eyebrow-layer-title-id-chip-and-element-meta`                               | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-model-view-page-header-renders-instance-model-eyebrow-layer-title-id-chip-and-element-meta`                               | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-model-view-page-header-renders-the-selected-layer-graph-nodes`                                                            | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-model-view-page-header-renders-the-selected-layer-graph-nodes`                                                            | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-relations-toggle-actually-filters-rendered-edges-structural-hides-non-structural-edges-all-5d627845`                      | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-relations-toggle-actually-filters-rendered-edges-structural-hides-non-structural-edges-all-5d627845`                      | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-schema-view-page-header-renders-meta-model-eyebrow-layer-schema-title-and-node-type-meta`                                 | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-schema-view-page-header-renders-meta-model-eyebrow-layer-schema-title-and-node-type-meta`                                 | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-settings-flyout-hover-path-regression-it-closed-before-the-pointer-reached-it-keeps-working-509d4bba`                     | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-settings-flyout-hover-path-regression-it-closed-before-the-pointer-reached-it-keeps-working-509d4bba`                     | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-settings-flyout-hover-path-regression-it-closed-before-the-pointer-reached-it-stays-open-1df0bf29`                        | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.canvas-settings-flyout-hover-path-regression-it-closed-before-the-pointer-reached-it-stays-open-1df0bf29`                        | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.changeset-canvas-a-changeset-that-fails-to-load-says-why-instead-of-loading-changeset-forever-845ed2cf`                          | `ux.view.changesets-view`                                       | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.changeset-canvas-header-op-rows-renders-a-markdown-description-and-folds-a-long-one`                                             | `ux.view.changesets-view`                                       | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-canvas-purpose-leads-a-verification-record-with-the-plan-it-verifies-and-what-extraction-read`                         | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.changeset-canvas-purpose-leads-a-verification-record-with-the-plan-it-verifies-and-what-extraction-read`                         | `ux.view.changesets-view`                                       | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-canvas-purpose-says-a-changeset-is-gone-when-the-server-no-longer-has-it`                                              | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.changeset-canvas-purpose-says-a-changeset-is-gone-when-the-server-no-longer-has-it`                                              | `ux.view.changesets-view`                                       | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inbox-badges-a-drifted-plan-on-its-card-and-not-a-record-or-content-free-drift`                                        | `ux.subview.changeset-inbox`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inbox-files-a-recorded-changeset-under-history-with-its-plan`                                                          | `ux.subview.changeset-inbox`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inbox-keeps-a-verification-record-out-of-waiting-on-you-and-pairs-it-with-its-plan`                                    | `ux.subview.changeset-inbox`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inbox-lists-an-upgrade-record-under-its-own-heading-never-under-waiting-on-you`                                        | `ux.subview.changeset-inbox`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inbox-shows-a-newer-dr-clis-drifted-plan-which-lands-over-its-overlaps-with-an-amber-cabd893f`                         | `ux.subview.changeset-inbox`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inbox-shows-a-one-paragraph-inline-excerpt-of-a-markdown-description-on-the-card`                                      | `ux.subview.changeset-inbox`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inbox-shows-each-changesets-purpose-in-the-history`                                                                    | `ux.subview.changeset-inbox`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inspector-blast-radius-keeps-its-scrolling-body-reachable-by-keyboard`                                                 | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inspector-blast-radius-summarizes-what-the-changeset-reaches-outside-itself-per-layer`                                 | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inspector-stat-tiles-status-pill-shows-additions-modifications-deletions-stat-tiles-from-fb524050`                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.changeset-inspector-stat-tiles-status-pill-shows-the-committed-status-label`                                                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.changeset-inspector-stat-tiles-status-pill-shows-the-empty-state-when-no-changeset-is-selected`                                  | `ux.view.changesets-view`                                       | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.changesets-opens-on-the-inbox-a-changeset-shows-review-rows-and-stat-tiles-matching-the-api-stats`                               | `ux.view.changesets-view`                                       | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.changesets-switching-changesets-updates-the-content`                                                                             | `ux.view.changesets-view`                                       | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-composer-scope-label-falls-back-to-layer-layer-when-only-a-layer-is-selected`                                         | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-composer-scope-label-reflects-the-selected-element-name-from-the-ui-store`                                            | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-composer-submit-clicking-a-suggestion-sends-it`                                                                       | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-composer-submit-sends-what-the-user-has-open-layer-selected-element-with-the-question`                                | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-composer-submit-submitting-the-composer-calls-chat-service-send-message-with-the-text`                                | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-composer-submit-surfaces-the-sdk-unavailable-error-from-the-store`                                                    | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-message-rendering-via-the-adapter-renders-a-user-bubble-and-a-bot-markdown-body`                                      | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-message-rendering-via-the-adapter-renders-tool-and-thinking-blocks-from-interleaved-bot-60c713b7`                     | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-suggestions-gating-hides-suggestions-once-the-thread-has-more-than-one-message`                                       | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-panel-suggestions-gating-shows-suggestions-when-the-thread-is-empty-1-message`                                              | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.chat-streamed-answer-renders-exactly-once-double-emit-regression`                                                                | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.compute-tooltip-position-clamps-left-within-the-viewport-margin-near-the-left-edge`                                              | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.compute-tooltip-position-clamps-left-within-the-viewport-margin-near-the-right-edge`                                             | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.compute-tooltip-position-does-not-flag-overlaps-anchor-for-a-normal-placement`                                                   | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.compute-tooltip-position-falls-back-to-a-perpendicular-side-when-neither-top-nor-bottom-fits`                                    | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.compute-tooltip-position-flags-overlaps-anchor-when-no-side-fits-and-clamping-covers-the-trigger`                                | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.compute-tooltip-position-flips-to-bottom-when-top-has-no-room`                                                                   | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.compute-tooltip-position-flips-to-top-when-bottom-has-no-room`                                                                   | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.compute-tooltip-position-places-the-card-above-the-anchor-for-the-preferred-top-placement-when-it-c2af8640`                      | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.description-excerpt-reads-plain-text-unchanged-single-newlines-folded`                                                           | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.description-excerpt-takes-only-the-first-paragraph-and-drops-list-and-heading-markup`                                            | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.drbot-panel-resizes-from-its-edge-and-docks-as-a-column-docks-as-a-resizable-column-that-collapses-a85a6ed4`                     | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.drbot-panel-resizes-from-its-edge-and-docks-as-a-column`                                                                         | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.drbot-panel-steps-left-of-an-open-inspector-drawer`                                                                              | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.drbot-panel-takes-the-drawers-place-when-both-dont-fit-fills-a-graph-area-under-720px`                                           | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.drbot-panel-takes-the-drawers-place-when-both-dont-fit`                                                                          | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-inspector-cross-view-navigation-clicking-the-destination-kind-badge-navigates-to-that-types-de9439b0`                       | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-inspector-cross-view-navigation-clicking-the-predicate-badge-navigates-to-the-edges-source-acb06194`                        | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-inspector-cross-view-navigation-clicking-the-source-kind-badge-navigates-to-that-types-schema-c007cb73`                     | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-inspector-node-type-tooltips-on-source-destination-kind-badges-shows-the-destination-element-f7a73fef`                      | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-inspector-node-type-tooltips-on-source-destination-kind-badges-shows-the-source-element-type-473a48f0`                      | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-inspector-predicate-tooltip-on-the-edge-badge-shows-the-predicate-tooltip-with-the-known-b4883951`                          | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-tooltip-anchor-rect-anchors-to-the-edges-own-predicate-label-found-by-exact-id`                                             | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-tooltip-anchor-rect-anchors-to-the-edges-own-predicate-label-found-by-exact-id`                                             | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-tooltip-anchor-rect-falls-back-to-the-middle-of-the-edge-line-when-there-is-no-label`                                       | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-tooltip-anchor-rect-falls-back-to-the-middle-of-the-edge-line-when-there-is-no-label`                                       | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-tooltip-anchor-rect-returns-null-for-an-edge-that-is-not-rendered`                                                          | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.edge-tooltip-anchor-rect-returns-null-for-an-edge-that-is-not-rendered`                                                          | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.error-boundary-gets-a-fresh-try-when-its-key-changes`                                                                            | `ux.librarycomponent.error-boundary`                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.error-boundary-renders-its-children-when-nothing-throws`                                                                         | `ux.librarycomponent.error-boundary`                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.error-boundary-shows-what-failed-in-place-and-keeps-the-rest-of-the-view`                                                        | `ux.librarycomponent.error-boundary`                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.escape-inside-the-drbot-panel-closes-it-and-returns-focus-to-the-launcher-escape-on-the-canvas-does-de74dc86`                    | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.escape-inside-the-drbot-panel-closes-it-and-returns-focus-to-the-launcher`                                                       | `ux.view.dr-bot-chat-drawer`                                    | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.foldable-markdown-text-folds-a-long-text-behind-show-more-and-toggles-it-with-aria-expanded`                                     | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.foldable-markdown-text-shows-a-short-text-whole-with-no-button`                                                                  | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.inline-tokens-leaves-snake-case-and-lone-asterisks-as-text`                                                                      | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.inline-tokens-splits-code-spans-strong-emphasis-and-keeps-only-a-link-text`                                                      | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-annotations-section-mounting-does-not-mount-the-annotations-section-for-a-schema-node`                                 | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-annotations-section-mounting-does-not-mount-the-annotations-section-when-nothing-is-724ec8a2`                          | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-annotations-section-mounting-mounts-the-annotations-section-for-a-selected-model-element`                              | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-2-layers-adds-rows-carrying-a-2-hop-badge`                               | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-clicking-a-followed-row-navigates-to-that-65384139`                      | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-draws-a-reach-strip-with-one-segment-per-4502fbdc`                       | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-gives-followed-rows-an-accessible-name-with-eb6c5f4a`                    | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-is-not-shown-for-a-schema-node`                                          | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-lists-a-hop-2-element-with-its-1-badge-a-f56cff95`                       | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-names-the-other-layer-on-direct-cross-layer-e7907a84`                    | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-shows-nothing-further-across-layers-outside-97d7340f`                    | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-switching-follow-to-direct-empties-the-305d2dd2`                         | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-kind-badge-cross-view-navigation-clicking-the-kind-badge-navigates-to-the-node-types-b00e3fe9`                         | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-model-element-detail-renders-outgoing-incoming-relationship-rows`                                                      | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-model-element-detail-renders-the-element-title-id-and-a-curated-properties-grid`                                       | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-model-kind-badge-node-type-tooltip-does-not-duplicate-the-plain-kind-badge-graph-cc447a60`                             | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-model-kind-badge-node-type-tooltip-shows-the-rich-node-type-tooltip-on-hover-focus-of-the-49a8d91b`                    | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-relationship-navigation-clicking-a-cross-layer-relationship-target-navigates-switches-5cd2039e`                        | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-relationship-navigation-shows-the-rich-predicate-tooltip-on-hover-focus-of-relationship-40d419e9`                      | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-stale-edge-selection-guard-clears-selected-edge-id-once-the-model-has-loaded-and-the-id-d9d8262c`                      | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.inspector-stale-edge-selection-guard-leaves-a-resolvable-selected-edge-id-untouched`                                             | `ux.view.inspector-drawer`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.left-rail-and-status-bar-first-load-keep-their-versions-and-counts-through-a-background-refetch-no-bb756a30`                     | `ux.librarycomponent.left-rail`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.left-rail-and-status-bar-first-load-keep-their-versions-and-counts-through-a-background-refetch-no-bb756a30`                     | `ux.librarycomponent.status-bar`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.left-rail-and-status-bar-first-load-keeps-for-a-health-that-sends-no-cli-version-once-it-has-bff08bac`                           | `ux.librarycomponent.left-rail`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.left-rail-and-status-bar-first-load-keeps-for-a-health-that-sends-no-cli-version-once-it-has-bff08bac`                           | `ux.librarycomponent.status-bar`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.left-rail-and-status-bar-first-load-say-until-api-spec-api-model-and-health-answer-then-the-real-9b7042f4`                       | `ux.librarycomponent.left-rail`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.left-rail-and-status-bar-first-load-say-until-api-spec-api-model-and-health-answer-then-the-real-9b7042f4`                       | `ux.librarycomponent.status-bar`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.left-rail-and-status-bar-first-load-show-and-model-unavailable-when-their-first-reads-fail-never-0`                              | `ux.librarycomponent.left-rail`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.left-rail-and-status-bar-first-load-show-and-model-unavailable-when-their-first-reads-fail-never-0`                              | `ux.librarycomponent.status-bar`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.markdown-excerpt-never-renders-raw-html-or-a-list-or-heading-block`                                                              | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.markdown-excerpt-reads-a-plain-text-description-as-before-and-renders-nothing-for-none`                                          | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.markdown-excerpt-renders-the-first-paragraph-inline-code-spans-and-emphasis-links-as-plain-text`                                 | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.markdown-text-never-turns-raw-html-in-the-text-into-markup`                                                                      | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.markdown-text-reads-plain-text-as-one-paragraph-as-before`                                                                       | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.markdown-text-renders-headings-lists-code-and-links-shows-raw-html-as-text-and-plain-text-as-one-paragraph`                      | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.markdown-text-renders-nothing-for-empty-or-whitespace-only-text`                                                                 | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.markdown-text-strips-a-javascript-link-target`                                                                                   | `ux.librarycomponent.markdown-text`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-connection-counts-caps-enumeration-at-5-and-shows-a-overflow-indicator-beyond-that`                              | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-connection-counts-enumerates-some-5-inter-layer-connections-with-no-overflow-78c270b8`                           | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-connection-counts-renders-0-inter-layer-connections-with-no-cross-links-section`                                 | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-connection-counts-renders-with-no-card-data-at-all-defaults-to-zero-counts-no-cross-ec32c80f`                    | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-kind-badge-node-type-tooltip-phase-5-renders-the-plain-kind-badge-no-tooltip-when-3c8225f1`                      | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-kind-badge-node-type-tooltip-phase-5-shows-the-node-type-tooltip-on-hover-of-the-08af4dba`                       | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-selection-accessibility-parity-with-the-pill-graph-node-clicking-the-card-calls-on-3d529f5a`                     | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-selection-accessibility-parity-with-the-pill-graph-node-has-no-role-tab-index-when-e65d7473`                     | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-selection-accessibility-parity-with-the-pill-graph-node-is-a-keyboard-focusable-e717918e`                        | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.model-card-node-selection-accessibility-parity-with-the-pill-graph-node-reflects-selected-state-via-191c1f99`                    | `ux.librarycomponent.model-card-node`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-clicking-a-cross-layer-relationship-target-switches-layer-and-selects-the-target`                                     | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-clicking-a-cross-layer-relationship-target-switches-layer-and-selects-the-target`                                     | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-clicking-a-node-populates-the-inspector-and-highlights-it`                                                            | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-clicking-a-node-populates-the-inspector-and-highlights-it`                                                            | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.model-view-control-switches-between-graph-lanes-and-hive-and-persists`                                                           | `ux.subview.hive-by-type`                                       | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.model-view-control-switches-between-graph-lanes-and-hive-and-persists`                                                           | `ux.subview.lanes-by-type`                                      | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-control-switches-between-graph-lanes-and-hive-and-persists`                                                           | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-graph-nodes-render-with-the-layer-domain-color-data-model-swatch-2dd4bf`                                              | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-graph-nodes-render-with-the-layer-domain-color-data-model-swatch-2dd4bf`                                              | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-hovering-an-edge-predicate-for-3s-explains-it-beside-the-label-not-on-top-of-it`                                      | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-hovering-an-edge-predicate-for-3s-explains-it-beside-the-label-not-on-top-of-it`                                      | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-settings-flyout-stays-open-on-a-slow-move-from-the-gear-to-the-panel-before-and-after-91e8f948`                       | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.model-view-settings-flyout-stays-open-on-a-slow-move-from-the-gear-to-the-panel-before-and-after-91e8f948`                       | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-architecture-section-counts-the-diagrams-on-the-section-row`                                                            | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-architecture-section-lists-the-c4-diagrams-and-opens-one-from-its-row`                                                  | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-changeset-groups-keeps-the-purpose-in-a-rows-accessible-name`                                                           | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-changeset-groups-open-starts-expanded-and-closed-collapsed-each-with-its-count`                                         | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-changeset-groups-shows-the-empty-hint-and-no-groups-with-no-changesets-at-all`                                          | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-changeset-leaf-selects-it-and-switches-to-the-6d6cf0ee`                            | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-layer-row-sets-layer-id-selects-no-node`                                           | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-leaf-under-a-different-layer-switches-to-that-layer`                               | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-model-leaf-navigates-to-that-element-with-full-c1acae56`                           | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-schema-leaf-navigates-to-that-node-type-with-full-5867a3be`                        | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-the-schema-section-switches-the-view-to-spec`                                        | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-first-load-keeps-its-counts-through-a-background-refetch-no-flash-back-to-loading`                                      | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-first-load-says-a-failed-model-read-once-per-section-as-plain-text-never-as-an-alert`                                   | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-first-load-says-loading-once-per-section-however-many-of-its-layers-are-open`                                           | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-first-load-says-loading-with-no-counts-until-the-reads-answer-then-shows-the-real-counts`                               | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-first-load-shows-a-failed-first-changesets-read-as-an-error-never-no-changesets`                                        | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-first-load-shows-no-architecture-or-containers-count-until-the-model-and-spec-answer`                                   | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-model-layers-each-model-layer-row-shows-its-live-element-count`                                                         | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-model-layers-expands-a-layer-to-reveal-its-element-leaves`                                                              | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-model-layers-expands-the-model-section-into-12-layer-rows`                                                              | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-reveals-the-selection-scrolls-to-a-deep-linked-leaf-once-the-model-loads-not-just-its-layer`                            | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-schema-counts-differ-from-model-collapses-sibling-sections-on-a-url-driven-view-change-and-6c119aef`                    | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-schema-counts-differ-from-model-opens-one-section-at-a-time-and-reports-it-with-aria-89a421e8`                          | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-schema-counts-differ-from-model-schema-layer-counts-come-from-spec-node-types-data-model-9b436e7e`                      | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-sections-renders-all-four-sections-architecture-model-schema-changesets`                                                | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-sections-shows-the-specs-layer-count-on-the-model-section-and-the-live-changeset-count-on-5de3bf67`                     | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-type-groups-a-layer-opens-onto-collapsed-groups-and-a-group-opens-without-history`                                      | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-type-groups-a-selection-made-elsewhere-opens-its-group-and-reveals-its-row`                                             | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.nav-tree-type-groups-a-type-with-a-single-element-still-gets-its-own-group`                                                      | `ux.librarycomponent.nav-tree`                                  | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.neighborhood-graph-view-incoming-and-outgoing-edges-renders-edges-in-both-directions-correctly`                                  | `ux.librarycomponent.neighborhood-graph-view`                   | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.neighborhood-graph-view-navigation-on-neighbor-click-does-not-navigate-when-clicking-the-center-node`                            | `ux.librarycomponent.neighborhood-graph-view`                   | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.neighborhood-graph-view-navigation-on-neighbor-click-does-not-navigate-when-node-id-not-found`                                   | `ux.librarycomponent.neighborhood-graph-view`                   | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.neighborhood-graph-view-navigation-on-neighbor-click-navigates-to-a-neighbor-element-in-model-view`                              | `ux.librarycomponent.neighborhood-graph-view`                   | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.neighborhood-graph-view-navigation-on-neighbor-click-navigates-to-a-neighbor-spec-node-in-spec-view`                             | `ux.librarycomponent.neighborhood-graph-view`                   | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.neighborhood-graph-view-rendering-behavior-renders-an-empty-state-when-neighborhood-is-empty`                                    | `ux.librarycomponent.neighborhood-graph-view`                   | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.neighborhood-graph-view-rendering-behavior-renders-the-graph-container-when-neighborhood-has-nodes`                              | `ux.librarycomponent.neighborhood-graph-view`                   | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.neighborhood-graph-view-styling-and-accessibility-keeps-the-graph-in-normal-flow-inside-a-box-no-d897e125`                       | `ux.librarycomponent.neighborhood-graph-view`                   | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-accessibility-axe-wcag-2-1-aa-view-name-node-page-tone-canvas-no-serious-critical-123b5d26`                            | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-e2e-navigation-graph-clicking-a-neighbor-in-the-connections-graph-navigates-to-that-78810ff7`                          | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-e2e-navigation-graph-model-node-page-graph-and-table-rows-are-navigable-and-styled`                                    | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-e2e-navigation-graph-navigating-from-layer-page-link-into-node-page-continues-to-work`                                 | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-e2e-navigation-graph-node-page-without-connections-graph-empty-neighborhood-doesnt-crash`                              | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-e2e-navigation-graph-schema-node-page-graph-and-table-rows-are-navigable-and-styled`                                   | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-e2e-navigation-graph-sidebar-click-model-element-node-page-renders-with-neighborhood-graph`                            | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-e2e-navigation-graph-sidebar-click-schema-node-type-node-page-renders-with-neighborhood-288eddb3`                      | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-graph-table-row-click-flow-from-sidebar-node-page-neighborhood-click-neighbor-page-back-5a8a652e`                      | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.node-page-graph-table-row-click-flow-table-row-navigation-from-node-page-opens-target-node-page`                                 | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.node-type-badge-renders-the-trigger-unwrapped-no-tooltip-when-the-type-is-unknown-to-the-spec`                                   | `ux.librarycomponent.node-type-badge`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.node-type-badge-renders-the-trigger-unwrapped-when-spec-is-undefined`                                                            | `ux.librarycomponent.node-type-badge`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.node-type-badge-wraps-the-trigger-in-a-node-type-tooltip-resolved-from-the-spec`                                                 | `ux.librarycomponent.node-type-badge`                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.node-type-tooltip-caps-the-connection-list-and-folds-the-remainder-into-a-n-more-row`                                            | `ux.librarycomponent.node-type-tooltip`                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.node-type-tooltip-enumerates-connections-up-to-the-cap-with-no-overflow-indicator-when-within-it`                                | `ux.librarycomponent.node-type-tooltip`                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.node-type-tooltip-renders-the-specifier-title-and-description`                                                                   | `ux.librarycomponent.node-type-tooltip`                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.node-type-tooltip-shows-an-empty-state-message-when-a-direction-has-no-connection-types`                                         | `ux.librarycomponent.node-type-tooltip`                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-badges-gives-the-same-details-in-the-change-inspector`                                                                    | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-badges-leaves-the-inspector-section-out-for-a-change-without-an-origin`                                                   | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-badges-marks-who-decided-each-change-and-nothing-on-a-change-without-an-origin`                                           | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-badges-shows-a-tier-0-rule-on-hover`                                                                                      | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-badges-shows-the-model-probabilities-rule-upstream-and-confirmation-on-hover`                                             | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-filter-and-the-since-your-review-section-counts-only-the-changes-the-filter-shows-and-says-6ce4e8a2`                      | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-filter-is-not-offered-and-no-badge-shows-when-no-change-carries-an-origin`                                                | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-filter-keeps-in-bulk-only-the-routine-changes-the-filter-shows`                                                           | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-filter-narrows-the-list-to-one-decider-and-back`                                                                          | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-filter-offers-each-decider-with-its-count-and-no-origin`                                                                  | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-robustness-a-click-in-the-tooltip-card-does-not-select-or-deselect-the-row`                                               | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-robustness-cuts-a-long-unknown-decider-name-short-in-the-badge`                                                           | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.origin-robustness-renders-a-hand-edited-origin-with-fields-of-the-wrong-type-keeping-only-what-is-dec2784c`                      | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-accessible-structure-tables-expose-aria-table-row-columnheader-cell-roles-for-header-to-2286fcf9`                      | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-accessible-structure-wraps-the-breadcrumb-in-a-labeled-nav-landmark`                                                   | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-breadcrumb-navigation-clicking-a-layer-crumb-calls-set-view-select-layer`                                              | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-breadcrumb-navigation-clicking-a-section-crumb-calls-set-view`                                                         | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-breadcrumb-navigation-the-current-terminal-crumb-has-no-target-and-renders-as-plain-text-e07a5fed`                     | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-cross-view-navigation-from-node-types-edge-predicates-a-rows-remaining-plain-cell-still-5272f0b7`                      | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-cross-view-navigation-from-node-types-edge-predicates-clicking-a-node-type-cell-navigates-46d00779`                    | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-cross-view-navigation-from-node-types-edge-predicates-clicking-a-predicate-cell-backed-by-09004ddc`                    | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-cross-view-navigation-from-node-types-edge-predicates-the-highlight-from-a-predicate-95568654`                         | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-description-section-593-shows-a-layer-summary-as-plain-text-above-the-description`                                     | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-description-section-593-shows-no-description-section-when-there-is-no-description`                                     | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-node-type-predicate-cell-tooltips-a-cell-without-tooltip-metadata-renders-as-plain-non-aa6c2af9`                       | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-node-type-predicate-cell-tooltips-a-node-type-cell-triggers-the-rich-node-type-tooltip-on-af1188a9`                    | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-node-type-predicate-cell-tooltips-a-predicate-cell-triggers-the-rich-predicate-tooltip-on-88492b13`                    | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-shows-the-description-above-the-facts-as-markdown-and-leaves-it-out-of-the-facts-grid`                                 | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-table-row-navigation-a-row-without-a-target-renders-as-plain-text-not-an-interactive-row`                              | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-table-row-navigation-clicking-a-node-type-cell-calls-navigate-to-spec-node-using-its-own-5450ce17`                     | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.page-view-table-row-navigation-clicking-a-rows-fallback-cell-calls-navigate-to-element-using-the-7ea3282d`                       | `ux.subview.page-view`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.pill-node-kind-label-node-type-tooltip-renders-no-kind-label-at-all-when-kind-is-omitted`                                        | `ux.librarycomponent.pill-node`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.pill-node-kind-label-node-type-tooltip-renders-the-plain-kind-label-no-tooltip-when-spec-is-not-444f17d5`                        | `ux.librarycomponent.pill-node`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.pill-node-kind-label-node-type-tooltip-shows-the-node-type-tooltip-on-hover-using-kind-as-the-type-03cdd7bb`                     | `ux.librarycomponent.pill-node`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.pill-node-kind-label-node-type-tooltip-shows-the-node-type-tooltip-using-an-explicit-type-id-7954ff92`                           | `ux.librarycomponent.pill-node`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.pill-node-selection-accessibility-parity-with-the-default-graph-node-clicking-the-node-calls-on-0ee0ccc9`                        | `ux.librarycomponent.pill-node`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.pill-node-selection-accessibility-parity-with-the-default-graph-node-has-no-role-tab-index-when-on-48439e30`                     | `ux.librarycomponent.pill-node`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.pill-node-selection-accessibility-parity-with-the-default-graph-node-is-a-keyboard-focusable-button-19db9652`                    | `ux.librarycomponent.pill-node`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.pill-node-selection-accessibility-parity-with-the-default-graph-node-reflects-selected-state-via-14e2c308`                       | `ux.librarycomponent.pill-node`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.predicate-tooltip-falls-back-to-a-generic-message-for-an-unrecognized-predicate`                                                 | `ux.librarycomponent.predicate-tooltip`                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.predicate-tooltip-hover-delay-never-opens-if-the-pointer-leaves-before-the-delay`                                                | `ux.librarycomponent.predicate-tooltip`                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.predicate-tooltip-hover-delay-waits-3s-of-hover-before-opening-so-it-does-not-compete-with-clicking-f19f6762`                    | `ux.librarycomponent.predicate-tooltip`                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.predicate-tooltip-renders-the-predicate-name-its-known-definition-and-the-type-diagram`                                          | `ux.librarycomponent.predicate-tooltip`                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-a-blocked-delete-clearing-and-a-blocker-that-appears-later-clears-a-verdict-with-clear-bfa5296a`                          | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-a-blocked-delete-clearing-and-a-blocker-that-appears-later-puts-a-kept-delete-back-to-needs-f38a0f1b`                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-a-delete-still-in-use-groups-it-under-blocked-deletes-and-resolves-it-by-deleting-the-links-f143583c`                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-a-delete-still-in-use-holds-apply-while-the-blocked-delete-is-undecided`                                                  | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-a-delete-still-in-use-holds-apply-while-the-blocked-delete-is-undecided`                                                  | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-a-settled-changeset-shows-each-change-of-a-discarded-changeset-as-not-applied`                                            | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-a-settled-changeset-shows-each-change-of-an-applied-changeset-as-landed-not-as-needing-a-1501a795`                        | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-an-older-dr-cli-no-review-api-falls-back-to-this-browser-when-put-review-is-missing-404-no-1b316742`                      | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-an-older-dr-cli-no-review-api-keeps-verdicts-in-this-browser-hides-drop-and-applies-without-3e32c29d`                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-apply-applies-with-changes-undecided-says-how-many-land-as-kept-and-drops-nothing-it-wasnt-told-to`                       | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-apply-applies-with-changes-undecided-says-how-many-land-as-kept-and-drops-nothing-it-wasnt-told-to`                       | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.review-apply-applies-with-changes-undecided-says-how-many-land-as-kept-and-drops-nothing-it-wasnt-told-to`                       | `ux.view.apply-review`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-apply-discards-after-confirmation`                                                                                        | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-apply-lists-what-lands-and-what-is-left-out-then-commits-with-the-drop-list`                                              | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-apply-names-the-links-a-refused-delete-still-has-422-blockers`                                                            | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.review-apply-re-reads-the-detail-so-the-dialog-never-shows-an-older-warning`                                                     | `ux.view.apply-review`                                          | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-apply-says-nothing-was-written-when-the-model-drifted-409`                                                                | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-apply-shows-the-servers-reason-for-any-other-refusal`                                                                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-apply-waits-on-dr-bot-while-a-change-is-asked-about`                                                                      | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-ask-dr-bot-doesnt-post-a-comment-on-an-element-this-changeset-adds-and-says-so`                                           | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-ask-dr-bot-posts-the-note-as-a-comment-on-a-model-element-and-reports-a-failed-post`                                      | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-finds-an-element-in-impact-and-focuses-it-with-enter`                                 | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-heads-an-added-elements-inspector-with-its-layer-acc002c5`                            | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-keeps-the-routine-updates-in-bulk`                                                    | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-labels-the-columns-and-the-two-chip-shapes-and-draws-a-aab3c51b`                      | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-names-the-bulk-keep-by-whats-decided-all-the-other-n-or-37bc6707`                     | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-opens-a-change-from-the-list-in-the-inspector`                                        | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-opens-the-element-in-impact-from-its-neighbourhood`                                   | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-records-keep-from-the-inspector-and-flips-the-row`                                    | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-rolls-the-verdict-back-and-says-why-when-the-server-6b8c52a0`                         | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-says-when-an-element-has-no-source-reference-instead-of-20ca3a62`                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-sends-the-note-with-a-drop-and-warns-what-a-dropped-add-cab1e232`                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-shows-a-link-change-as-a-card-source-predicate-target`                                | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-summarises-what-needs-a-decision-and-offers-apply-with-the-undecided-landing-as-kept` | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-summarises-what-needs-a-decision-and-offers-apply-with-the-undecided-landing-as-kept` | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.review-drift-before-apply-badges-a-drifted-plan-in-the-canvas-header-and-the-inspector`                                          | `ux.librarycomponent.drift-notice`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-badges-a-drifted-plan-in-the-canvas-header-and-the-inspector`                                          | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.review-drift-before-apply-badges-a-drifted-plan-in-the-canvas-header-and-the-inspector`                                          | `ux.view.changesets-view`                                       | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.review-drift-before-apply-explains-the-drift-on-the-summary-card-and-in-the-confirm-dialog-leaving-apply-to-the-person`          | `ux.librarycomponent.drift-notice`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-explains-the-drift-on-the-summary-card-and-in-the-confirm-dialog-leaving-apply-to-the-person`          | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-explains-the-drift-on-the-summary-card-and-in-the-confirm-dialog-leaving-apply-to-the-person`          | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-keeps-apply-and-the-409-backstop-on-an-older-dr-cli-without-drift`                                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-keeps-apply-and-the-409-backstop-on-an-older-dr-cli-without-drift`                                     | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-lists-what-the-base-changed-under-the-changeset-in-the-inspector-overview`                             | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-on-a-newer-dr-cli-says-a-drifted-plan-lands-over-its-overlaps-and-lists-0ad439f4`                      | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-on-a-newer-dr-cli-words-a-drifted-plan-with-no-listed-overlaps-bcda36e2`                               | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-says-plainly-when-drift-could-not-be-checked-without-holding-apply`                                    | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-says-plainly-when-drift-could-not-be-checked-without-holding-apply`                                    | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.review-drift-before-apply-shows-no-drift-badge-on-a-verification-record-or-on-content-free-drift`                                | `ux.librarycomponent.drift-notice`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-before-apply-shows-no-drift-badge-on-a-verification-record-or-on-content-free-drift`                                | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-reads-the-rest-of-the-base-84aea15c`                       | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-says-a-changeset-was-re-c3e5e294`                          | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-says-it-for-content-free-77239ea4`                         | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-says-so-when-the-next-page-6a4ccb45`                       | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-shows-nothing-about-drift-3434d880`                        | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-shows-what-landing-did-about-3bdd6f01`                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-progress-while-apply-commits-drops-the-stopped-bar-once-a-decision-changes-after-a-refusal`                               | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-progress-while-apply-commits-is-indeterminate-until-the-server-reports-then-fills-with-the-6367e235`                      | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-progress-while-apply-commits-shows-a-refusal-inline-after-the-progress-it-got-to`                                         | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-purpose-and-actions-explains-a-refused-commit-of-a-verification-record-inline-not-as-drift`                               | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-purpose-and-actions-explains-a-refused-commit-of-a-verification-record-inline-not-as-drift`                               | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-purpose-and-actions-keeps-apply-and-discard-on-an-older-dr-cli-that-sends-no-actions`                                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-purpose-and-actions-keeps-apply-and-discard-on-an-older-dr-cli-that-sends-no-actions`                                     | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-purpose-and-actions-offers-a-verification-record-discard-but-no-apply`                                                    | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-purpose-and-actions-offers-a-verification-record-discard-but-no-apply`                                                    | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-purpose-and-actions-offers-an-upgrade-record-discard-but-no-apply-and-says-what-to-do-with-it`                            | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-put-ordering-and-rollback-on-a-refused-put-restores-only-the-verdict-keeping-a-refetch-that-f02fdd5f`                     | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-put-ordering-and-rollback-serialises-back-to-back-puts-in-order-and-keeps-both-verdicts`                                  | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-recorded-shows-a-record-of-what-was-built-with-discard-only`                                                              | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.review-says-nothing-about-writing-when-the-server-reports-none`                                                                  | `ux.librarycomponent.still-writing`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-shows-the-applied-result-from-the-commit-response-not-from-the-refetch`                                                   | `ux.subview.changeset-review-list`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.review-since-your-last-review-opens-on-what-dr-bot-changed-revised-new-and-withdrawn`                                            | `ux.subview.changeset-inspector`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.review-still-writing-re-reads-on-check-again-and-clears-when-the-evidence-is-gone`                                               | `ux.librarycomponent.still-writing`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.review-still-writing-warns-without-holding-apply`                                                                                | `ux.librarycomponent.still-writing`                             | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-closes-on-escape-without-stealing-focus-from-the-trigger`                                   | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-is-not-rendered-until-triggered`                                                            | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-keeps-the-triggers-own-aria-describedby-and-restores-it-on-1142ca9b`                        | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-opens-immediately-on-focus-and-closes-immediately-on-blur`                                  | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-opens-on-hover-after-the-open-delay-and-closes-after-the-close-2b314c59`                    | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-puts-aria-describedby-on-the-wrapper-when-the-trigger-has-8abe8ea6`                         | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-stays-open-while-the-pointer-moves-into-the-card-itself`                                    | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-wires-aria-describedby-on-the-focusable-trigger-not-the-371d848e`                           | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.schema-view-renders-node-type-nodes-and-predicate-edges-for-a-layer`                                                             | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.schema-view-renders-node-type-nodes-and-predicate-edges-for-a-layer`                                                             | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.schema-view-toggling-the-same-layer-between-model-and-schema-shows-different-content`                                            | `ux.view.model-view`                                            | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.schema-view-toggling-the-same-layer-between-model-and-schema-shows-different-content`                                            | `ux.view.schema-view`                                           | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-connection-dot-reports-connected`                                                                                          | `ux.librarycomponent.app-shell`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-favicon-is-linked-and-served-no-favicon-ico-404`                                                                           | `ux.librarycomponent.app-shell`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-footer-shows-the-spec-manifests-version-and-the-cli-version-health-reports`                                                | `ux.librarycomponent.left-rail`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-footer-shows-the-spec-manifests-version-and-the-cli-version-health-reports`                                                | `ux.librarycomponent.status-bar`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-footer-shows-when-the-server-sends-no-spec-or-cli-version`                                                                 | `ux.librarycomponent.left-rail`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-footer-shows-when-the-server-sends-no-spec-or-cli-version`                                                                 | `ux.librarycomponent.status-bar`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-nav-rail-shows-the-4-sections-and-when-model-is-expanded-12-layers-with-api-counts`                                        | `ux.librarycomponent.app-shell`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-statusbar-shows-the-rel-count-and-the-cli-version-the-rail-the-spec-version`                                               | `ux.librarycomponent.app-shell`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-statusbar-shows-the-rel-count-and-the-cli-version-the-rail-the-spec-version`                                               | `ux.librarycomponent.status-bar`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-the-light-dark-segmented-control-toggles-body-dark-canvas-and-flips-a-canvas-color`                                        | `ux.librarycomponent.app-shell`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.shell-topbar-nav-rail-and-statusbar-are-present-and-sized-54-244-28`                                                             | `ux.librarycomponent.app-shell`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.status-bar-a-commit-started-elsewhere-628-shows-the-progress-the-cli-or-dr-bot-reports-for-a-commit-cfa0a99f`                    | `ux.librarycomponent.left-rail`                                 | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.status-bar-a-commit-started-elsewhere-628-shows-the-progress-the-cli-or-dr-bot-reports-for-a-commit-cfa0a99f`                    | `ux.librarycomponent.status-bar`                                | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-cap-edge-cases-rounds-down-like-the-cli-without-percent-used`                                                         | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-cap-edge-cases-says-the-cap-is-reached-in-its-own-words-for-a-cli-that-sends-no-reason-3f8b6dcd`                      | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-cap-edge-cases-says-tier-1-asks-nothing-at-a-0-cap-no-bar-no-reset-date-no-red`                                       | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-cap-edge-cases-shows-the-servers-reason-when-capped-not-its-own-words`                                                | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-cap-edge-cases-uses-the-servers-percent-used-for-the-bar-and-the-fallback-warning`                                    | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-folds-to-one-line-when-off-with-the-reason-and-the-enable-command-inside`                                             | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-gives-the-reason-and-the-missing-key-without-credentials`                                                             | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-gives-the-reason-and-the-warnings-when-misconfigured-without-a-spend-bar`                                             | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-gives-the-servers-reason-when-capped`                                                                                 | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-malformed-bodies-render-never-crash-s`                                                                                | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-malformed-bodies-render-never-crash-shows-the-count-and-what-is-left-when-the-body-c7614575`                          | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-mode-and-routing-lists-open-routers-allowed-upstreams-no-fallbacks-and-no-data-collection`                            | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-mode-and-routing-says-whether-tier-1-stages-without-the-agent-and-why`                                                | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-mode-and-routing-shows-no-routing-row-for-other-providers`                                                            | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-only-reads-a-get-with-no-body`                                                                                        | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-renders-nothing-for-a-json-body-that-is-not-a-tier-1-status`                                                          | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-renders-nothing-on-s-from-a-dr-cli-without-api-tier1-after-one-fetch-and-no-retry`                                    | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-retries-a-server-error-once-before-saying-so`                                                                         | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-says-the-status-couldnt-be-read-on-a-server-error`                                                                    | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-says-where-each-credential-comes-from-never-more`                                                                     | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-shows-no-warning-below-80-of-the-cap`                                                                                 | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-shows-state-provider-and-model-and-the-spend-against-the-cap-with-the-80-warning`                                     | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-sits-in-the-changesets-inbox`                                                                                         | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-warming-gives-the-servers-reason-when-the-warming-object-is-malformed`                                                | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-warming-says-the-cards-are-still-being-built-while-cards-is-null`                                                     | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.tier1panel-warming-shows-the-fills-progress-time-left-and-cost-so-far`                                                           | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.librarycomponent`             | `testing.testcasesketch.tooltip-card-anchor-tracking-hides-when-its-anchor-disappears-and-shows-again-when-it-comes-back`                                | `ux.librarycomponent.rich-tooltip`                              | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.topbar-search-a-chosen-element-is-revealed-inside-its-open-type-group-in-the-nav-tree`                                           | `ux.view.topbar-search`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.topbar-search-a-node-type-result-opens-it-in-the-schema-view`                                                                    | `ux.view.topbar-search`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.topbar-search-keyboard-slash-and-cmd-k-focus-it-arrows-move-aria-activedescendant-escape-closes`                                 | `ux.view.topbar-search`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.topbar-search-says-so-when-nothing-matches`                                                                                      | `ux.view.topbar-search`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.view`                         | `testing.testcasesketch.topbar-search-typing-lists-grouped-results-and-enter-on-an-element-navigates-as-a-nav-tree-leaf-does`                            | `ux.view.topbar-search`                                         | `ux`          | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.ux.subview`                      | `testing.testcasesketch.warming-words-a-duration-and-the-share-of-cards-done`                                                                            | `ux.subview.tier1-panel`                                        | `ux`          | `tests`      | many-to-many | medium   |
| `ux.librarycomponent.realizes.product.feature`                 | `ux.librarycomponent.error-state`                                                                                                                        | `product.feature.consistent-error-states`                       | `product`     | `realizes`   | many-to-many | medium   |
| `ux.librarycomponent.satisfies.motivation.requirement`         | `ux.librarycomponent.error-state`                                                                                                                        | `motivation.requirement.wcag-21-aa-compliance`                  | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.librarycomponent.satisfies.motivation.requirement`         | `ux.librarycomponent.still-writing`                                                                                                                      | `motivation.requirement.writing-in-progress-shows-before-apply` | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.uxapplication.aggregates.application.applicationcomponent` | `ux.uxapplication.embedded-architecture-viewer`                                                                                                          | `application.applicationcomponent.embedded-viewer-spa`          | `application` | `aggregates` | many-to-many | medium   |
| `ux.uxspec.satisfies.motivation.requirement`                   | `ux.uxspec.architecture-exploration-spec`                                                                                                                | `motivation.requirement.viewer-covers-every-spec-layer`         | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.architecture-view`                                                                                                                              | `product.feature.c4-architecture-diagrams`                      | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.architecture-view`                                                                                                                              | `product.feature.c4-changeset-overlay`                          | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.architecture-view`                                                                                                                              | `product.feature.c4-deployment-diagram`                         | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.architecture-view`                                                                                                                              | `product.feature.c4-diagram-export`                             | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.architecture-view`                                                                                                                              | `product.feature.c4-overlay-change-counts`                      | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.architecture-view`                                                                                                                              | `product.feature.c4-plan-vs-as-built`                           | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.architecture-view`                                                                                                                              | `product.feature.links-by-element-id`                           | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.references.business.businessobject`                   | `ux.view.architecture-view`                                                                                                                              | `business.businessobject.architecture-model`                    | `business`    | `references` | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.architecture-view`                                                                                                                              | `motivation.requirement.architecture-reads-as-c4-diagrams`      | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.architecture-view`                                                                                                                              | `motivation.requirement.changesets-read-as-architecture-change` | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.architecture-view`                                                                                                                              | `motivation.requirement.diagrams-travel-outside-the-viewer`     | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.architecture-view`                                                                                                                              | `motivation.requirement.plan-outcome-reads-as-architecture`     | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.architecture-view`                                                                                                                              | `motivation.requirement.wcag-21-aa-compliance`                  | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.serves.business.businessrole`                         | `ux.view.architecture-view`                                                                                                                              | `business.businessrole.architecture-reviewer`                   | `business`    | `serves`     | many-to-many | medium   |
| `ux.view.serves.business.businessrole`                         | `ux.view.architecture-view`                                                                                                                              | `business.businessrole.model-author`                            | `business`    | `serves`     | many-to-many | medium   |
| `ux.view.supports.motivation.goal`                             | `ux.view.architecture-view`                                                                                                                              | `motivation.goal.visualize-multi-layer-architecture-models`     | `motivation`  | `supports`   | many-to-many | medium   |
| `ux.view.depends-on.technology.systemsoftware`                 | `ux.view.changesets-view`                                                                                                                                | `technology.systemsoftware.heimdall-ui`                         | `technology`  | `depends-on` | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.changesets-view`                                                                                                                                | `product.feature.changeset-inbox`                               | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.changesets-view`                                                                                                                                | `product.feature.per-change-review`                             | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.changesets-view`                                                                                                                                | `product.feature.tier1-mode-and-routing`                        | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.changesets-view`                                                                                                                                | `product.feature.tier1-warming-progress`                        | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.references.business.businessobject`                   | `ux.view.changesets-view`                                                                                                                                | `business.businessobject.changeset`                             | `business`    | `references` | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.changesets-view`                                                                                                                                | `motivation.requirement.each-review-change-reads-on-its-own`    | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.changesets-view`                                                                                                                                | `motivation.requirement.wcag-21-aa-compliance`                  | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.serves.business.businessrole`                         | `ux.view.changesets-view`                                                                                                                                | `business.businessrole.architecture-reviewer`                   | `business`    | `serves`     | many-to-many | medium   |
| `ux.view.supports.motivation.goal`                             | `ux.view.changesets-view`                                                                                                                                | `motivation.goal.enable-real-time-collaboration`                | `motivation`  | `supports`   | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.checkout-picker-view`                                                                                                                           | `motivation.requirement.open-the-checkout-a-link-names`         | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.dr-bot-chat-drawer`                                                                                                                             | `product.feature.dr-bot-chat-drawer`                            | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.serves.business.businessrole`                         | `ux.view.dr-bot-chat-drawer`                                                                                                                             | `business.businessrole.model-author`                            | `business`    | `serves`     | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.inspector-drawer`                                                                                                                               | `product.feature.cross-layer-follow`                            | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.inspector-drawer`                                                                                                                               | `product.feature.element-annotations`                           | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.references.business.businessobject`                   | `ux.view.inspector-drawer`                                                                                                                               | `business.businessobject.annotation`                            | `business`    | `references` | many-to-many | medium   |
| `ux.view.depends-on.technology.systemsoftware`                 | `ux.view.model-view`                                                                                                                                     | `technology.systemsoftware.heimdall-ui`                         | `technology`  | `depends-on` | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.model-view`                                                                                                                                     | `product.feature.model-graph-view`                              | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.model-view`                                                                                                                                     | `product.feature.model-view-by-type`                            | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.references.business.businessobject`                   | `ux.view.model-view`                                                                                                                                     | `business.businessobject.architecture-model`                    | `business`    | `references` | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.model-view`                                                                                                                                     | `motivation.requirement.wcag-21-aa-compliance`                  | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.serves.business.businessrole`                         | `ux.view.model-view`                                                                                                                                     | `business.businessrole.architecture-reviewer`                   | `business`    | `serves`     | many-to-many | medium   |
| `ux.view.supports.motivation.goal`                             | `ux.view.model-view`                                                                                                                                     | `motivation.goal.visualize-multi-layer-architecture-models`     | `motivation`  | `supports`   | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.schema-view`                                                                                                                                    | `product.feature.schema-graph-view`                             | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.references.business.businessobject`                   | `ux.view.schema-view`                                                                                                                                    | `business.businessobject.architecture-model`                    | `business`    | `references` | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.schema-view`                                                                                                                                    | `motivation.requirement.wcag-21-aa-compliance`                  | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.realizes.product.feature`                             | `ux.view.topbar-search`                                                                                                                                  | `product.feature.topbar-search`                                 | `product`     | `realizes`   | many-to-many | medium   |
| `ux.view.references.business.businessobject`                   | `ux.view.topbar-search`                                                                                                                                  | `business.businessobject.architecture-model`                    | `business`    | `references` | many-to-many | medium   |
| `ux.view.satisfies.motivation.requirement`                     | `ux.view.topbar-search`                                                                                                                                  | `motivation.requirement.wcag-21-aa-compliance`                  | `motivation`  | `satisfies`  | many-to-many | medium   |
| `ux.view.serves.business.businessrole`                         | `ux.view.topbar-search`                                                                                                                                  | `business.businessrole.architecture-reviewer`                   | `business`    | `serves`     | many-to-many | medium   |
| `ux.view.serves.business.businessrole`                         | `ux.view.topbar-search`                                                                                                                                  | `business.businessrole.model-author`                            | `business`    | `serves`     | many-to-many | medium   |
| `ux.view.supports.motivation.goal`                             | `ux.view.topbar-search`                                                                                                                                  | `motivation.goal.ensure-accessible-architecture-views`          | `motivation`  | `supports`   | many-to-many | medium   |

## Element Reference

### Checkout Unavailable Error {#checkout-unavailable-error}

**ID**: `ux.errorconfig.checkout-unavailable-error`

**Type**: `errorconfig`

What the shell shows instead of the views when the route's checkout can't be served: 404 (an unknown project or checkout, or one whose folder is gone), a checkout.removed event, or server.stopping. Names the project and checkout, says why, and offers the checkout picker.

#### Relationships

| Type        | Related Element                         | Predicate | Direction |
| ----------- | --------------------------------------- | --------- | --------- |
| inter-layer | `navigation.route.checkout-shell-route` | `uses`    | inbound   |

### App Shell {#app-shell}

**ID**: `ux.librarycomponent.app-shell`

**Type**: `librarycomponent`

The viewer's four-pane frame: topbar, sidebar nav tree, the active view's canvas (with its inspector), the DrBot chat drawer and the status bar. The Architecture view's canvas takes the canvas pane like the Model, Schema and Changesets views, with no inspector column. Mounts the live model/changeset/annotation refetch hooks.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | layout |

#### Relationships

| Type        | Related Element                                                                                                                  | Predicate  | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.accessibility-axe-wcag-2-1-aa-page-view-mode-view-name-view-page-mode-tone-canvas-zero-serious-80c4c060` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.accessibility-axe-wcag-2-1-aa-view-name-view-tone-canvas-no-serious-critical-violations-except-f5cdbb26` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-connection-dot-reports-connected`                                                                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-favicon-is-linked-and-served-no-favicon-ico-404`                                                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-nav-rail-shows-the-4-sections-and-when-model-is-expanded-12-layers-with-api-counts`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-statusbar-shows-the-rel-count-and-the-cli-version-the-rail-the-spec-version`                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-the-light-dark-segmented-control-toggles-body-dark-canvas-and-flips-a-canvas-color`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-topbar-nav-rail-and-statusbar-are-present-and-sized-54-244-28`                                     | `tests`    | inbound   |
| intra-layer | `ux.librarycomponent.left-rail`                                                                                                  | `composes` | outbound  |
| intra-layer | `ux.librarycomponent.status-bar`                                                                                                 | `composes` | outbound  |
| intra-layer | `ux.librarycomponent.topbar`                                                                                                     | `composes` | outbound  |

### Change Link Card {#change-link-card}

**ID**: `ux.librarycomponent.change-link-card`

**Type**: `librarycomponent`

A link change in the inspector as source card → predicate → target card, after the Model view's EdgeInspector (Heimdall GraphEdgeInspector): each card shows layer swatch, type, name, description and NEW or 'in the model'; the predicate shows its meaning (PredicateTooltip). The raw source::predicate::target id folds under Identifier.

#### Attributes

| Name | Value   |
| ---- | ------- |
| type | display |

### Change Neighbourhood {#change-neighbourhood}

**ID**: `ux.librarycomponent.change-neighbourhood`

**Type**: `librarycomponent`

Compact layer lanes in the change inspector: the selected element (or both ends of a link) and its reach at the inspector's Follow depth, each lane's elements wrapping (a GraphCanvas lanes graph is one row per layer and unreadable at inspector width). The focused element is amber, elements this changeset adds are dashed, other changed ones carry the Impact op outline, elements past the direct links are faded; an element with a change opens it, and Open in Impact focuses the same element there.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | chart |

### Commit Progress Bar {#commit-progress-bar}

**ID**: `ux.librarycomponent.commit-progress-bar`

**Type**: `librarycomponent`

ui/CommitProgressBar.tsx: a Heimdall ProgressBar for a commit in flight. Determinate ("Applying 340 of 1,200 changes · saving", role=progressbar with aria-valuenow/max) once the server reports progress; indeterminate ("Applying 1,200 changes…", an animated fill, no valuenow, still when reduced motion is asked) before the first report or on an older dr CLI. A visually hidden polite live region announces at intervals. Used by the changeset review summary card while Apply runs, and in compact form by the status bar for a commit the CLI or DrBot started.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                  | Predicate  | Direction |
| ----------- | -------------------------------- | ---------- | --------- |
| intra-layer | `ux.librarycomponent.status-bar` | `composes` | inbound   |

### Drift Notice {#drift-notice}

**ID**: `ux.librarycomponent.drift-notice`

**Type**: `librarycomponent`

How a changeset's base drift reads in the Changesets view: the 'Base changed since this was staged' badge (inbox card, canvas header, inspector) for a plan whose drift blocks a commit, the summary card's note before Apply (the server will likely refuse the commit; ask DrBot to restage; the viewer can't land it anyway, the commit route takes no force; Apply stays enabled), and the inspector overview's drift section (message, the staged changes the base now overlaps, a note when the changeset was re-baselined, per-layer base change counts, a cut list said as cut with Show more to read the next page). Content-free drift is a quiet note, unknown says it couldn't be checked, a verification record or settled changeset only shows the server's message. The overlap list also serves the applied card, which shows what landing did about drift.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                                                                                                                                 | Predicate | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-badges-a-drifted-plan-in-the-canvas-header-and-the-inspector`                                 | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-explains-the-drift-on-the-summary-card-and-in-the-confirm-dialog-leaving-apply-to-the-person` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-shows-no-drift-badge-on-a-verification-record-or-on-content-free-drift`                       | `tests`   | inbound   |

### Error Boundary {#error-boundary}

**ID**: `ux.librarycomponent.error-boundary`

**Type**: `librarycomponent`

React error boundary that wraps the changeset review panel, the change inspector and the Tier 1 panel so a bad payload degrades locally instead of blanking the viewer.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                                                                                   | Predicate | Direction |
| ----------- | ------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.error-boundary-gets-a-fresh-try-when-its-key-changes`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.error-boundary-renders-its-children-when-nothing-throws`                  | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.error-boundary-shows-what-failed-in-place-and-keeps-the-rest-of-the-view` | `tests`   | inbound   |

### Error State {#error-state}

**ID**: `ux.librarycomponent.error-state`

**Type**: `librarycomponent`

ui/ErrorState.tsx: the one layout for an error the viewer shows: title and lead (what happened), advice, actions (the way back), and the id or address asked for in a copyable code box. A page variant on a canvas card over the shell, a region variant inside a canvas; a role=alert region.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                                | Predicate   | Direction |
| ----------- | ---------------------------------------------- | ----------- | --------- |
| inter-layer | `product.feature.consistent-error-states`      | `realizes`  | outbound  |
| inter-layer | `motivation.requirement.wcag-21-aa-compliance` | `satisfies` | outbound  |

### Left Rail {#left-rail}

**ID**: `ux.librarycomponent.left-rail`

**Type**: `librarycomponent`

The shell's left navigation column: the view switch (Model, Schema, Changesets) above the 3-level nav tree. Its footer reads SPEC \{version\} from the spec manifest (useSpec), or — when the server sends none.

#### Attributes

| Name | Value      |
| ---- | ---------- |
| type | navigation |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-keep-their-versions-and-counts-through-a-background-refetch-no-bb756a30`  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-keeps-for-a-health-that-sends-no-cli-version-once-it-has-bff08bac`        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-say-until-api-spec-api-model-and-health-answer-then-the-real-9b7042f4`    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-show-and-model-unavailable-when-their-first-reads-fail-never-0`           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-footer-shows-the-spec-manifests-version-and-the-cli-version-health-reports`                             | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-footer-shows-when-the-server-sends-no-spec-or-cli-version`                                              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.status-bar-a-commit-started-elsewhere-628-shows-the-progress-the-cli-or-dr-bot-reports-for-a-commit-cfa0a99f` | `tests`    | inbound   |
| intra-layer | `ux.librarycomponent.app-shell`                                                                                                       | `composes` | inbound   |
| intra-layer | `ux.librarycomponent.nav-tree`                                                                                                        | `composes` | outbound  |

### Load Status {#load-status}

**ID**: `ux.librarycomponent.load-status`

**Type**: `librarycomponent`

`ui/LoadStatus.tsx`: the one line a region shows while its first read is pending ("Loading…", a polite role="status" live region whose text is set after mount so it is announced) or after it failed (the read's error, role="alert"). Used by the nav tree, the canvas and its page view in place of their empty hints.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                | Predicate  | Direction |
| ----------- | ------------------------------ | ---------- | --------- |
| intra-layer | `ux.librarycomponent.nav-tree` | `composes` | inbound   |

### Markdown Text {#markdown-text}

**ID**: `ux.librarycomponent.markdown-text`

**Type**: `librarycomponent`

Shared renderer for untrusted model prose: node page descriptions and changeset descriptions (#588). Wraps Heimdall's ChatMarkdownContent (react-markdown + GFM, no raw HTML, unsafe URLs stripped) in canvas-token page typography so plain text reads as a paragraph. A foldable variant shows a long text folded behind a Show more / Show less button (aria-expanded); an inline excerpt variant renders only the first paragraph, as inline text (code spans, emphasis, links as plain text), never a list or heading, for a card.

#### Attributes

| Name | Value   |
| ---- | ------- |
| type | display |

#### Relationships

| Type        | Related Element                                                                                                                     | Predicate | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.description-excerpt-reads-plain-text-unchanged-single-newlines-folded`                                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.description-excerpt-takes-only-the-first-paragraph-and-drops-list-and-heading-markup`                       | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.foldable-markdown-text-folds-a-long-text-behind-show-more-and-toggles-it-with-aria-expanded`                | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.foldable-markdown-text-shows-a-short-text-whole-with-no-button`                                             | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.inline-tokens-leaves-snake-case-and-lone-asterisks-as-text`                                                 | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.inline-tokens-splits-code-spans-strong-emphasis-and-keeps-only-a-link-text`                                 | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.markdown-excerpt-never-renders-raw-html-or-a-list-or-heading-block`                                         | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.markdown-excerpt-reads-a-plain-text-description-as-before-and-renders-nothing-for-none`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.markdown-excerpt-renders-the-first-paragraph-inline-code-spans-and-emphasis-links-as-plain-text`            | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.markdown-text-never-turns-raw-html-in-the-text-into-markup`                                                 | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.markdown-text-reads-plain-text-as-one-paragraph-as-before`                                                  | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.markdown-text-renders-headings-lists-code-and-links-shows-raw-html-as-text-and-plain-text-as-one-paragraph` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.markdown-text-renders-nothing-for-empty-or-whitespace-only-text`                                            | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.markdown-text-strips-a-javascript-link-target`                                                              | `tests`   | inbound   |

### Model Card Node {#model-card-node}

**ID**: `ux.librarycomponent.model-card-node`

**Type**: `librarycomponent`

Card presentation of a model element on the graph canvas (the default Display), with domain swatch and type; selects through selectFromCanvas.

#### Attributes

| Name | Value   |
| ---- | ------- |
| type | display |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.model-card-node-connection-counts-caps-enumeration-at-5-and-shows-a-overflow-indicator-beyond-that`           | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.model-card-node-connection-counts-enumerates-some-5-inter-layer-connections-with-no-overflow-78c270b8`        | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.model-card-node-connection-counts-renders-0-inter-layer-connections-with-no-cross-links-section`              | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.model-card-node-connection-counts-renders-with-no-card-data-at-all-defaults-to-zero-counts-no-cross-ec32c80f` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.model-card-node-kind-badge-node-type-tooltip-phase-5-renders-the-plain-kind-badge-no-tooltip-when-3c8225f1`   | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.model-card-node-kind-badge-node-type-tooltip-phase-5-shows-the-node-type-tooltip-on-hover-of-the-08af4dba`    | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.model-card-node-selection-accessibility-parity-with-the-pill-graph-node-clicking-the-card-calls-on-3d529f5a`  | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.model-card-node-selection-accessibility-parity-with-the-pill-graph-node-has-no-role-tab-index-when-e65d7473`  | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.model-card-node-selection-accessibility-parity-with-the-pill-graph-node-is-a-keyboard-focusable-e717918e`     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.model-card-node-selection-accessibility-parity-with-the-pill-graph-node-reflects-selected-state-via-191c1f99` | `tests`   | inbound   |

### Nav Tree {#nav-tree}

**ID**: `ux.librarycomponent.nav-tree`

**Type**: `librarycomponent`

Sidebar navigation, built on Heimdall's Sidebar: an accordion of Architecture / Model / Schema / Changesets sections. Architecture lists the C4 levels (Context, Containers) and, under Containers, each container with its components nested as the C4 model nests them; a row opens that diagram scope. Model, Schema and Changesets each have the spec's layers (in the order the spec gives). A layer's label selects it and toggles it; its chevron only opens or closes it. A Model layer opens onto its node types (count, A–Z, collapsed), each holding its elements (A–Z); a Schema layer lists its node types; Changesets groups the changesets under Open (staged, expanded) and Closed (applied / discarded, collapsed), each with its count, an empty group hidden. The Sidebar highlights one row: the deepest visible one holding the selection. Opening a type group or a changeset group is local tree state and pushes no history. Reveals the current selection, opening its type group or changeset group and scrolling it into view after any navigation, including a deep link whose element rows only appear once the model or changesets load. First load and failed reads are status rows.

#### Attributes

| Name | Value      |
| ---- | ---------- |
| type | navigation |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-the-architecture-section-of-the-nav-tree-opens-the-diagrams`                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-architecture-section-counts-the-diagrams-on-the-section-row`                                         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-architecture-section-lists-the-c4-diagrams-and-opens-one-from-its-row`                               | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-changeset-groups-keeps-the-purpose-in-a-rows-accessible-name`                                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-changeset-groups-open-starts-expanded-and-closed-collapsed-each-with-its-count`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-changeset-groups-shows-the-empty-hint-and-no-groups-with-no-changesets-at-all`                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-changeset-leaf-selects-it-and-switches-to-the-6d6cf0ee`         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-layer-row-sets-layer-id-selects-no-node`                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-leaf-under-a-different-layer-switches-to-that-layer`            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-model-leaf-navigates-to-that-element-with-full-c1acae56`        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-a-schema-leaf-navigates-to-that-node-type-with-full-5867a3be`     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-clicks-drive-the-ui-store-clicking-the-schema-section-switches-the-view-to-spec`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-keeps-its-counts-through-a-background-refetch-no-flash-back-to-loading`                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-says-a-failed-model-read-once-per-section-as-plain-text-never-as-an-alert`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-says-loading-once-per-section-however-many-of-its-layers-are-open`                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-says-loading-with-no-counts-until-the-reads-answer-then-shows-the-real-counts`            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-shows-a-failed-first-changesets-read-as-an-error-never-no-changesets`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-shows-no-architecture-or-containers-count-until-the-model-and-spec-answer`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-model-layers-each-model-layer-row-shows-its-live-element-count`                                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-model-layers-expands-a-layer-to-reveal-its-element-leaves`                                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-model-layers-expands-the-model-section-into-12-layer-rows`                                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-reveals-the-selection-scrolls-to-a-deep-linked-leaf-once-the-model-loads-not-just-its-layer`         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-schema-counts-differ-from-model-collapses-sibling-sections-on-a-url-driven-view-change-and-6c119aef` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-schema-counts-differ-from-model-opens-one-section-at-a-time-and-reports-it-with-aria-89a421e8`       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-schema-counts-differ-from-model-schema-layer-counts-come-from-spec-node-types-data-model-9b436e7e`   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-sections-renders-all-four-sections-architecture-model-schema-changesets`                             | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-sections-shows-the-specs-layer-count-on-the-model-section-and-the-live-changeset-count-on-5de3bf67`  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-type-groups-a-layer-opens-onto-collapsed-groups-and-a-group-opens-without-history`                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-type-groups-a-selection-made-elsewhere-opens-its-group-and-reveals-its-row`                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-type-groups-a-type-with-a-single-element-still-gets-its-own-group`                                   | `tests`    | inbound   |
| intra-layer | `ux.librarycomponent.left-rail`                                                                                                       | `composes` | inbound   |
| intra-layer | `ux.librarycomponent.load-status`                                                                                                     | `composes` | outbound  |

### Neighborhood Graph View {#neighborhood-graph-view}

**ID**: `ux.librarycomponent.neighborhood-graph-view`

**Type**: `librarycomponent`

Small graph of an element's or node type's direct neighbourhood on the page view.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | chart |

#### Relationships

| Type        | Related Element                                                                                                                    | Predicate | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.neighborhood-graph-view-incoming-and-outgoing-edges-renders-edges-in-both-directions-correctly`            | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.neighborhood-graph-view-navigation-on-neighbor-click-does-not-navigate-when-clicking-the-center-node`      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.neighborhood-graph-view-navigation-on-neighbor-click-does-not-navigate-when-node-id-not-found`             | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.neighborhood-graph-view-navigation-on-neighbor-click-navigates-to-a-neighbor-element-in-model-view`        | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.neighborhood-graph-view-navigation-on-neighbor-click-navigates-to-a-neighbor-spec-node-in-spec-view`       | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.neighborhood-graph-view-rendering-behavior-renders-an-empty-state-when-neighborhood-is-empty`              | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.neighborhood-graph-view-rendering-behavior-renders-the-graph-container-when-neighborhood-has-nodes`        | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.neighborhood-graph-view-styling-and-accessibility-keeps-the-graph-in-normal-flow-inside-a-box-no-d897e125` | `tests`   | inbound   |

### Node Type Badge {#node-type-badge}

**ID**: `ux.librarycomponent.node-type-badge`

**Type**: `librarycomponent`

Small badge naming an element's node type, used in inspector and page headers.

#### Attributes

| Name | Value   |
| ---- | ------- |
| type | display |

#### Relationships

| Type        | Related Element                                                                                                        | Predicate | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.node-type-badge-renders-the-trigger-unwrapped-no-tooltip-when-the-type-is-unknown-to-the-spec` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.node-type-badge-renders-the-trigger-unwrapped-when-spec-is-undefined`                          | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.node-type-badge-wraps-the-trigger-in-a-node-type-tooltip-resolved-from-the-spec`               | `tests`   | inbound   |

### Node Type Tooltip {#node-type-tooltip}

**ID**: `ux.librarycomponent.node-type-tooltip`

**Type**: `librarycomponent`

Hover card for a node type: its definition and the connections the spec allows.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                                                                                                           | Predicate | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.node-type-tooltip-caps-the-connection-list-and-folds-the-remainder-into-a-n-more-row`             | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.node-type-tooltip-enumerates-connections-up-to-the-cap-with-no-overflow-indicator-when-within-it` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.node-type-tooltip-renders-the-specifier-title-and-description`                                    | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.node-type-tooltip-shows-an-empty-state-message-when-a-direction-has-no-connection-types`          | `tests`   | inbound   |

### Pill Node {#pill-node}

**ID**: `ux.librarycomponent.pill-node`

**Type**: `librarycomponent`

Compact pill presentation of a graph node: the Pill display mode and inter-layer (foreign) neighbours, which navigate to their home layer on click.

#### Attributes

| Name | Value   |
| ---- | ------- |
| type | display |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.pill-node-kind-label-node-type-tooltip-renders-no-kind-label-at-all-when-kind-is-omitted`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.pill-node-kind-label-node-type-tooltip-renders-the-plain-kind-label-no-tooltip-when-spec-is-not-444f17d5`     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.pill-node-kind-label-node-type-tooltip-shows-the-node-type-tooltip-on-hover-using-kind-as-the-type-03cdd7bb`  | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.pill-node-kind-label-node-type-tooltip-shows-the-node-type-tooltip-using-an-explicit-type-id-7954ff92`        | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.pill-node-selection-accessibility-parity-with-the-default-graph-node-clicking-the-node-calls-on-0ee0ccc9`     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.pill-node-selection-accessibility-parity-with-the-default-graph-node-has-no-role-tab-index-when-on-48439e30`  | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.pill-node-selection-accessibility-parity-with-the-default-graph-node-is-a-keyboard-focusable-button-19db9652` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.pill-node-selection-accessibility-parity-with-the-default-graph-node-reflects-selected-state-via-14e2c308`    | `tests`   | inbound   |

### Predicate Tooltip {#predicate-tooltip}

**ID**: `ux.librarycomponent.predicate-tooltip`

**Type**: `librarycomponent`

Explains a relationship predicate on hover after a 3s dwell (immediately on keyboard focus), in the inspector, page tables and edge inspector.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.predicate-tooltip-falls-back-to-a-generic-message-for-an-unrecognized-predicate`                              | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-tooltip-hover-delay-never-opens-if-the-pointer-leaves-before-the-delay`                             | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-tooltip-hover-delay-waits-3s-of-hover-before-opening-so-it-does-not-compete-with-clicking-f19f6762` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-tooltip-renders-the-predicate-name-its-known-definition-and-the-type-diagram`                       | `tests`   | inbound   |

### Review Parts {#review-parts}

**ID**: `ux.librarycomponent.review-parts`

**Type**: `librarycomponent`

Shared review pieces: the change chip (with glyph), the decision pill, the origin badge, the layer swatch and the link chain chip (\[source\] —predicate→ \[target\], dashed when an end is added here).

#### Attributes

| Name | Value   |
| ---- | ------- |
| type | display |

### Rich Tooltip {#rich-tooltip}

**ID**: `ux.librarycomponent.rich-tooltip`

**Type**: `librarycomponent`

The viewer's own positioned tooltip card (TooltipCard): tries all four sides, tracks its anchor through pan and zoom, and stops swallowing clicks when it has to overlap its trigger.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.compute-tooltip-position-clamps-left-within-the-viewport-margin-near-the-left-edge`                           | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.compute-tooltip-position-clamps-left-within-the-viewport-margin-near-the-right-edge`                          | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.compute-tooltip-position-does-not-flag-overlaps-anchor-for-a-normal-placement`                                | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.compute-tooltip-position-falls-back-to-a-perpendicular-side-when-neither-top-nor-bottom-fits`                 | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.compute-tooltip-position-flags-overlaps-anchor-when-no-side-fits-and-clamping-covers-the-trigger`             | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.compute-tooltip-position-flips-to-bottom-when-top-has-no-room`                                                | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.compute-tooltip-position-flips-to-top-when-bottom-has-no-room`                                                | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.compute-tooltip-position-places-the-card-above-the-anchor-for-the-preferred-top-placement-when-it-c2af8640`   | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-closes-on-escape-without-stealing-focus-from-the-trigger`                | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-is-not-rendered-until-triggered`                                         | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-keeps-the-triggers-own-aria-describedby-and-restores-it-on-1142ca9b`     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-opens-immediately-on-focus-and-closes-immediately-on-blur`               | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-opens-on-hover-after-the-open-delay-and-closes-after-the-close-2b314c59` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-puts-aria-describedby-on-the-wrapper-when-the-trigger-has-8abe8ea6`      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-stays-open-while-the-pointer-moves-into-the-card-itself`                 | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.rich-tooltip-show-hide-accessibility-wires-aria-describedby-on-the-focusable-trigger-not-the-371d848e`        | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.tooltip-card-anchor-tracking-hides-when-its-anchor-disappears-and-shows-again-when-it-comes-back`             | `tests`   | inbound   |

### Status Bar {#status-bar}

**ID**: `ux.librarycomponent.status-bar`

**Type**: `librarycomponent`

The shell's bottom status bar (Heimdall Statusbar): connection, model and selection status. Its right side reads cli \{version\}, the version GET /health reports as cliVersion, or — when the server doesn't send one (never /health's API version). While a changeset commit started outside this tab (the CLI, MCP or DrBot) reports changeset.commit.progress, it shows a compact progress item for it.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-keep-their-versions-and-counts-through-a-background-refetch-no-bb756a30`  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-keeps-for-a-health-that-sends-no-cli-version-once-it-has-bff08bac`        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-say-until-api-spec-api-model-and-health-answer-then-the-real-9b7042f4`    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-show-and-model-unavailable-when-their-first-reads-fail-never-0`           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-footer-shows-the-spec-manifests-version-and-the-cli-version-health-reports`                             | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-footer-shows-when-the-server-sends-no-spec-or-cli-version`                                              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.shell-statusbar-shows-the-rel-count-and-the-cli-version-the-rail-the-spec-version`                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.status-bar-a-commit-started-elsewhere-628-shows-the-progress-the-cli-or-dr-bot-reports-for-a-commit-cfa0a99f` | `tests`    | inbound   |
| intra-layer | `ux.librarycomponent.app-shell`                                                                                                       | `composes` | inbound   |
| intra-layer | `ux.librarycomponent.commit-progress-bar`                                                                                             | `composes` | outbound  |

### Still Writing {#still-writing}

**ID**: `ux.librarycomponent.still-writing`

**Type**: `librarycomponent`

The 'still writing' signal on a staged changeset: a pulsing chip on the canvas header, a note on the summary card with a 'Check again' control that re-reads the detail, and the same note in the Apply confirmation, whose button then reads 'Apply anyway'. Warns, never blocks. Motion stops under reduced-motion.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | feedback |

#### Relationships

| Type        | Related Element                                                                                            | Predicate   | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------- | ----------- | --------- |
| inter-layer | `testing.testcasesketch.review-says-nothing-about-writing-when-the-server-reports-none`                    | `tests`     | inbound   |
| inter-layer | `testing.testcasesketch.review-still-writing-re-reads-on-check-again-and-clears-when-the-evidence-is-gone` | `tests`     | inbound   |
| inter-layer | `testing.testcasesketch.review-still-writing-warns-without-holding-apply`                                  | `tests`     | inbound   |
| inter-layer | `motivation.requirement.writing-in-progress-shows-before-apply`                                            | `satisfies` | outbound  |

### Topbar {#topbar}

**ID**: `ux.librarycomponent.topbar`

**Type**: `librarycomponent`

The shell's top bar: title, the project and checkout switcher, the element and node-type search box, connection state, light/dark canvas toggle and the DrBot drawer toggle.

#### Attributes

| Name | Value      |
| ---- | ---------- |
| type | navigation |

#### Relationships

| Type        | Related Element                 | Predicate  | Direction |
| ----------- | ------------------------------- | ---------- | --------- |
| intra-layer | `ux.librarycomponent.app-shell` | `composes` | inbound   |

### Data Loading Pattern {#data-loading-pattern}

**ID**: `ux.statepattern.data-loading-pattern`

**Type**: `statepattern`

Standard data-loading state pattern used across all views; states: idle → loading → loaded/error; with optional retry action on error state. Only the FIRST load counts as loading (#636): while a read has no data and hasn't failed, a region says "Loading…" (role="status") and shows no counts; data with zero items shows the empty hint; a failed first read shows the error, never "empty". A background refetch keeps the data shown (no flash back to Loading). Implemented by `data/loadState.ts` and `ui/LoadStatus.tsx`.

#### Attributes

| Name     | Value        |
| -------- | ------------ |
| category | data-loading |

### Annotations Section {#annotations-section}

**ID**: `ux.subview.annotations-section`

**Type**: `subview`

Annotation threads on the selected element in the inspector: create, edit, resolve, delete and reply, refreshed live from the server's annotation.\* broadcasts. An annotation staged in a changeset is marked as landing with the plan, and its edits and replies stay in that changeset.

#### Attributes

| Name  | Value       |
| ----- | ----------- |
| title | Annotations |

#### Relationships

| Type        | Related Element                                                                                                         | Predicate  | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.annotations-create-edit-reply-resolve-delete-an-annotation`                                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.annotations-section-add-adds-an-annotation-via-post-and-it-appears-in-the-list`                 | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.annotations-section-delete-deletes-via-a-confirm-dialog-delete-and-removes-the-annotation`      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.annotations-section-edit-edits-an-annotation-via-patch-and-the-new-content-renders`             | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.annotations-section-list-empty-state-lists-the-seeded-annotations-for-the-element-with-a-count` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.annotations-section-list-empty-state-shows-the-empty-state-for-an-element-with-no-annotations`  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.annotations-section-replies-lazily-loads-posts-a-reply-via-the-disclosure`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.annotations-section-resolve-resolves-an-open-annotation-via-patch-and-shows-the-resolved-chip`  | `tests`    | inbound   |
| intra-layer | `ux.view.inspector-drawer`                                                                                              | `composes` | inbound   |

### C4 Changeset Bar {#c4-changeset-bar}

**ID**: `ux.subview.c4-changeset-bar`

**Type**: `subview`

The Architecture view's changeset overlay bar under the breadcrumb: a changeset picker (staged first, then applied), its name and purpose, a drift badge when commit is blocked, a tally, the number of changes in the drawn scope ("37 changes in Web App, each counted once", matching the "N changes inside" chip that led there), the legend and Clear.

#### Relationships

| Type        | Related Element             | Predicate  | Direction |
| ----------- | --------------------------- | ---------- | --------- |
| intra-layer | `ux.view.architecture-view` | `composes` | inbound   |

### C4 Diagram {#c4-diagram}

**ID**: `ux.subview.c4-diagram`

**Type**: `subview`

Architecture view, the diagram area: the scope's boundary, a card per person, system, container or component, and labelled arrows between them, with pan, zoom and fit. With an overlaid changeset, op marks on cards and arrows; with a plan + as-built pair, verdict marks instead (glyph and line style, never colour alone).

#### Attributes

| Name  | Value      |
| ----- | ---------- |
| title | C4 Diagram |

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------- | --------- |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-applied-changeset-shown-reverted-opens-no-model-view-link-from-a-box-whose-c399f26f`    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-drawing-draws-no-boundary-on-a-context-diagram`                                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-drawing-draws-the-boundary-a-card-per-element-and-a-labelled-edge-per-relationship`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-drawing-marks-the-selected-card-and-the-arrows-that-touch-it`                                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-drawing-selects-a-card-on-click-clears-it-on-a-second-click-and-opens-one-from-its-parts-0c452f03` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-keyboard-clears-the-selection-with-escape`                                                         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-keyboard-keeps-the-cards-to-one-tab-stop`                                                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-keyboard-moves-between-cards-with-the-arrow-keys-and-drills-in-with-enter`                         | `tests`    | inbound   |
| intra-layer | `ux.view.architecture-view`                                                                                                          | `composes` | inbound   |

### C4 Export Menu {#c4-export-menu}

**ID**: `ux.subview.c4-export-menu`

**Type**: `subview`

The Architecture view's Export control in the page header: a menu of SVG, PNG, Structurizr DSL and PlantUML, keyboard operable, each item a download named `&lt;level&gt;-&lt;scope&gt;.&lt;ext&gt;`; disabled until the diagram is laid out, with a status message after a download.

#### Relationships

| Type        | Related Element                                                                       | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.c4-export-menu-downloads-each-format-named-after-the-diagram` | `tests`    | inbound   |
| intra-layer | `ux.view.architecture-view`                                                           | `composes` | inbound   |

### C4 Plan Comparison Bar {#c4-plan-comparison-bar}

**ID**: `ux.subview.c4-plan-comparison-bar`

**Type**: `subview`

The Architecture view's bar for a plan + as-built pair (`?changeset=` + `?built=`): the plan and as-built names with a picker for the as-built (the plan's verification records first, then any as-built or reconcile changeset), the overall verdict, a tally per verdict, the legend, what the diagrams leave out, Review in Changesets and Clear. With an older dr CLI it says the server can't compare and how to upgrade.

#### Relationships

| Type        | Related Element                                                                         | Predicate  | Direction |
| ----------- | --------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.c4-plan-comparison-bar-tallies-verdicts-and-cards-carry-glyphs` | `tests`    | inbound   |
| intra-layer | `ux.view.architecture-view`                                                             | `composes` | inbound   |

### Change Inspector Panel {#change-inspector-panel}

**ID**: `ux.subview.change-inspector-panel`

**Type**: `subview`

The Changesets view's inspector with one change selected: layer band, labelled change and decision, link card, neighbourhood, links with direction, source reference.

#### Attributes

| Name  | Value  |
| ----- | ------ |
| title | Change |

#### Relationships

| Type        | Related Element           | Predicate  | Direction |
| ----------- | ------------------------- | ---------- | --------- |
| intra-layer | `ux.view.changesets-view` | `composes` | inbound   |

### Changeset Annotations {#changeset-annotations}

**ID**: `ux.subview.changeset-annotations`

**Type**: `subview`

The annotations staged in the open changeset, on any element (the plan's changes or not), with a note of how many land with the plan; a row opens the change on its element.

#### Relationships

| Type        | Related Element           | Predicate  | Direction |
| ----------- | ------------------------- | ---------- | --------- |
| intra-layer | `ux.view.changesets-view` | `composes` | inbound   |

### Changeset Impact Tab {#changeset-impact-tab}

**ID**: `ux.subview.changeset-impact-tab`

**Type**: `subview`

The Changesets view's Impact tab: layer lanes of what the changed elements reach, with Find, Show, Follow, filter facets, grouped large lanes and a focus breadcrumb.

#### Relationships

| Type        | Related Element           | Predicate  | Direction |
| ----------- | ------------------------- | ---------- | --------- |
| intra-layer | `ux.view.changesets-view` | `composes` | inbound   |

### Changeset Inbox {#changeset-inbox}

**ID**: `ux.subview.changeset-inbox`

**Type**: `subview`

The Changesets view with no changeset open: changesets sorted by purpose and what they need (waiting on you or on DrBot, ready to land as built, verification records paired with their plan), then the history with each one's purpose. A recorded changeset (a verification record whose plan landed) sits in the history with a neutral 'recorded' chip, how many changes were built, and a link to the plan it verifies; it is not flagged as needing anything.

#### Attributes

| Name  | Value |
| ----- | ----- |
| title | Inbox |

#### Relationships

| Type        | Related Element                                                                                                                  | Predicate  | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.changeset-inbox-badges-a-drifted-plan-on-its-card-and-not-a-record-or-content-free-drift`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inbox-files-a-recorded-changeset-under-history-with-its-plan`                                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inbox-keeps-a-verification-record-out-of-waiting-on-you-and-pairs-it-with-its-plan`            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inbox-lists-an-upgrade-record-under-its-own-heading-never-under-waiting-on-you`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inbox-shows-a-newer-dr-clis-drifted-plan-which-lands-over-its-overlaps-with-an-amber-cabd893f` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inbox-shows-a-one-paragraph-inline-excerpt-of-a-markdown-description-on-the-card`              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inbox-shows-each-changesets-purpose-in-the-history`                                            | `tests`    | inbound   |
| intra-layer | `ux.view.changesets-view`                                                                                                        | `composes` | inbound   |

### Changeset Inspector {#changeset-inspector}

**ID**: `ux.subview.changeset-inspector`

**Type**: `subview`

The Changesets view's right pane: status, the drift badge and base-drift section (what the base changed under the changeset), blast radius, the annotations staged in the changeset, added/modified/deleted counts, and Apply / Discard (behind confirmation) for a staged changeset.

#### Attributes

| Name  | Value               |
| ----- | ------------------- |
| title | Changeset inspector |

#### Relationships

| Type        | Related Element                                                                                                                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.changeset-canvas-purpose-leads-a-verification-record-with-the-plan-it-verifies-and-what-extraction-read`                         | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.changeset-canvas-purpose-says-a-changeset-is-gone-when-the-server-no-longer-has-it`                                              | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inspector-blast-radius-keeps-its-scrolling-body-reachable-by-keyboard`                                                 | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inspector-blast-radius-summarizes-what-the-changeset-reaches-outside-itself-per-layer`                                 | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inspector-stat-tiles-status-pill-shows-additions-modifications-deletions-stat-tiles-from-fb524050`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inspector-stat-tiles-status-pill-shows-the-committed-status-label`                                                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-badges-gives-the-same-details-in-the-change-inspector`                                                                    | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-badges-leaves-the-inspector-section-out-for-a-change-without-an-origin`                                                   | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-badges-marks-who-decided-each-change-and-nothing-on-a-change-without-an-origin`                                           | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-badges-shows-a-tier-0-rule-on-hover`                                                                                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-badges-shows-the-model-probabilities-rule-upstream-and-confirmation-on-hover`                                             | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-and-the-since-your-review-section-counts-only-the-changes-the-filter-shows-and-says-6ce4e8a2`                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-is-not-offered-and-no-badge-shows-when-no-change-carries-an-origin`                                                | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-keeps-in-bulk-only-the-routine-changes-the-filter-shows`                                                           | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-narrows-the-list-to-one-decider-and-back`                                                                          | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-offers-each-decider-with-its-count-and-no-origin`                                                                  | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-robustness-a-click-in-the-tooltip-card-does-not-select-or-deselect-the-row`                                               | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-robustness-cuts-a-long-unknown-decider-name-short-in-the-badge`                                                           | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.origin-robustness-renders-a-hand-edited-origin-with-fields-of-the-wrong-type-keeping-only-what-is-dec2784c`                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-a-blocked-delete-clearing-and-a-blocker-that-appears-later-clears-a-verdict-with-clear-bfa5296a`                          | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-a-blocked-delete-clearing-and-a-blocker-that-appears-later-puts-a-kept-delete-back-to-needs-f38a0f1b`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-a-delete-still-in-use-groups-it-under-blocked-deletes-and-resolves-it-by-deleting-the-links-f143583c`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-a-delete-still-in-use-holds-apply-while-the-blocked-delete-is-undecided`                                                  | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-a-settled-changeset-shows-each-change-of-a-discarded-changeset-as-not-applied`                                            | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-a-settled-changeset-shows-each-change-of-an-applied-changeset-as-landed-not-as-needing-a-1501a795`                        | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-an-older-dr-cli-no-review-api-falls-back-to-this-browser-when-put-review-is-missing-404-no-1b316742`                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-an-older-dr-cli-no-review-api-keeps-verdicts-in-this-browser-hides-drop-and-applies-without-3e32c29d`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-applies-with-changes-undecided-says-how-many-land-as-kept-and-drops-nothing-it-wasnt-told-to`                       | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-discards-after-confirmation`                                                                                        | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-lists-what-lands-and-what-is-left-out-then-commits-with-the-drop-list`                                              | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-names-the-links-a-refused-delete-still-has-422-blockers`                                                            | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-says-nothing-was-written-when-the-model-drifted-409`                                                                | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-shows-the-servers-reason-for-any-other-refusal`                                                                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-waits-on-dr-bot-while-a-change-is-asked-about`                                                                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-ask-dr-bot-doesnt-post-a-comment-on-an-element-this-changeset-adds-and-says-so`                                           | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-ask-dr-bot-posts-the-note-as-a-comment-on-a-model-element-and-reports-a-failed-post`                                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-finds-an-element-in-impact-and-focuses-it-with-enter`                                 | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-heads-an-added-elements-inspector-with-its-layer-acc002c5`                            | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-keeps-the-routine-updates-in-bulk`                                                    | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-labels-the-columns-and-the-two-chip-shapes-and-draws-a-aab3c51b`                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-opens-a-change-from-the-list-in-the-inspector`                                        | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-opens-the-element-in-impact-from-its-neighbourhood`                                   | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-records-keep-from-the-inspector-and-flips-the-row`                                    | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-rolls-the-verdict-back-and-says-why-when-the-server-6b8c52a0`                         | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-says-when-an-element-has-no-source-reference-instead-of-20ca3a62`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-sends-the-note-with-a-drop-and-warns-what-a-dropped-add-cab1e232`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-shows-a-link-change-as-a-card-source-predicate-target`                                | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-summarises-what-needs-a-decision-and-offers-apply-with-the-undecided-landing-as-kept` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-badges-a-drifted-plan-in-the-canvas-header-and-the-inspector`                                          | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-explains-the-drift-on-the-summary-card-and-in-the-confirm-dialog-leaving-apply-to-the-person`          | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-keeps-apply-and-the-409-backstop-on-an-older-dr-cli-without-drift`                                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-lists-what-the-base-changed-under-the-changeset-in-the-inspector-overview`                             | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-on-a-newer-dr-cli-says-a-drifted-plan-lands-over-its-overlaps-and-lists-0ad439f4`                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-on-a-newer-dr-cli-words-a-drifted-plan-with-no-listed-overlaps-bcda36e2`                               | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-says-plainly-when-drift-could-not-be-checked-without-holding-apply`                                    | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-shows-no-drift-badge-on-a-verification-record-or-on-content-free-drift`                                | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-reads-the-rest-of-the-base-84aea15c`                       | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-says-a-changeset-was-re-c3e5e294`                          | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-says-it-for-content-free-77239ea4`                         | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-says-so-when-the-next-page-6a4ccb45`                       | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-shows-nothing-about-drift-3434d880`                        | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-detail-re-baselined-paged-base-changes-landed-over-drift-shows-what-landing-did-about-3bdd6f01`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-progress-while-apply-commits-drops-the-stopped-bar-once-a-decision-changes-after-a-refusal`                               | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-progress-while-apply-commits-is-indeterminate-until-the-server-reports-then-fills-with-the-6367e235`                      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-progress-while-apply-commits-shows-a-refusal-inline-after-the-progress-it-got-to`                                         | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-purpose-and-actions-explains-a-refused-commit-of-a-verification-record-inline-not-as-drift`                               | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-purpose-and-actions-keeps-apply-and-discard-on-an-older-dr-cli-that-sends-no-actions`                                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-purpose-and-actions-offers-a-verification-record-discard-but-no-apply`                                                    | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-purpose-and-actions-offers-an-upgrade-record-discard-but-no-apply-and-says-what-to-do-with-it`                            | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-put-ordering-and-rollback-on-a-refused-put-restores-only-the-verdict-keeping-a-refetch-that-f02fdd5f`                     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-put-ordering-and-rollback-serialises-back-to-back-puts-in-order-and-keeps-both-verdicts`                                  | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-since-your-last-review-opens-on-what-dr-bot-changed-revised-new-and-withdrawn`                                            | `tests`   | inbound   |

### Changeset Review List {#changeset-review-list}

**ID**: `ux.subview.changeset-review-list`

**Type**: `subview`

The Changesets view's Review tab: labelled columns, change chips, decision pills and link chains. A recorded changeset opens as a record of what was built (neutral 'recorded' chip, 'what was built' legend, Discard only). A staged one that something is still writing to shows the still-writing chip and note on the summary card. After Apply the applied result shows as soon as the commit response says committed, not when the refetch of the changeset catches up.

#### Attributes

| Name  | Value  |
| ----- | ------ |
| title | Review |

#### Relationships

| Type        | Related Element                                                                                                                                          | Predicate  | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.review-a-delete-still-in-use-holds-apply-while-the-blocked-delete-is-undecided`                                                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-applies-with-changes-undecided-says-how-many-land-as-kept-and-drops-nothing-it-wasnt-told-to`                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-names-the-bulk-keep-by-whats-decided-all-the-other-n-or-37bc6707`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-deciding-changes-dr-cli-with-review-summarises-what-needs-a-decision-and-offers-apply-with-the-undecided-landing-as-kept` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-explains-the-drift-on-the-summary-card-and-in-the-confirm-dialog-leaving-apply-to-the-person`          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-keeps-apply-and-the-409-backstop-on-an-older-dr-cli-without-drift`                                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-says-plainly-when-drift-could-not-be-checked-without-holding-apply`                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-purpose-and-actions-explains-a-refused-commit-of-a-verification-record-inline-not-as-drift`                               | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-purpose-and-actions-keeps-apply-and-discard-on-an-older-dr-cli-that-sends-no-actions`                                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-purpose-and-actions-offers-a-verification-record-discard-but-no-apply`                                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-recorded-shows-a-record-of-what-was-built-with-discard-only`                                                              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.review-shows-the-applied-result-from-the-commit-response-not-from-the-refetch`                                                   | `tests`    | inbound   |
| intra-layer | `ux.view.changesets-view`                                                                                                                                | `composes` | inbound   |

### Checkout Switcher {#checkout-switcher}

**ID**: `ux.subview.checkout-switcher`

**Type**: `subview`

In the topbar: the current project and checkout as two Heimdall Selects, listing the farm's projects and the chosen project's checkouts; switching opens the same view in the other checkout without a new link.

#### Relationships

| Type        | Related Element             | Predicate  | Direction |
| ----------- | --------------------------- | ---------- | --------- |
| intra-layer | `ux.view.architecture-view` | `composes` | inbound   |
| intra-layer | `ux.view.changesets-view`   | `composes` | inbound   |
| intra-layer | `ux.view.model-view`        | `composes` | inbound   |
| intra-layer | `ux.view.schema-view`       | `composes` | inbound   |

### Deployment Canvas {#deployment-canvas}

**ID**: `ux.subview.deployment-canvas`

**Type**: `subview`

The Architecture view's Deployment level: an environment selector, the nested compound diagram on Heimdall's GraphCanvas (cards and group header strips share one Tab stop; arrow keys move to the nearest card or group, Enter or Space selects), a details drawer, export, and the unavailable, error and empty states.

#### Relationships

| Type        | Related Element             | Predicate  | Direction |
| ----------- | --------------------------- | ---------- | --------- |
| intra-layer | `ux.view.architecture-view` | `composes` | inbound   |

### Edge Inspector {#edge-inspector}

**ID**: `ux.subview.edge-inspector`

**Type**: `subview`

Inspector content for a selected relationship edge: its predicate (with the predicate tooltip), source and target, and their layers.

#### Attributes

| Name  | Value          |
| ----- | -------------- |
| title | Edge inspector |

#### Relationships

| Type        | Related Element            | Predicate  | Direction |
| ----------- | -------------------------- | ---------- | --------- |
| intra-layer | `ux.view.inspector-drawer` | `composes` | inbound   |

### Hive by Type {#hive-by-type}

**ID**: `ux.subview.hive-by-type`

**Type**: `subview`

Model view, View = Hive by type: one axis per node type, busiest elements farthest out, links as curves; offered only for layers with 3 or more types.

#### Relationships

| Type        | Related Element                                                                                | Predicate  | Direction |
| ----------- | ---------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.model-view-control-switches-between-graph-lanes-and-hive-and-persists` | `tests`    | inbound   |
| intra-layer | `ux.view.model-view`                                                                           | `composes` | inbound   |

### Lanes by Type {#lanes-by-type}

**ID**: `ux.subview.lanes-by-type`

**Type**: `subview`

Model view, View = Lanes by type: one lane per node type in the selected DR layer, titled with the plural type name and count; selection shared with the Inspector drawer.

#### Relationships

| Type        | Related Element                                                                                | Predicate  | Direction |
| ----------- | ---------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.model-view-control-switches-between-graph-lanes-and-hive-and-persists` | `tests`    | inbound   |
| intra-layer | `ux.view.model-view`                                                                           | `composes` | inbound   |

### Page View {#page-view}

**ID**: `ux.subview.page-view`

**Type**: `subview`

The page mode of the Model and Schema views (#/model/page): a layer, node type or element as a detail page with tables and a neighbourhood graph.

#### Attributes

| Name  | Value |
| ----- | ----- |
| title | Page  |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.node-page-accessibility-axe-wcag-2-1-aa-view-name-node-page-tone-canvas-no-serious-critical-123b5d26`         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.node-page-e2e-navigation-graph-clicking-a-neighbor-in-the-connections-graph-navigates-to-that-78810ff7`       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.node-page-e2e-navigation-graph-model-node-page-graph-and-table-rows-are-navigable-and-styled`                 | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.node-page-e2e-navigation-graph-navigating-from-layer-page-link-into-node-page-continues-to-work`              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.node-page-e2e-navigation-graph-node-page-without-connections-graph-empty-neighborhood-doesnt-crash`           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.node-page-e2e-navigation-graph-schema-node-page-graph-and-table-rows-are-navigable-and-styled`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.node-page-e2e-navigation-graph-sidebar-click-model-element-node-page-renders-with-neighborhood-graph`         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.node-page-e2e-navigation-graph-sidebar-click-schema-node-type-node-page-renders-with-neighborhood-288eddb3`   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.node-page-graph-table-row-click-flow-from-sidebar-node-page-neighborhood-click-neighbor-page-back-5a8a652e`   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.node-page-graph-table-row-click-flow-table-row-navigation-from-node-page-opens-target-node-page`              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-accessible-structure-tables-expose-aria-table-row-columnheader-cell-roles-for-header-to-2286fcf9`   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-accessible-structure-wraps-the-breadcrumb-in-a-labeled-nav-landmark`                                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-breadcrumb-navigation-clicking-a-layer-crumb-calls-set-view-select-layer`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-breadcrumb-navigation-clicking-a-section-crumb-calls-set-view`                                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-breadcrumb-navigation-the-current-terminal-crumb-has-no-target-and-renders-as-plain-text-e07a5fed`  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-cross-view-navigation-from-node-types-edge-predicates-a-rows-remaining-plain-cell-still-5272f0b7`   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-cross-view-navigation-from-node-types-edge-predicates-clicking-a-node-type-cell-navigates-46d00779` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-cross-view-navigation-from-node-types-edge-predicates-clicking-a-predicate-cell-backed-by-09004ddc` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-cross-view-navigation-from-node-types-edge-predicates-the-highlight-from-a-predicate-95568654`      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-description-section-593-shows-a-layer-summary-as-plain-text-above-the-description`                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-description-section-593-shows-no-description-section-when-there-is-no-description`                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-node-type-predicate-cell-tooltips-a-cell-without-tooltip-metadata-renders-as-plain-non-aa6c2af9`    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-node-type-predicate-cell-tooltips-a-node-type-cell-triggers-the-rich-node-type-tooltip-on-af1188a9` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-node-type-predicate-cell-tooltips-a-predicate-cell-triggers-the-rich-predicate-tooltip-on-88492b13` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-shows-the-description-above-the-facts-as-markdown-and-leaves-it-out-of-the-facts-grid`              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-table-row-navigation-a-row-without-a-target-renders-as-plain-text-not-an-interactive-row`           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-table-row-navigation-clicking-a-node-type-cell-calls-navigate-to-spec-node-using-its-own-5450ce17`  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.page-view-table-row-navigation-clicking-a-rows-fallback-cell-calls-navigate-to-element-using-the-7ea3282d`    | `tests`    | inbound   |
| intra-layer | `ux.view.model-view`                                                                                                                  | `composes` | inbound   |
| intra-layer | `ux.view.schema-view`                                                                                                                 | `composes` | inbound   |

### Relationships With Tooltips {#relationships-with-tooltips}

**ID**: `ux.subview.relationships-with-tooltips`

**Type**: `subview`

The inspector's Outgoing / Incoming relationship rows and the Followed across layers section (Follow control, reach strip, followed rows with hop badges), with predicate tooltips and click-to-navigate.

#### Attributes

| Name  | Value         |
| ----- | ------------- |
| title | Relationships |

#### Relationships

| Type        | Related Element            | Predicate  | Direction |
| ----------- | -------------------------- | ---------- | --------- |
| intra-layer | `ux.view.inspector-drawer` | `composes` | inbound   |

### Tier1 Panel {#tier1-panel}

**ID**: `ux.subview.tier1-panel`

**Type**: `subview`

Tier 1 state and this month's spend, above the inbox history; while warming, the fill's progress; the mode (stages without the agent / suggests only) and, for OpenRouter, where card text may go.

#### Attributes

| Name  | Value  |
| ----- | ------ |
| title | Tier 1 |

#### Relationships

| Type        | Related Element                                                                                                                     | Predicate  | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `testing.testcasesketch.tier1panel-cap-edge-cases-rounds-down-like-the-cli-without-percent-used`                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-cap-edge-cases-says-the-cap-is-reached-in-its-own-words-for-a-cli-that-sends-no-reason-3f8b6dcd` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-cap-edge-cases-says-tier-1-asks-nothing-at-a-0-cap-no-bar-no-reset-date-no-red`                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-cap-edge-cases-shows-the-servers-reason-when-capped-not-its-own-words`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-cap-edge-cases-uses-the-servers-percent-used-for-the-bar-and-the-fallback-warning`               | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-folds-to-one-line-when-off-with-the-reason-and-the-enable-command-inside`                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-gives-the-reason-and-the-missing-key-without-credentials`                                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-gives-the-reason-and-the-warnings-when-misconfigured-without-a-spend-bar`                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-gives-the-servers-reason-when-capped`                                                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-malformed-bodies-render-never-crash-s`                                                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-malformed-bodies-render-never-crash-shows-the-count-and-what-is-left-when-the-body-c7614575`     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-mode-and-routing-lists-open-routers-allowed-upstreams-no-fallbacks-and-no-data-collection`       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-mode-and-routing-says-whether-tier-1-stages-without-the-agent-and-why`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-mode-and-routing-shows-no-routing-row-for-other-providers`                                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-only-reads-a-get-with-no-body`                                                                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-renders-nothing-for-a-json-body-that-is-not-a-tier-1-status`                                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-renders-nothing-on-s-from-a-dr-cli-without-api-tier1-after-one-fetch-and-no-retry`               | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-retries-a-server-error-once-before-saying-so`                                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-says-the-status-couldnt-be-read-on-a-server-error`                                               | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-says-where-each-credential-comes-from-never-more`                                                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-shows-no-warning-below-80-of-the-cap`                                                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-shows-state-provider-and-model-and-the-spend-against-the-cap-with-the-80-warning`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-sits-in-the-changesets-inbox`                                                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-warming-gives-the-servers-reason-when-the-warming-object-is-malformed`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-warming-says-the-cards-are-still-being-built-while-cards-is-null`                                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-warming-shows-the-fills-progress-time-left-and-cost-so-far`                                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.warming-words-a-duration-and-the-share-of-cards-done`                                                       | `tests`    | inbound   |
| intra-layer | `ux.view.changesets-view`                                                                                                           | `composes` | inbound   |

### Embedded Architecture Viewer {#embedded-architecture-viewer}

**ID**: `ux.uxapplication.embedded-architecture-viewer`

**Type**: `uxapplication`

The Documentation Robotics Viewer: a React app built on the Heimdall design system and served by `dr visualize`. Dark shell around a light/dark canvas with a sidebar nav tree, Architecture (C4 diagrams) / Model / Schema / Changesets views (Model and Schema in graph or page mode), an inspector drawer, and the DrBot chat drawer.

#### Attributes

| Name    | Value |
| ------- | ----- |
| channel | web   |

#### Relationships

| Type        | Related Element                                        | Predicate    | Direction |
| ----------- | ------------------------------------------------------ | ------------ | --------- |
| inter-layer | `application.applicationcomponent.embedded-viewer-spa` | `aggregates` | outbound  |
| intra-layer | `ux.uxspec.architecture-exploration-spec`              | `aggregates` | outbound  |

### Architecture Exploration Spec {#architecture-exploration-spec}

**ID**: `ux.uxspec.architecture-exploration-spec`

**Type**: `uxspec`

The viewer's main experience: browse the model and the spec layer by layer as graphs or pages, inspect elements, review changesets and their impact, and ask DrBot.

#### Relationships

| Type        | Related Element                                         | Predicate    | Direction |
| ----------- | ------------------------------------------------------- | ------------ | --------- |
| inter-layer | `motivation.requirement.viewer-covers-every-spec-layer` | `satisfies`  | outbound  |
| intra-layer | `ux.uxapplication.embedded-architecture-viewer`         | `aggregates` | inbound   |
| intra-layer | `ux.view.architecture-view`                             | `aggregates` | outbound  |
| intra-layer | `ux.view.changesets-view`                               | `aggregates` | outbound  |
| intra-layer | `ux.view.checkout-picker-view`                          | `aggregates` | outbound  |
| intra-layer | `ux.view.dr-bot-chat-drawer`                            | `aggregates` | outbound  |
| intra-layer | `ux.view.inspector-drawer`                              | `aggregates` | outbound  |
| intra-layer | `ux.view.model-view`                                    | `aggregates` | outbound  |
| intra-layer | `ux.view.schema-view`                                   | `aggregates` | outbound  |
| intra-layer | `ux.view.topbar-search`                                 | `aggregates` | outbound  |

### Apply Review {#apply-review}

**ID**: `ux.view.apply-review`

**Type**: `view`

Apply confirmation (what lands, what's left out, links deleted with their elements, how many undecided changes land as kept, and a still-writing note when something is writing to the changeset, whose button then reads 'Apply anyway') and the applied result, landed by layer, with how many changes landed without a per-change decision. A landed-by-layer row keeps the layer name and its counts apart at any inspector width.

#### Attributes

| Name     | Value  |
| -------- | ------ |
| routable | false  |
| type     | dialog |

#### Relationships

| Type        | Related Element                                                                                                                    | Predicate | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `application.applicationservice.changeset-review-model`                                                                            | `serves`  | inbound   |
| inter-layer | `application.applicationservice.layer-domain-palette`                                                                              | `serves`  | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-applies-with-changes-undecided-says-how-many-land-as-kept-and-drops-nothing-it-wasnt-told-to` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.review-apply-re-reads-the-detail-so-the-dialog-never-shows-an-older-warning`                               | `tests`   | inbound   |

### Architecture View {#architecture-view}

**ID**: `ux.view.architecture-view`

**Type**: `view`

The model as C4 diagrams (#/architecture): a level control (Context · Containers · Components), a breadcrumb of the scope, and the diagram. Clicking a box selects it and opens its details; a box with parts drills into them. A changeset can be laid over the diagrams (`?changeset=`, from the C4 Changeset Bar's picker or the Changesets view): what it adds, removes or changes is marked on the boxes and arrows. A plan can be compared with what was built (`?changeset=` + `?built=`, from the C4 Plan Comparison Bar or a verification record in the Changesets view): each box and arrow carries the plan verification's verdict.

#### Attributes

| Name     | Value        |
| -------- | ------------ |
| routable | true         |
| title    | Architecture |
| type     | page         |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.c4-changeset-diff`                                                                                    | `serves`     | inbound   |
| inter-layer | `application.applicationservice.c4-diagram-export`                                                                                    | `serves`     | inbound   |
| inter-layer | `application.applicationservice.c4-link-resolution`                                                                                   | `serves`     | inbound   |
| inter-layer | `application.applicationservice.c4-model-transform`                                                                                   | `serves`     | inbound   |
| inter-layer | `application.applicationservice.c4-plan-comparison`                                                                                   | `serves`     | inbound   |
| inter-layer | `application.applicationservice.c4-view-scoping`                                                                                      | `serves`     | inbound   |
| inter-layer | `application.applicationservice.changeset-model-overlay`                                                                              | `serves`     | inbound   |
| inter-layer | `application.applicationservice.changeset-op-rows`                                                                                    | `serves`     | inbound   |
| inter-layer | `application.applicationservice.chat-anchor`                                                                                          | `serves`     | inbound   |
| inter-layer | `application.applicationservice.deployment-view`                                                                                      | `serves`     | inbound   |
| inter-layer | `application.applicationservice.graph-viewport-key`                                                                                   | `serves`     | inbound   |
| inter-layer | `application.applicationservice.layer-domain-palette`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.mapped-graph-client`                                                                                  | `serves`     | inbound   |
| inter-layer | `application.applicationservice.model-graph-transform`                                                                                | `serves`     | inbound   |
| inter-layer | `application.applicationservice.node-type-label`                                                                                      | `serves`     | inbound   |
| inter-layer | `application.applicationservice.plan-verification`                                                                                    | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-c4model`                                                                                          | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-model`                                                                                            | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-spec`                                                                                             | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-viewport-history`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.verdict-styles`                                                                                       | `serves`     | inbound   |
| inter-layer | `navigation.route.checkout-shell-route`                                                                                               | `maps-to`    | inbound   |
| inter-layer | `testing.testcasesketch.accessibility-axe-wcag-2-1-aa-view-name-view-tone-canvas-no-serious-critical-violations-except-f5cdbb26`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-changeset-picker-lists-staged-changesets-before-applied-ones-with-none-first-83d2275f`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-changeset-picker-selecting-a-changeset-overlays-it-a-navigation-and-keeps-the-cbf3ccc1`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-changeset-picker-still-shows-a-changeset-the-list-does-not-hold-by-its-id`                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-closes-the-details-from-their-close-button`                                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-drills-from-a-container-into-its-components-and-back`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-opens-the-details-of-a-selected-box-and-a-model-element-from-them`                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-shows-the-default-container-when-the-components-level-has-no-scope`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-switches-level-from-the-header-control`                                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-restores-level-and-scope-from-the-url-and-the-selected-box`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-selecting-a-box-pushes-a-history-entry-619-a-source-link-opens-the-9912d25c`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-the-architecture-section-of-the-nav-tree-opens-the-diagrams`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-plan-vs-as-built-passes-axe-in-light-and-dark`                                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-draws-the-removed-box-as-a-ghost-that-can-be-selected-but-not-2c0926c4` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-lets-go-of-a-selected-box-once-the-overlay-that-drew-it-is-ecf03bfc`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-lists-the-arrows-with-their-status-for-assistive-technology`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-marks-the-added-box-where-it-lands`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-marks-the-changed-box-with-an-outline-and-a-chip-and-rolls-up-eb3c2150` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-says-how-many-changes-are-inside-the-drawn-scope-the-number-65a1841e`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-says-in-the-drawer-that-a-boxs-roll-up-counts-each-change-b4d602cf`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-staged-changeset-the-bar-names-the-changeset-and-says-what-differs-with-a-eb32f079`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-menu-downloads-an-svg-named-after-the-diagram-holding-exactly-the-drawn-boxes`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-menu-downloads-each-format-named-after-the-diagram`                                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-menu-downloads-the-text-formats-and-a-2x-png`                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-menu-is-operated-from-the-keyboard-the-trigger-opens-it-and-arrows-move-between-the-items`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-menu-offers-the-four-formats-all-disabled-until-the-diagram-is-laid-out`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-menu-says-so-when-an-export-fails-and-downloads-nothing`                                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-plan-comparison-bar-tallies-verdicts-and-cards-carry-glyphs`                                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-plan-comparison-marks-every-touched-card-with-a-glyph-and-words-never-colour-alone-and-says-it-45cc0787`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-plan-comparison-rolls-the-verdicts-up-onto-the-box-that-holds-them-one-level-up`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-plan-comparison-the-bar-names-the-pair-says-the-verdict-and-tallies-it-with-a-legend`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-plan-comparison-the-drawer-lists-the-verdicts-behind-the-selected-box`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-plan-comparison-with-a-dr-cli-that-has-no-verification-route-says-so-and-draws-the-plan-without-a13fb022`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-keyboard-moves-between-cards-with-the-arrow-keys-and-drills-in-with-enter`                          | `tests`      | inbound   |
| inter-layer | `product.feature.c4-architecture-diagrams`                                                                                            | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-changeset-overlay`                                                                                                | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-deployment-diagram`                                                                                               | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-diagram-export`                                                                                                   | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-overlay-change-counts`                                                                                            | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-plan-vs-as-built`                                                                                                 | `realizes`   | outbound  |
| inter-layer | `product.feature.links-by-element-id`                                                                                                 | `realizes`   | outbound  |
| inter-layer | `business.businessobject.architecture-model`                                                                                          | `references` | outbound  |
| inter-layer | `motivation.requirement.architecture-reads-as-c4-diagrams`                                                                            | `satisfies`  | outbound  |
| inter-layer | `motivation.requirement.changesets-read-as-architecture-change`                                                                       | `satisfies`  | outbound  |
| inter-layer | `motivation.requirement.diagrams-travel-outside-the-viewer`                                                                           | `satisfies`  | outbound  |
| inter-layer | `motivation.requirement.plan-outcome-reads-as-architecture`                                                                           | `satisfies`  | outbound  |
| inter-layer | `motivation.requirement.wcag-21-aa-compliance`                                                                                        | `satisfies`  | outbound  |
| inter-layer | `business.businessrole.architecture-reviewer`                                                                                         | `serves`     | outbound  |
| inter-layer | `business.businessrole.model-author`                                                                                                  | `serves`     | outbound  |
| inter-layer | `motivation.goal.visualize-multi-layer-architecture-models`                                                                           | `supports`   | outbound  |
| intra-layer | `ux.uxspec.architecture-exploration-spec`                                                                                             | `aggregates` | inbound   |
| intra-layer | `ux.subview.c4-changeset-bar`                                                                                                         | `composes`   | outbound  |
| intra-layer | `ux.subview.c4-diagram`                                                                                                               | `composes`   | outbound  |
| intra-layer | `ux.subview.c4-export-menu`                                                                                                           | `composes`   | outbound  |
| intra-layer | `ux.subview.c4-plan-comparison-bar`                                                                                                   | `composes`   | outbound  |
| intra-layer | `ux.subview.checkout-switcher`                                                                                                        | `composes`   | outbound  |
| intra-layer | `ux.subview.deployment-canvas`                                                                                                        | `composes`   | outbound  |

### Changesets View {#changesets-view}

**ID**: `ux.view.changesets-view`

**Type**: `view`

One changeset: its change list (Changes) or its reach outside itself (Impact), with the changeset inspector and Apply / Discard for a staged changeset.

#### Attributes

| Name     | Value      |
| -------- | ---------- |
| routable | true       |
| title    | Changesets |
| type     | page       |

#### Relationships

| Type        | Related Element                                                                                                                  | Predicate    | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.changeset-purpose`                                                                               | `serves`     | inbound   |
| inter-layer | `application.applicationservice.chat-anchor`                                                                                     | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-changesets`                                                                                  | `serves`     | inbound   |
| inter-layer | `navigation.route.checkout-shell-route`                                                                                          | `maps-to`    | inbound   |
| inter-layer | `testing.testcasesketch.changeset-canvas-a-changeset-that-fails-to-load-says-why-instead-of-loading-changeset-forever-845ed2cf`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-canvas-header-op-rows-renders-a-markdown-description-and-folds-a-long-one`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-canvas-purpose-leads-a-verification-record-with-the-plan-it-verifies-and-what-extraction-read` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-canvas-purpose-says-a-changeset-is-gone-when-the-server-no-longer-has-it`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-inspector-stat-tiles-status-pill-shows-the-empty-state-when-no-changeset-is-selected`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changesets-opens-on-the-inbox-a-changeset-shows-review-rows-and-stat-tiles-matching-the-api-stats`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changesets-switching-changesets-updates-the-content`                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.review-drift-before-apply-badges-a-drifted-plan-in-the-canvas-header-and-the-inspector`                  | `tests`      | inbound   |
| inter-layer | `technology.systemsoftware.heimdall-ui`                                                                                          | `depends-on` | outbound  |
| inter-layer | `product.feature.changeset-inbox`                                                                                                | `realizes`   | outbound  |
| inter-layer | `product.feature.per-change-review`                                                                                              | `realizes`   | outbound  |
| inter-layer | `product.feature.tier1-mode-and-routing`                                                                                         | `realizes`   | outbound  |
| inter-layer | `product.feature.tier1-warming-progress`                                                                                         | `realizes`   | outbound  |
| inter-layer | `business.businessobject.changeset`                                                                                              | `references` | outbound  |
| inter-layer | `motivation.requirement.each-review-change-reads-on-its-own`                                                                     | `satisfies`  | outbound  |
| inter-layer | `motivation.requirement.wcag-21-aa-compliance`                                                                                   | `satisfies`  | outbound  |
| inter-layer | `business.businessrole.architecture-reviewer`                                                                                    | `serves`     | outbound  |
| inter-layer | `motivation.goal.enable-real-time-collaboration`                                                                                 | `supports`   | outbound  |
| intra-layer | `ux.uxspec.architecture-exploration-spec`                                                                                        | `aggregates` | inbound   |
| intra-layer | `ux.subview.change-inspector-panel`                                                                                              | `composes`   | outbound  |
| intra-layer | `ux.subview.changeset-annotations`                                                                                               | `composes`   | outbound  |
| intra-layer | `ux.subview.changeset-impact-tab`                                                                                                | `composes`   | outbound  |
| intra-layer | `ux.subview.changeset-inbox`                                                                                                     | `composes`   | outbound  |
| intra-layer | `ux.subview.changeset-review-list`                                                                                               | `composes`   | outbound  |
| intra-layer | `ux.subview.checkout-switcher`                                                                                                   | `composes`   | outbound  |
| intra-layer | `ux.subview.tier1-panel`                                                                                                         | `composes`   | outbound  |

### Checkout Picker View {#checkout-picker-view}

**ID**: `ux.view.checkout-picker-view`

**Type**: `view`

The page a bare /#/ (and any old unscoped /#/:section/:view link) opens: every project the central process serves, each with its checkouts (main checkout first, then worktrees, with branch), from GET /api/projects and GET /api/projects/\{project\}/checkouts. Choosing one opens it (an old link's section, view and search carried over). A farm with exactly one checkout opens it directly. An older dr CLI without /api/projects gets a message saying the viewer needs dr serve.

#### Attributes

| Name | Value |
| ---- | ----- |
| type | page  |

#### Relationships

| Type        | Related Element                                         | Predicate    | Direction |
| ----------- | ------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.use-projects`           | `serves`     | inbound   |
| inter-layer | `navigation.route.app-shell-sectionview-route`          | `maps-to`    | inbound   |
| inter-layer | `navigation.route.index-route`                          | `maps-to`    | inbound   |
| inter-layer | `motivation.requirement.open-the-checkout-a-link-names` | `satisfies`  | outbound  |
| intra-layer | `ux.uxspec.architecture-exploration-spec`               | `aggregates` | inbound   |

### DrBot Chat Drawer {#drbot-chat-drawer}

**ID**: `ux.view.dr-bot-chat-drawer`

**Type**: `view`

The DrBot assistant, scoped to the current selection: a floating non-modal panel under the topbar launcher that never reflows the canvas, with an opt-in docked column. Closed on a first visit; a persisted choice wins after that.

#### Attributes

| Name     | Value |
| -------- | ----- |
| routable | false |
| type     | panel |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.chat-adapter`                                                                                         | `serves`     | inbound   |
| inter-layer | `application.applicationservice.chat-anchor`                                                                                          | `serves`     | inbound   |
| inter-layer | `application.applicationservice.chat-context-builder`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.chat-panel-layout`                                                                                    | `serves`     | inbound   |
| inter-layer | `application.applicationservice.chat-service`                                                                                         | `serves`     | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-composer-scope-label-falls-back-to-layer-layer-when-only-a-layer-is-selected`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-composer-scope-label-reflects-the-selected-element-name-from-the-ui-store`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-composer-submit-clicking-a-suggestion-sends-it`                                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-composer-submit-sends-what-the-user-has-open-layer-selected-element-with-the-question`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-composer-submit-submitting-the-composer-calls-chat-service-send-message-with-the-text`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-composer-submit-surfaces-the-sdk-unavailable-error-from-the-store`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-message-rendering-via-the-adapter-renders-a-user-bubble-and-a-bot-markdown-body`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-message-rendering-via-the-adapter-renders-tool-and-thinking-blocks-from-interleaved-bot-60c713b7`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-suggestions-gating-hides-suggestions-once-the-thread-has-more-than-one-message`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-suggestions-gating-shows-suggestions-when-the-thread-is-empty-1-message`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-streamed-answer-renders-exactly-once-double-emit-regression`                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.drbot-panel-resizes-from-its-edge-and-docks-as-a-column-docks-as-a-resizable-column-that-collapses-a85a6ed4`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.drbot-panel-resizes-from-its-edge-and-docks-as-a-column`                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.drbot-panel-steps-left-of-an-open-inspector-drawer`                                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.drbot-panel-takes-the-drawers-place-when-both-dont-fit-fills-a-graph-area-under-720px`                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.drbot-panel-takes-the-drawers-place-when-both-dont-fit`                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.escape-inside-the-drbot-panel-closes-it-and-returns-focus-to-the-launcher-escape-on-the-canvas-does-de74dc86` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.escape-inside-the-drbot-panel-closes-it-and-returns-focus-to-the-launcher`                                    | `tests`      | inbound   |
| inter-layer | `product.feature.dr-bot-chat-drawer`                                                                                                  | `realizes`   | outbound  |
| inter-layer | `business.businessrole.model-author`                                                                                                  | `serves`     | outbound  |
| intra-layer | `ux.uxspec.architecture-exploration-spec`                                                                                             | `aggregates` | inbound   |

### Inspector Drawer {#inspector-drawer}

**ID**: `ux.view.inspector-drawer`

**Type**: `view`

Selection details floating over the graph; auto-hides when nothing is selected.

#### Attributes

| Name     | Value  |
| -------- | ------ |
| routable | false  |
| type     | drawer |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.layer-domain-palette`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.layered-reach`                                                                                        | `serves`     | inbound   |
| inter-layer | `application.applicationservice.model-graph-transform`                                                                                | `serves`     | inbound   |
| inter-layer | `application.applicationservice.relationship-derivation`                                                                              | `serves`     | inbound   |
| inter-layer | `application.applicationservice.spec-graph-transform`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-model`                                                                                            | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-spec`                                                                                             | `serves`     | inbound   |
| inter-layer | `testing.testcasesketch.edge-inspector-cross-view-navigation-clicking-the-destination-kind-badge-navigates-to-that-types-de9439b0`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-inspector-cross-view-navigation-clicking-the-predicate-badge-navigates-to-the-edges-source-acb06194`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-inspector-cross-view-navigation-clicking-the-source-kind-badge-navigates-to-that-types-schema-c007cb73`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-inspector-node-type-tooltips-on-source-destination-kind-badges-shows-the-destination-element-f7a73fef`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-inspector-node-type-tooltips-on-source-destination-kind-badges-shows-the-source-element-type-473a48f0`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-inspector-predicate-tooltip-on-the-edge-badge-shows-the-predicate-tooltip-with-the-known-b4883951`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-annotations-section-mounting-does-not-mount-the-annotations-section-for-a-schema-node`              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-annotations-section-mounting-does-not-mount-the-annotations-section-when-nothing-is-724ec8a2`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-annotations-section-mounting-mounts-the-annotations-section-for-a-selected-model-element`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-2-layers-adds-rows-carrying-a-2-hop-badge`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-clicking-a-followed-row-navigates-to-that-65384139`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-draws-a-reach-strip-with-one-segment-per-4502fbdc`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-gives-followed-rows-an-accessible-name-with-eb6c5f4a` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-is-not-shown-for-a-schema-node`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-lists-a-hop-2-element-with-its-1-badge-a-f56cff95`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-names-the-other-layer-on-direct-cross-layer-e7907a84` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-shows-nothing-further-across-layers-outside-97d7340f` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-followed-across-layers-heimdall-ui-0-10-reach-switching-follow-to-direct-empties-the-305d2dd2`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-kind-badge-cross-view-navigation-clicking-the-kind-badge-navigates-to-the-node-types-b00e3fe9`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-model-element-detail-renders-outgoing-incoming-relationship-rows`                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-model-element-detail-renders-the-element-title-id-and-a-curated-properties-grid`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-model-kind-badge-node-type-tooltip-does-not-duplicate-the-plain-kind-badge-graph-cc447a60`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-model-kind-badge-node-type-tooltip-shows-the-rich-node-type-tooltip-on-hover-focus-of-the-49a8d91b` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-relationship-navigation-clicking-a-cross-layer-relationship-target-navigates-switches-5cd2039e`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-relationship-navigation-shows-the-rich-predicate-tooltip-on-hover-focus-of-relationship-40d419e9`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-stale-edge-selection-guard-clears-selected-edge-id-once-the-model-has-loaded-and-the-id-d9d8262c`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inspector-stale-edge-selection-guard-leaves-a-resolvable-selected-edge-id-untouched`                          | `tests`      | inbound   |
| inter-layer | `product.feature.cross-layer-follow`                                                                                                  | `realizes`   | outbound  |
| inter-layer | `product.feature.element-annotations`                                                                                                 | `realizes`   | outbound  |
| inter-layer | `business.businessobject.annotation`                                                                                                  | `references` | outbound  |
| intra-layer | `ux.uxspec.architecture-exploration-spec`                                                                                             | `aggregates` | inbound   |
| intra-layer | `ux.subview.annotations-section`                                                                                                      | `composes`   | outbound  |
| intra-layer | `ux.subview.edge-inspector`                                                                                                           | `composes`   | outbound  |
| intra-layer | `ux.subview.relationships-with-tooltips`                                                                                              | `composes`   | outbound  |

### Model View {#model-view}

**ID**: `ux.view.model-view`

**Type**: `view`

A layer of the model as a graph of its elements (with inter-layer neighbours), or in page mode as the layer / element record. In graph mode a View control in the page header picks Graph (the mixed graph, with Layout), Lanes by type or Hive by type; the selection opens in the Inspector drawer in every view.

#### Attributes

| Name     | Value |
| -------- | ----- |
| routable | true  |
| title    | Model |
| type     | page  |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.chat-anchor`                                                                                          | `serves`     | inbound   |
| inter-layer | `application.applicationservice.layer-domain-palette`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.load-state`                                                                                           | `serves`     | inbound   |
| inter-layer | `application.applicationservice.model-graph-transform`                                                                                | `serves`     | inbound   |
| inter-layer | `application.applicationservice.spec-graph-transform`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.structural-predicate-classifier`                                                                      | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-edge-interaction`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-hover-dwell`                                                                                      | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-spec`                                                                                             | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-viewport-history`                                                                                 | `serves`     | inbound   |
| inter-layer | `navigation.route.checkout-shell-route`                                                                                               | `maps-to`    | inbound   |
| inter-layer | `testing.testcasesketch.canvas-background-click-deselects-inspector-auto-hide-reachable-clicking-the-graph-background-cd2f7c86`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-clicking-a-card-node-selects-it-and-af7cd081`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-model-view-pill-mode-nodes-show-the-a652750f`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-renders-model-view-nodes-as-cards-by-4b53099b`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-schema-view-always-renders-the-567be1ea`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-schema-view-pill-nodes-show-the-node-8f1d1e84`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-switching-display-to-pill-re-renders-c2879f33`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-the-display-control-is-shown-in-model-18cdba76` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-a-cross-layer-relationship-1fd1c5bd`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-an-edge-predicate-selects-it-05f6330f`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-the-graph-background-clears-an-b1fc08a0`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-selecting-a-node-clears-an-edge-selection-b4f82fc6` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-empty-state-shows-the-model-empty-hint-when-no-layer-is-selected`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-in-the-schema-view-waits-on-the-spec-loading-and-no-node-type-count-until-it-a506272e`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-keeps-its-graph-and-count-through-a-background-refetch-no-flash-back-to-loading`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-says-the-model-could-not-be-loaded-when-its-first-read-fails`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-says-the-spec-could-not-be-loaded-when-the-schema-views-first-read-fails`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-shows-loading-and-no-element-count-until-the-model-answers`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-shows-loading-in-page-mode-instead-of-a-page-built-from-nothing`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-controls-flyout-keyboard-click-activation-escape-closes-the-panel-and-returns-focus-to-14b9637b` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-controls-flyout-keyboard-click-activation-the-toggle-button-itself-opens-the-panel-on-cd02a9a6`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-clicking-each-segmented-control-option-updates-the-975ca64c`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-collapses-to-a-transparent-icon-by-default-and-expands-a002a4fb`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-floats-graph-controls-over-the-graph-absolutely-28eee1a4`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-is-hidden-with-no-layer-selected-and-in-page-mode`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-keeps-display-and-node-margin-in-the-settings-flyout-with-baab0b26` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-pins-the-built-in-graph-toolbar-bottom-left-not-bottom-71aea5e1`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-puts-layout-relations-and-inter-layer-in-the-page-header-ae017541`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-stays-expanded-while-focus-moves-onto-a-control-inside-87092302`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-clicking-the-page-segment-swaps-graph-canvas-for-the-page-view-04041e08`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-layer-focus-page-mode-overrides-the-header-with-the-layer-page-data-105ec488`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-mode-persists-across-a-layer-switch-design-mode-toggle-persists-dd0eefb2`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-node-focus-page-mode-a-selected-model-element-renders-the-element-3b254150`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-page-mode-with-a-layer-selected-but-no-node-focused-shows-the-select-363158ec`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-passes-center-on-select-and-a-fullscreen-container-ref-ce9665bc`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-shows-the-edge-predicate-card-only-after-3s-of-hover-in-our-b31527f8`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-turns-center-on-select-off-for-a-click-on-a-graph-node-and-7c973b0d`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-dark-and-light-canvas-modes-both-render-foreign-nodes-correctly`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-foreign-nodes-render-with-distinct-styling-without-fading-their-66cf3649`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-foreign-nodes-respect-show-all-relations-filter-exclude-orphans-b20714d2`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-shows-the-inter-layer-toggle-only-in-model-view`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-switching-layouts-preserves-inter-layer-nodes-c8d03f6e`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-toggles-inter-layer-nodes-on-and-off`                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-toggling-inter-layer-nodes-on-and-off-updates-the-graph-composition`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-keyed-remount-on-view-layer-switch-switching-modelschema-for-one-layer-swaps-instances-for-b6ea5719`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-keyed-remount-on-view-layer-switch-switching-the-layer-swaps-the-rendered-node-set`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-model-view-by-type-594-offers-no-view-control-in-the-schema-view`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-model-view-page-header-renders-instance-model-eyebrow-layer-title-id-chip-and-element-meta`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-model-view-page-header-renders-the-selected-layer-graph-nodes`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-relations-toggle-actually-filters-rendered-edges-structural-hides-non-structural-edges-all-5d627845`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-schema-view-page-header-renders-meta-model-eyebrow-layer-schema-title-and-node-type-meta`              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-settings-flyout-hover-path-regression-it-closed-before-the-pointer-reached-it-keeps-working-509d4bba`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-settings-flyout-hover-path-regression-it-closed-before-the-pointer-reached-it-stays-open-1df0bf29`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-tooltip-anchor-rect-anchors-to-the-edges-own-predicate-label-found-by-exact-id`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-tooltip-anchor-rect-falls-back-to-the-middle-of-the-edge-line-when-there-is-no-label`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-tooltip-anchor-rect-returns-null-for-an-edge-that-is-not-rendered`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-clicking-a-cross-layer-relationship-target-switches-layer-and-selects-the-target`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-clicking-a-node-populates-the-inspector-and-highlights-it`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-control-switches-between-graph-lanes-and-hive-and-persists`                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-graph-nodes-render-with-the-layer-domain-color-data-model-swatch-2dd4bf`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-hovering-an-edge-predicate-for-3s-explains-it-beside-the-label-not-on-top-of-it`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-settings-flyout-stays-open-on-a-slow-move-from-the-gear-to-the-panel-before-and-after-91e8f948`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.schema-view-renders-node-type-nodes-and-predicate-edges-for-a-layer`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.schema-view-toggling-the-same-layer-between-model-and-schema-shows-different-content`                         | `tests`      | inbound   |
| inter-layer | `technology.systemsoftware.heimdall-ui`                                                                                               | `depends-on` | outbound  |
| inter-layer | `product.feature.model-graph-view`                                                                                                    | `realizes`   | outbound  |
| inter-layer | `product.feature.model-view-by-type`                                                                                                  | `realizes`   | outbound  |
| inter-layer | `business.businessobject.architecture-model`                                                                                          | `references` | outbound  |
| inter-layer | `motivation.requirement.wcag-21-aa-compliance`                                                                                        | `satisfies`  | outbound  |
| inter-layer | `business.businessrole.architecture-reviewer`                                                                                         | `serves`     | outbound  |
| inter-layer | `motivation.goal.visualize-multi-layer-architecture-models`                                                                           | `supports`   | outbound  |
| intra-layer | `ux.uxspec.architecture-exploration-spec`                                                                                             | `aggregates` | inbound   |
| intra-layer | `ux.subview.checkout-switcher`                                                                                                        | `composes`   | outbound  |
| intra-layer | `ux.subview.hive-by-type`                                                                                                             | `composes`   | outbound  |
| intra-layer | `ux.subview.lanes-by-type`                                                                                                            | `composes`   | outbound  |
| intra-layer | `ux.subview.page-view`                                                                                                                | `composes`   | outbound  |

### Schema View {#schema-view}

**ID**: `ux.view.schema-view`

**Type**: `view`

A layer of the spec as a graph of its node types and relationship schemas, or in page mode as the layer / spec node record.

#### Attributes

| Name     | Value  |
| -------- | ------ |
| routable | true   |
| title    | Schema |
| type     | page   |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.chat-anchor`                                                                                          | `serves`     | inbound   |
| inter-layer | `application.applicationservice.layer-domain-palette`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.load-state`                                                                                           | `serves`     | inbound   |
| inter-layer | `application.applicationservice.model-graph-transform`                                                                                | `serves`     | inbound   |
| inter-layer | `application.applicationservice.spec-graph-transform`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.structural-predicate-classifier`                                                                      | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-edge-interaction`                                                                                 | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-hover-dwell`                                                                                      | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-spec`                                                                                             | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-viewport-history`                                                                                 | `serves`     | inbound   |
| inter-layer | `navigation.route.checkout-shell-route`                                                                                               | `maps-to`    | inbound   |
| inter-layer | `testing.testcasesketch.canvas-background-click-deselects-inspector-auto-hide-reachable-clicking-the-graph-background-cd2f7c86`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-clicking-a-card-node-selects-it-and-af7cd081`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-model-view-pill-mode-nodes-show-the-a652750f`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-renders-model-view-nodes-as-cards-by-4b53099b`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-schema-view-always-renders-the-567be1ea`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-schema-view-pill-nodes-show-the-node-8f1d1e84`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-switching-display-to-pill-re-renders-c2879f33`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-card-node-presentation-default-vs-pill-display-control-the-display-control-is-shown-in-model-18cdba76` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-a-cross-layer-relationship-1fd1c5bd`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-an-edge-predicate-selects-it-05f6330f`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-clicking-the-graph-background-clears-an-b1fc08a0`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-edge-selection-highlighting-and-the-edge-inspector-selecting-a-node-clears-an-edge-selection-b4f82fc6` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-empty-state-shows-the-model-empty-hint-when-no-layer-is-selected`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-in-the-schema-view-waits-on-the-spec-loading-and-no-node-type-count-until-it-a506272e`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-keeps-its-graph-and-count-through-a-background-refetch-no-flash-back-to-loading`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-says-the-model-could-not-be-loaded-when-its-first-read-fails`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-says-the-spec-could-not-be-loaded-when-the-schema-views-first-read-fails`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-shows-loading-and-no-element-count-until-the-model-answers`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-shows-loading-in-page-mode-instead-of-a-page-built-from-nothing`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-controls-flyout-keyboard-click-activation-escape-closes-the-panel-and-returns-focus-to-14b9637b` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-controls-flyout-keyboard-click-activation-the-toggle-button-itself-opens-the-panel-on-cd02a9a6`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-clicking-each-segmented-control-option-updates-the-975ca64c`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-collapses-to-a-transparent-icon-by-default-and-expands-a002a4fb`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-floats-graph-controls-over-the-graph-absolutely-28eee1a4`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-is-hidden-with-no-layer-selected-and-in-page-mode`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-keeps-display-and-node-margin-in-the-settings-flyout-with-baab0b26` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-pins-the-built-in-graph-toolbar-bottom-left-not-bottom-71aea5e1`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-puts-layout-relations-and-inter-layer-in-the-page-header-ae017541`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-layout-display-control-strip-stays-expanded-while-focus-moves-onto-a-control-inside-87092302`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-clicking-the-page-segment-swaps-graph-canvas-for-the-page-view-04041e08`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-layer-focus-page-mode-overrides-the-header-with-the-layer-page-data-105ec488`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-mode-persists-across-a-layer-switch-design-mode-toggle-persists-dd0eefb2`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-node-focus-page-mode-a-selected-model-element-renders-the-element-3b254150`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-graph-page-mode-toggle-page-mode-with-a-layer-selected-but-no-node-focused-shows-the-select-363158ec`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-passes-center-on-select-and-a-fullscreen-container-ref-ce9665bc`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-shows-the-edge-predicate-card-only-after-3s-of-hover-in-our-b31527f8`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-heimdall-ui-0-7-0-prop-wiring-turns-center-on-select-off-for-a-click-on-a-graph-node-and-7c973b0d`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-dark-and-light-canvas-modes-both-render-foreign-nodes-correctly`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-foreign-nodes-render-with-distinct-styling-without-fading-their-66cf3649`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-foreign-nodes-respect-show-all-relations-filter-exclude-orphans-b20714d2`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-shows-the-inter-layer-toggle-only-in-model-view`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-switching-layouts-preserves-inter-layer-nodes-c8d03f6e`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-toggles-inter-layer-nodes-on-and-off`                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-inter-layer-nodes-control-toggling-inter-layer-nodes-on-and-off-updates-the-graph-composition`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-keyed-remount-on-view-layer-switch-switching-modelschema-for-one-layer-swaps-instances-for-b6ea5719`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-keyed-remount-on-view-layer-switch-switching-the-layer-swaps-the-rendered-node-set`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-model-view-by-type-594-offers-no-view-control-in-the-schema-view`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-model-view-page-header-renders-instance-model-eyebrow-layer-title-id-chip-and-element-meta`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-model-view-page-header-renders-the-selected-layer-graph-nodes`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-relations-toggle-actually-filters-rendered-edges-structural-hides-non-structural-edges-all-5d627845`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-schema-view-page-header-renders-meta-model-eyebrow-layer-schema-title-and-node-type-meta`              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-settings-flyout-hover-path-regression-it-closed-before-the-pointer-reached-it-keeps-working-509d4bba`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-settings-flyout-hover-path-regression-it-closed-before-the-pointer-reached-it-stays-open-1df0bf29`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-tooltip-anchor-rect-anchors-to-the-edges-own-predicate-label-found-by-exact-id`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-tooltip-anchor-rect-falls-back-to-the-middle-of-the-edge-line-when-there-is-no-label`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-tooltip-anchor-rect-returns-null-for-an-edge-that-is-not-rendered`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-clicking-a-cross-layer-relationship-target-switches-layer-and-selects-the-target`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-clicking-a-node-populates-the-inspector-and-highlights-it`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-graph-nodes-render-with-the-layer-domain-color-data-model-swatch-2dd4bf`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-hovering-an-edge-predicate-for-3s-explains-it-beside-the-label-not-on-top-of-it`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-view-settings-flyout-stays-open-on-a-slow-move-from-the-gear-to-the-panel-before-and-after-91e8f948`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.schema-view-renders-node-type-nodes-and-predicate-edges-for-a-layer`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.schema-view-toggling-the-same-layer-between-model-and-schema-shows-different-content`                         | `tests`      | inbound   |
| inter-layer | `product.feature.schema-graph-view`                                                                                                   | `realizes`   | outbound  |
| inter-layer | `business.businessobject.architecture-model`                                                                                          | `references` | outbound  |
| inter-layer | `motivation.requirement.wcag-21-aa-compliance`                                                                                        | `satisfies`  | outbound  |
| intra-layer | `ux.uxspec.architecture-exploration-spec`                                                                                             | `aggregates` | inbound   |
| intra-layer | `ux.subview.checkout-switcher`                                                                                                        | `composes`   | outbound  |
| intra-layer | `ux.subview.page-view`                                                                                                                | `composes`   | outbound  |

### Topbar Search {#topbar-search}

**ID**: `ux.view.topbar-search`

**Type**: `view`

The search box in the topbar and its results popup, an overlay below it listing matches grouped by layer.

#### Attributes

| Name     | Value   |
| -------- | ------- |
| routable | false   |
| type     | overlay |

#### Relationships

| Type        | Related Element                                                                                                                     | Predicate    | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `application.applicationservice.layer-domain-palette`                                                                               | `serves`     | inbound   |
| inter-layer | `application.applicationservice.search-index`                                                                                       | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-model`                                                                                          | `serves`     | inbound   |
| inter-layer | `application.applicationservice.use-spec`                                                                                           | `serves`     | inbound   |
| inter-layer | `testing.testcasesketch.accessibility-axe-wcag-2-1-aa-topbar-search-open-topbar-search-with-results-open-tone-canvas-zero-e9283739` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.topbar-search-a-chosen-element-is-revealed-inside-its-open-type-group-in-the-nav-tree`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.topbar-search-a-node-type-result-opens-it-in-the-schema-view`                                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.topbar-search-keyboard-slash-and-cmd-k-focus-it-arrows-move-aria-activedescendant-escape-closes`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.topbar-search-says-so-when-nothing-matches`                                                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.topbar-search-typing-lists-grouped-results-and-enter-on-an-element-navigates-as-a-nav-tree-leaf-does`       | `tests`      | inbound   |
| inter-layer | `product.feature.topbar-search`                                                                                                     | `realizes`   | outbound  |
| inter-layer | `business.businessobject.architecture-model`                                                                                        | `references` | outbound  |
| inter-layer | `motivation.requirement.wcag-21-aa-compliance`                                                                                      | `satisfies`  | outbound  |
| inter-layer | `business.businessrole.architecture-reviewer`                                                                                       | `serves`     | outbound  |
| inter-layer | `business.businessrole.model-author`                                                                                                | `serves`     | outbound  |
| inter-layer | `motivation.goal.ensure-accessible-architecture-views`                                                                              | `supports`   | outbound  |
| intra-layer | `ux.uxspec.architecture-exploration-spec`                                                                                           | `aggregates` | inbound   |

---

Generated: 2026-12-07T20:34:23.676Z | Model Version: 0.1.0
