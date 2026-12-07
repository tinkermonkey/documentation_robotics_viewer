# Navigation

[← Back to README](../README.md)

Application routing, navigation flows, and page structures.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 38    |
| Intra-Layer Relationships | 73    |
| Inter-Layer Relationships | 84    |
| Inbound Relationships     | 23    |
| Outbound Relationships    | 61    |

**Cross-Layer References**:

- **Upstream layers**: [Testing](./13-testing-layer-report.md)
- **Downstream layers**: [Application](./05-application-layer-report.md), [Data Model](./08-data-model-layer-report.md), [Motivation](./01-motivation-layer-report.md), [Product](./03-product-layer-report.md), [Security](./04-security-layer-report.md), [UX](./10-ux-layer-report.md)

## Intra-Layer Relationships

*This layer has >30 elements. Summary table shown instead of diagram.*

| Element                                                      | Type                   | Relationships |
| ------------------------------------------------------------ | ---------------------- | ------------- |
| `navigation.flowstep.architecture-entry-step`                | `flowstep`             | 3             |
| `navigation.flowstep.change-review-step`                     | `flowstep`             | 2             |
| `navigation.flowstep.changeset-apply-step`                   | `flowstep`             | 2             |
| `navigation.flowstep.changeset-inbox-step`                   | `flowstep`             | 3             |
| `navigation.flowstep.changeset-overlay-step`                 | `flowstep`             | 2             |
| `navigation.flowstep.checkout-choice-step`                   | `flowstep`             | 2             |
| `navigation.flowstep.checkout-link-step`                     | `flowstep`             | 2             |
| `navigation.flowstep.checkout-switch-step`                   | `flowstep`             | 2             |
| `navigation.flowstep.cli-link-step`                          | `flowstep`             | 3             |
| `navigation.flowstep.deployment-reading-step`                | `flowstep`             | 2             |
| `navigation.flowstep.diagram-export-step`                    | `flowstep`             | 2             |
| `navigation.flowstep.dr-bot-open-step`                       | `flowstep`             | 2             |
| `navigation.flowstep.dr-bot-question-step`                   | `flowstep`             | 2             |
| `navigation.flowstep.element-page-step`                      | `flowstep`             | 3             |
| `navigation.flowstep.element-selection-step`                 | `flowstep`             | 3             |
| `navigation.flowstep.impact-check-step`                      | `flowstep`             | 2             |
| `navigation.flowstep.inspector-reading-step`                 | `flowstep`             | 2             |
| `navigation.flowstep.level-drill-down-step`                  | `flowstep`             | 3             |
| `navigation.flowstep.model-entry-step`                       | `flowstep`             | 3             |
| `navigation.flowstep.picker-entry-step`                      | `flowstep`             | 2             |
| `navigation.flowstep.post-auth-model-entry-step`             | `flowstep`             | 2             |
| `navigation.flowstep.schema-lookup-step`                     | `flowstep`             | 3             |
| `navigation.flowstep.token-extraction-step`                  | `flowstep`             | 2             |
| `navigation.navigationflow.ask-dr-bot-flow`                  | `navigationflow`       | 3             |
| `navigation.navigationflow.authentication-to-model-flow`     | `navigationflow`       | 5             |
| `navigation.navigationflow.explore-the-model-flow`           | `navigationflow`       | 6             |
| `navigation.navigationflow.pick-a-checkout-flow`             | `navigationflow`       | 4             |
| `navigation.navigationflow.read-the-architecture-flow`       | `navigationflow`       | 6             |
| `navigation.navigationflow.review-a-changeset-flow`          | `navigationflow`       | 5             |
| `navigation.navigationgraph.embedded-app-navigation-graph`   | `navigationgraph`      | 4             |
| `navigation.navigationguard.authentication-guard`            | `navigationguard`      | 6             |
| `navigation.navigationtransition.cli-deep-link-transition`   | `navigationtransition` | 4             |
| `navigation.navigationtransition.layer-deep-link-transition` | `navigationtransition` | 5             |
| `navigation.navigationtransition.tab-navigation-transition`  | `navigationtransition` | 5             |
| `navigation.route.app-shell-sectionview-route`               | `route`                | 3             |
| `navigation.route.checkout-index-route`                      | `route`                | 3             |
| `navigation.route.checkout-shell-route`                      | `route`                | 29            |
| `navigation.route.index-route`                               | `route`                | 4             |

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
  navigation --> application
  navigation --> data_model
  navigation --> motivation
  navigation --> product
  navigation --> security
  navigation --> ux
  testing --> navigation
  class navigation current
```

## Inter-Layer Relationships Table

| Relationship ID                                                | Source Node                                                                                                                           | Dest Node                                                    | Dest Layer    | Predicate   | Cardinality  | Strength |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------- | ----------- | ------------ | -------- |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.architecture-entry-step`                                                                                         | `application.applicationservice.c4-link-resolution`          | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.architecture-entry-step`                                                                                         | `application.applicationservice.c4-model-transform`          | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.architecture-entry-step`                                                                                         | `application.applicationservice.use-c4model`                 | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.realizes.product.workflowstep`            | `navigation.flowstep.change-review-step`                                                                                              | `product.workflowstep.decide-each-change`                    | `product`     | `realizes`  | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.change-review-step`                                                                                              | `application.applicationservice.changeset-review-model`      | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.change-review-step`                                                                                              | `application.applicationservice.use-changeset-review`        | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.realizes.product.workflowstep`            | `navigation.flowstep.changeset-apply-step`                                                                                            | `product.workflowstep.apply-the-kept-changes`                | `product`     | `realizes`  | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.changeset-apply-step`                                                                                            | `application.applicationservice.changeset-drift`             | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.changeset-apply-step`                                                                                            | `application.applicationservice.commit-progress`             | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.realizes.product.workflowstep`            | `navigation.flowstep.changeset-inbox-step`                                                                                            | `product.workflowstep.pick-a-changeset-to-review`            | `product`     | `realizes`  | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.changeset-inbox-step`                                                                                            | `application.applicationservice.changeset-purpose`           | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.changeset-inbox-step`                                                                                            | `application.applicationservice.use-changesets`              | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.changeset-overlay-step`                                                                                          | `application.applicationservice.c4-changeset-diff`           | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.changeset-overlay-step`                                                                                          | `application.applicationservice.c4-plan-comparison`          | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.changeset-overlay-step`                                                                                          | `application.applicationservice.changeset-model-overlay`     | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.checkout-choice-step`                                                                                            | `application.applicationservice.checkout-scope`              | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.checkout-link-step`                                                                                              | `application.applicationservice.checkout-scope`              | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.checkout-switch-step`                                                                                            | `application.applicationservice.checkout-scope`              | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.checkout-switch-step`                                                                                            | `application.applicationservice.use-projects`                | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.cli-link-step`                                                                                                   | `application.applicationservice.use-changesets`              | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.cli-link-step`                                                                                                   | `application.applicationservice.use-model`                   | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.deployment-reading-step`                                                                                         | `application.applicationservice.deployment-view`             | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.diagram-export-step`                                                                                             | `application.applicationservice.c4-diagram-export`           | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.dr-bot-open-step`                                                                                                | `application.applicationservice.chat-anchor`                 | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.dr-bot-open-step`                                                                                                | `application.applicationservice.chat-panel-layout`           | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.dr-bot-question-step`                                                                                            | `application.applicationservice.chat-context-builder`        | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.dr-bot-question-step`                                                                                            | `application.applicationservice.chat-service`                | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.element-page-step`                                                                                               | `application.applicationservice.neighborhood-graph`          | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.element-page-step`                                                                                               | `application.applicationservice.page-data-builder`           | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.element-selection-step`                                                                                          | `application.applicationservice.nav-tree-groups`             | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.element-selection-step`                                                                                          | `application.applicationservice.search-index`                | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.realizes.product.workflowstep`            | `navigation.flowstep.impact-check-step`                                                                                               | `product.workflowstep.check-the-reach`                       | `product`     | `realizes`  | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.impact-check-step`                                                                                               | `application.applicationservice.changeset-impact-analysis`   | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.inspector-reading-step`                                                                                          | `application.applicationservice.layered-reach`               | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.inspector-reading-step`                                                                                          | `application.applicationservice.relationship-derivation`     | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.inspector-reading-step`                                                                                          | `application.applicationservice.use-annotations`             | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.level-drill-down-step`                                                                                           | `application.applicationservice.c4-view-scoping`             | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.model-entry-step`                                                                                                | `application.applicationservice.model-graph-transform`       | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.model-entry-step`                                                                                                | `application.applicationservice.use-model`                   | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.model-entry-step`                                                                                                | `application.applicationservice.use-spec`                    | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.picker-entry-step`                                                                                               | `application.applicationservice.use-projects`                | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.post-auth-model-entry-step`                                                                                      | `application.applicationservice.use-model`                   | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.post-auth-model-entry-step`                                                                                      | `application.applicationservice.use-spec`                    | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.schema-lookup-step`                                                                                              | `application.applicationservice.spec-graph-transform`        | `application` | `uses`      | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`      | `navigation.flowstep.schema-lookup-step`                                                                                              | `application.applicationservice.use-spec`                    | `application` | `uses`      | many-to-many | medium   |
| `navigation.navigationflow.realizes.product.userworkflow`      | `navigation.navigationflow.review-a-changeset-flow`                                                                                   | `product.userworkflow.review-a-staged-changeset`             | `product`     | `realizes`  | many-to-many | medium   |
| `navigation.navigationguard.realizes.security.securitypolicy`  | `navigation.navigationguard.authentication-guard`                                                                                     | `security.securitypolicy.bearer-token-policy`                | `security`    | `realizes`  | many-to-many | medium   |
| `navigation.navigationguard.requires.security.role`            | `navigation.navigationguard.authentication-guard`                                                                                     | `security.role.authenticated-viewer`                         | `security`    | `requires`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.app-shell-sectionview-route`                                                                                        | `ux.view.checkout-picker-view`                               | `ux`          | `maps-to`   | many-to-many | medium   |
| `navigation.route.satisfies.motivation.requirement`            | `navigation.route.checkout-index-route`                                                                                               | `motivation.requirement.open-the-checkout-a-link-names`      | `motivation`  | `satisfies` | many-to-many | medium   |
| `navigation.route.accesses.data-model.objectschema`            | `navigation.route.checkout-shell-route`                                                                                               | `data-model.objectschema.checkout-ref`                       | `data-model`  | `accesses`  | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.checkout-shell-route`                                                                                               | `ux.view.architecture-view`                                  | `ux`          | `maps-to`   | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.checkout-shell-route`                                                                                               | `ux.view.changesets-view`                                    | `ux`          | `maps-to`   | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.checkout-shell-route`                                                                                               | `ux.view.model-view`                                         | `ux`          | `maps-to`   | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.checkout-shell-route`                                                                                               | `ux.view.schema-view`                                        | `ux`          | `maps-to`   | many-to-many | medium   |
| `navigation.route.satisfies.motivation.requirement`            | `navigation.route.checkout-shell-route`                                                                                               | `motivation.requirement.keep-checkouts-apart-in-one-browser` | `motivation`  | `satisfies` | many-to-many | medium   |
| `navigation.route.satisfies.motivation.requirement`            | `navigation.route.checkout-shell-route`                                                                                               | `motivation.requirement.open-the-checkout-a-link-names`      | `motivation`  | `satisfies` | many-to-many | medium   |
| `navigation.route.uses.application.applicationservice`         | `navigation.route.checkout-shell-route`                                                                                               | `application.applicationservice.checkout-scope`              | `application` | `uses`      | many-to-many | medium   |
| `navigation.route.uses.application.applicationservice`         | `navigation.route.checkout-shell-route`                                                                                               | `application.applicationservice.history-policy`              | `application` | `uses`      | many-to-many | medium   |
| `navigation.route.uses.ux.errorconfig`                         | `navigation.route.checkout-shell-route`                                                                                               | `ux.errorconfig.checkout-unavailable-error`                  | `ux`          | `uses`      | many-to-many | medium   |
| `navigation.route.maps-to.ux.view`                             | `navigation.route.index-route`                                                                                                        | `ux.view.checkout-picker-view`                               | `ux`          | `maps-to`   | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.route`                | `testing.testcasesketch.architecture-view-c4-diagrams-restores-level-and-scope-from-the-url-and-the-selected-box`                     | `navigation.route.app-shell-sectionview-route`               | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.route`                | `testing.testcasesketch.back-steps-through-graph-moves-in-each-view`                                                                  | `navigation.route.checkout-shell-route`                      | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.checkout-links-carries-an-old-unscoped-link-through-the-picker-without-its-token`                             | `navigation.navigationtransition.cli-deep-link-transition`   | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.checkout-links-encodes-each-name-of-the-checkout-route`                                                       | `navigation.navigationtransition.cli-deep-link-transition`   | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.checkout-links-reads-the-changeset-and-element-link-forms-and-nothing-else`                                   | `navigation.navigationtransition.cli-deep-link-transition`   | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.checkout-links-takes-the-token-out-of-the-fragment-and-keeps-the-other-parameters`                            | `navigation.navigationtransition.cli-deep-link-transition`   | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-browser-history-for-navigation-back-to-a-layer-entry-with-no-selection-clears-the-a28b7f79`       | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-browser-history-for-navigation-clicking-a-neighbor-on-a-node-page-pushes-history-back-e3e75f11`   | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-browser-history-for-navigation-graph-page-mode-is-in-the-url-and-in-history`                      | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-browser-history-for-navigation-switching-layers-pushes-history-back-returns-to-the-80219442`      | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-graph-viewport-history-a-settled-zoom-writes-vp-without-pushing-and-a-reload-restores-aff5cf38`   | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-graph-viewport-history-back-after-a-same-layer-navigation-restores-the-earlier-viewport-b6941f6f` | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-graph-viewport-history-back-to-a-previous-layer-restores-the-viewport-it-was-left-at`             | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-graph-viewport-history-back-to-an-entry-recorded-under-another-layout-drops-its-vp-d41cbb9f`      | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-graph-viewport-history-clicking-a-node-in-the-graph-selects-it-without-re-centering-the-197e4f4e` | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-left-panel-selections-reloading-a-deep-linked-layeredge-url-restores-that-edge-selection`         | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-left-panel-selections-reloading-a-deep-linked-layernode-url-restores-that-selection`              | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-left-panel-selections-selecting-a-changeset-updates-the-url-with-changeset`                       | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-left-panel-selections-selecting-a-layer-in-the-nav-tree-updates-the-url-with-layer`               | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-left-panel-selections-selecting-a-node-after-an-edge-clears-edge-from-the-url-mutually-ff344372`  | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-left-panel-selections-selecting-a-node-in-the-nav-tree-updates-the-url-with-layernode-a360c923`   | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-left-panel-selections-selecting-an-edge-on-the-model-graph-updates-the-url-with-edge-16ac9848`    | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |
| `testing.testcasesketch.tests.navigation.navigationtransition` | `testing.testcasesketch.url-routing-left-panel-selections-switching-views-pushes-history-selecting-within-a-view-replaces-it`         | `navigation.navigationtransition.layer-deep-link-transition` | `navigation`  | `tests`     | many-to-many | medium   |

## Element Reference

### Architecture Entry Step {#architecture-entry-step}

**ID**: `navigation.flowstep.architecture-entry-step`

**Type**: `flowstep`

First step: the Architecture section (architecture/diagram) opens at the System Context level, the model read through the dr CLI's c4 mapping; a dr architecture link (?level, ?scope, ?node by model element id) is resolved to the box it names.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 1                    |

#### Relationships

| Type        | Related Element                                             | Predicate      | Direction |
| ----------- | ----------------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.c4-link-resolution`         | `uses`         | outbound  |
| inter-layer | `application.applicationservice.c4-model-transform`         | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-c4model`                | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                     | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationtransition.tab-navigation-transition` | `triggers`     | outbound  |
| intra-layer | `navigation.navigationflow.read-the-architecture-flow`      | `composes`     | inbound   |

### Change Review Step {#change-review-step}

**ID**: `navigation.flowstep.change-review-step`

**Type**: `flowstep`

Second step: each change is read on its own (before and after, its links, who made it) and kept, dropped or asked about; decisions are stored by the server (PUT /api/changesets/\{id\}/review) or, without it, in the browser (localStorage).

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 2                    |

#### Relationships

| Type        | Related Element                                         | Predicate      | Direction |
| ----------- | ------------------------------------------------------- | -------------- | --------- |
| inter-layer | `product.workflowstep.decide-each-change`               | `realizes`     | outbound  |
| inter-layer | `application.applicationservice.changeset-review-model` | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-changeset-review`   | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                 | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.review-a-changeset-flow`     | `composes`     | inbound   |

### Changeset Apply Step {#changeset-apply-step}

**ID**: `navigation.flowstep.changeset-apply-step`

**Type**: `flowstep`

Fourth step: the Apply review lists what lands and what is left out, with drift against the model and overlaps; confirming commits the kept changes (POST /api/changesets/\{id\}/commit) and shows the commit's progress.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 4                    |

#### Relationships

| Type        | Related Element                                     | Predicate      | Direction |
| ----------- | --------------------------------------------------- | -------------- | --------- |
| inter-layer | `product.workflowstep.apply-the-kept-changes`       | `realizes`     | outbound  |
| inter-layer | `application.applicationservice.changeset-drift`    | `uses`         | outbound  |
| inter-layer | `application.applicationservice.commit-progress`    | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`             | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.review-a-changeset-flow` | `composes`     | inbound   |

### Changeset Inbox Step {#changeset-inbox-step}

**ID**: `navigation.flowstep.changeset-inbox-step`

**Type**: `flowstep`

First step: the Changesets view (changesets/list) lists the open and closed changesets by purpose, with their origin, drift and the reviewer's local progress; one is opened (changesets/&lt;id&gt;, the same page a dr CLI link opens).

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 1                    |

#### Relationships

| Type        | Related Element                                             | Predicate      | Direction |
| ----------- | ----------------------------------------------------------- | -------------- | --------- |
| inter-layer | `product.workflowstep.pick-a-changeset-to-review`           | `realizes`     | outbound  |
| inter-layer | `application.applicationservice.changeset-purpose`          | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-changesets`             | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                     | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationtransition.tab-navigation-transition` | `triggers`     | outbound  |
| intra-layer | `navigation.navigationflow.review-a-changeset-flow`         | `composes`     | inbound   |

### Changeset Overlay Step {#changeset-overlay-step}

**ID**: `navigation.flowstep.changeset-overlay-step`

**Type**: `flowstep`

Fourth step: a changeset is laid over the diagrams (the picker, or Open in Architecture on a changeset), marking what it adds, changes and removes; with an as-built changeset it compares plan and as-built (?changeset, ?built).

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 4                    |

#### Relationships

| Type        | Related Element                                          | Predicate      | Direction |
| ----------- | -------------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.c4-changeset-diff`       | `uses`         | outbound  |
| inter-layer | `application.applicationservice.c4-plan-comparison`      | `uses`         | outbound  |
| inter-layer | `application.applicationservice.changeset-model-overlay` | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                  | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.read-the-architecture-flow`   | `composes`     | inbound   |

### Checkout Choice Step {#checkout-choice-step}

**ID**: `navigation.flowstep.checkout-choice-step`

**Type**: `flowstep`

Second step: choosing a checkout opens its shell at /p/&lt;project&gt;/c/&lt;checkout&gt;/&lt;section&gt;/&lt;view&gt;, with the carried section, view and search (the Model view when none), and sets the checkout every later call is scoped to. Choosing is skipped when the farm has one checkout.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 2                    |

#### Relationships

| Type        | Related Element                                  | Predicate      | Direction |
| ----------- | ------------------------------------------------ | -------------- | --------- |
| inter-layer | `application.applicationservice.checkout-scope`  | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`          | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.pick-a-checkout-flow` | `composes`     | inbound   |

### Checkout Link Step {#checkout-link-step}

**ID**: `navigation.flowstep.checkout-link-step`

**Type**: `flowstep`

Second step: a checkout link /#/p/&lt;project&gt;/c/&lt;checkout&gt; (the dr CLI's own, with or without a trailing slash) is replaced with the checkout's Model view; the route's params set the current checkout (checkoutStore) that every API call, query key, WebSocket subscription and DrBot send is scoped to.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-index-route |
| sequence | 2                    |

#### Relationships

| Type        | Related Element                                          | Predicate      | Direction |
| ----------- | -------------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.checkout-scope`          | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-index-route`                  | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.authentication-to-model-flow` | `composes`     | inbound   |

### Checkout Switch Step {#checkout-switch-step}

**ID**: `navigation.flowstep.checkout-switch-step`

**Type**: `flowstep`

Third step, from inside the shell: the topbar's checkout switcher lists the project's checkouts (GET /api/projects/\{project\}/checkouts) and sets the hash to the one chosen, on the same section; a removed checkout or a stopping process shows the checkout-unavailable page with a way back to the picker.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 3                    |

#### Relationships

| Type        | Related Element                                  | Predicate      | Direction |
| ----------- | ------------------------------------------------ | -------------- | --------- |
| inter-layer | `application.applicationservice.checkout-scope`  | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-projects`    | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`          | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.pick-a-checkout-flow` | `composes`     | inbound   |

### CLI Link Step {#cli-link-step}

**ID**: `navigation.flowstep.cli-link-step`

**Type**: `flowstep`

Third step: the CLI's link forms on the shell route are read (routes/checkoutLinks.ts): changesets/&lt;id&gt; opens the Changesets view on that changeset, with ?element=&lt;id&gt; its change to that element selected; elements/&lt;id&gt; waits for the model, resolves the dotted id or UUID and opens the Model view on that element, or says the id is missing. The history entry is replaced, so Back never returns to the raw link.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 3                    |

#### Relationships

| Type        | Related Element                                            | Predicate      | Direction |
| ----------- | ---------------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.use-changesets`            | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-model`                 | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                    | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationtransition.cli-deep-link-transition` | `triggers`     | outbound  |
| intra-layer | `navigation.navigationflow.authentication-to-model-flow`   | `composes`     | inbound   |

### Deployment Reading Step {#deployment-reading-step}

**ID**: `navigation.flowstep.deployment-reading-step`

**Type**: `flowstep`

Third step: the Deployment level draws one environment at a time (chosen with the selector; ?scope=environment:&lt;name&gt;), its nodes nested, with the container instances each node serves and a footnote for containers no node serves.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 3                    |

#### Relationships

| Type        | Related Element                                        | Predicate      | Direction |
| ----------- | ------------------------------------------------------ | -------------- | --------- |
| inter-layer | `application.applicationservice.deployment-view`       | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.read-the-architecture-flow` | `composes`     | inbound   |

### Diagram Export Step {#diagram-export-step}

**ID**: `navigation.flowstep.diagram-export-step`

**Type**: `flowstep`

Fifth step: the Export menu saves the drawn view as SVG, PNG, Structurizr DSL or C4-PlantUML.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 5                    |

#### Relationships

| Type        | Related Element                                        | Predicate      | Direction |
| ----------- | ------------------------------------------------------ | -------------- | --------- |
| inter-layer | `application.applicationservice.c4-diagram-export`     | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.read-the-architecture-flow` | `composes`     | inbound   |

### DrBot Open Step {#drbot-open-step}

**ID**: `navigation.flowstep.dr-bot-open-step`

**Type**: `flowstep`

First step: the topbar's DrBot launcher opens the floating panel, anchored to the current view's area and placed clear of the Inspector (docked as a column on request); the composer takes focus, and Escape closes it and returns focus to the launcher.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 1                    |

#### Relationships

| Type        | Related Element                                    | Predicate      | Direction |
| ----------- | -------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.chat-anchor`       | `uses`         | outbound  |
| inter-layer | `application.applicationservice.chat-panel-layout` | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`            | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.ask-dr-bot-flow`        | `composes`     | inbound   |

### DrBot Question Step {#drbot-question-step}

**ID**: `navigation.flowstep.dr-bot-question-step`

**Type**: `flowstep`

Second step: submitting the composer (or a suggestion) sends the question over the WebSocket, scoped to the current checkout, with the context of what the user is looking at; the answer streams into the thread, with its tool calls, and a second question waits its turn.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 2                    |

#### Relationships

| Type        | Related Element                                       | Predicate      | Direction |
| ----------- | ----------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.chat-context-builder` | `uses`         | outbound  |
| inter-layer | `application.applicationservice.chat-service`         | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`               | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.ask-dr-bot-flow`           | `composes`     | inbound   |

### Element Page Step {#element-page-step}

**ID**: `navigation.flowstep.element-page-step`

**Type**: `flowstep`

Fourth step: the element's page (model/page) in place of the graph, with its neighbourhood; a neighbour clicked pushes a history entry, so Back steps back through the pages read.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 4                    |

#### Relationships

| Type        | Related Element                                              | Predicate      | Direction |
| ----------- | ------------------------------------------------------------ | -------------- | --------- |
| inter-layer | `application.applicationservice.neighborhood-graph`          | `uses`         | outbound  |
| inter-layer | `application.applicationservice.page-data-builder`           | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                      | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationtransition.layer-deep-link-transition` | `triggers`     | outbound  |
| intra-layer | `navigation.navigationflow.explore-the-model-flow`           | `composes`     | inbound   |

### Element Selection Step {#element-selection-step}

**ID**: `navigation.flowstep.element-selection-step`

**Type**: `flowstep`

Second step: an element is chosen in the nav tree (layer, node type, element) or found with the topbar's type-ahead search over elements and node types; the choice writes ?layer and ?node and centres the graph on it.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 2                    |

#### Relationships

| Type        | Related Element                                              | Predicate      | Direction |
| ----------- | ------------------------------------------------------------ | -------------- | --------- |
| inter-layer | `application.applicationservice.nav-tree-groups`             | `uses`         | outbound  |
| inter-layer | `application.applicationservice.search-index`                | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                      | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationtransition.layer-deep-link-transition` | `triggers`     | outbound  |
| intra-layer | `navigation.navigationflow.explore-the-model-flow`           | `composes`     | inbound   |

### Impact Check Step {#impact-check-step}

**ID**: `navigation.flowstep.impact-check-step`

**Type**: `flowstep`

Third step: the Impact tab (?tab=impact) draws the existing elements the changes reach, in lanes by layer, with the focused element (?focus) and the opened type groups (?open) in the URL.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 3                    |

#### Relationships

| Type        | Related Element                                            | Predicate      | Direction |
| ----------- | ---------------------------------------------------------- | -------------- | --------- |
| inter-layer | `product.workflowstep.check-the-reach`                     | `realizes`     | outbound  |
| inter-layer | `application.applicationservice.changeset-impact-analysis` | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                    | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.review-a-changeset-flow`        | `composes`     | inbound   |

### Inspector Reading Step {#inspector-reading-step}

**ID**: `navigation.flowstep.inspector-reading-step`

**Type**: `flowstep`

Third step: the Inspector opens beside the graph on the chosen element: its attributes and source reference, its relationships in, out and across layers, the layers its links reach (the followed-across-layers reach), and its annotations.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 3                    |

#### Relationships

| Type        | Related Element                                          | Predicate      | Direction |
| ----------- | -------------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.layered-reach`           | `uses`         | outbound  |
| inter-layer | `application.applicationservice.relationship-derivation` | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-annotations`         | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                  | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.explore-the-model-flow`       | `composes`     | inbound   |

### Level Drill-Down Step {#level-drill-down-step}

**ID**: `navigation.flowstep.level-drill-down-step`

**Type**: `flowstep`

Second step: the level control and the breadcrumb move from Context to Container to Component, scoped to a container; a drill-down pushes a history entry, selecting a box replaces it.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 2                    |

#### Relationships

| Type        | Related Element                                              | Predicate      | Direction |
| ----------- | ------------------------------------------------------------ | -------------- | --------- |
| inter-layer | `application.applicationservice.c4-view-scoping`             | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                      | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationtransition.layer-deep-link-transition` | `triggers`     | outbound  |
| intra-layer | `navigation.navigationflow.read-the-architecture-flow`       | `composes`     | inbound   |

### Model Entry Step {#model-entry-step}

**ID**: `navigation.flowstep.model-entry-step`

**Type**: `flowstep`

First step: the checkout shell opens the Model view (model/graph), the whole model as a graph, with the model and the spec read for the checkout.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 1                    |

#### Relationships

| Type        | Related Element                                             | Predicate      | Direction |
| ----------- | ----------------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.model-graph-transform`      | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-model`                  | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-spec`                   | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                     | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationtransition.tab-navigation-transition` | `triggers`     | outbound  |
| intra-layer | `navigation.navigationflow.explore-the-model-flow`          | `composes`     | inbound   |

### Picker Entry Step {#picker-entry-step}

**ID**: `navigation.flowstep.picker-entry-step`

**Type**: `flowstep`

First step: the index route (or an old unscoped link, which redirects to it) renders the Checkout Picker View, listing the projects and checkouts the central process serves (GET /api/projects). The old link's section, view and search are held to carry over.

#### Attributes

| Name     | Value       |
| -------- | ----------- |
| route    | index-route |
| sequence | 1           |

#### Relationships

| Type        | Related Element                                  | Predicate      | Direction |
| ----------- | ------------------------------------------------ | -------------- | --------- |
| inter-layer | `application.applicationservice.use-projects`    | `uses`         | outbound  |
| intra-layer | `navigation.route.index-route`                   | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.pick-a-checkout-flow` | `composes`     | inbound   |

### Post-Auth Model Entry Step {#post-auth-model-entry-step}

**ID**: `navigation.flowstep.post-auth-model-entry-step`

**Type**: `flowstep`

Last step of the link flow: the checkout shell renders the section the link names (the Model view's graph for a plain checkout link, the Changesets view for changesets/&lt;id&gt;, the Model view on the element for elements/&lt;id&gt;); the checkout's model and the spec are read for the view.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 4                    |

#### Relationships

| Type        | Related Element                                          | Predicate      | Direction |
| ----------- | -------------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.use-model`               | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-spec`                | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                  | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationflow.authentication-to-model-flow` | `composes`     | inbound   |

### Schema Lookup Step {#schema-lookup-step}

**ID**: `navigation.flowstep.schema-lookup-step`

**Type**: `flowstep`

Fifth step: the Schema section (spec/graph) shows the same node type in the spec: its attributes and the relationships the spec allows; the selection is kept in the same ?layer and ?node params.

#### Attributes

| Name     | Value                |
| -------- | -------------------- |
| route    | checkout-shell-route |
| sequence | 5                    |

#### Relationships

| Type        | Related Element                                             | Predicate      | Direction |
| ----------- | ----------------------------------------------------------- | -------------- | --------- |
| inter-layer | `application.applicationservice.spec-graph-transform`       | `uses`         | outbound  |
| inter-layer | `application.applicationservice.use-spec`                   | `uses`         | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                     | `navigates-to` | outbound  |
| intra-layer | `navigation.navigationtransition.tab-navigation-transition` | `triggers`     | outbound  |
| intra-layer | `navigation.navigationflow.explore-the-model-flow`          | `composes`     | inbound   |

### Token Extraction Step {#token-extraction-step}

**ID**: `navigation.flowstep.token-extraction-step`

**Type**: `flowstep`

First step of the auth flow: before the router starts (and on popstate / hashchange, for a link opened in a tab that already shows the viewer), main.tsx takes the magic link's token from the fragment (the dr CLI's /#/p/&lt;project&gt;/c/&lt;checkout&gt;/...?token=) or the query string, stores it for API and websocket calls and removes it from the address bar.

#### Attributes

| Name     | Value       |
| -------- | ----------- |
| route    | index-route |
| sequence | 1           |

#### Relationships

| Type        | Related Element                                            | Predicate  | Direction |
| ----------- | ---------------------------------------------------------- | ---------- | --------- |
| intra-layer | `navigation.navigationtransition.cli-deep-link-transition` | `triggers` | outbound  |
| intra-layer | `navigation.navigationflow.authentication-to-model-flow`   | `composes` | inbound   |

### Ask DrBot Flow {#ask-drbot-flow}

**ID**: `navigation.navigationflow.ask-dr-bot-flow`

**Type**: `navigationflow`

Asking DrBot, the model's chat agent, from any view of a checkout: open the panel from the topbar, then ask. The panel is a drawer over the view (not a route); its thread lives in the chat store, so it survives closing and a change of view.

#### Relationships

| Type        | Related Element                                   | Predicate  | Direction |
| ----------- | ------------------------------------------------- | ---------- | --------- |
| intra-layer | `navigation.flowstep.dr-bot-open-step`            | `composes` | outbound  |
| intra-layer | `navigation.flowstep.dr-bot-question-step`        | `composes` | outbound  |
| intra-layer | `navigation.navigationguard.authentication-guard` | `protects` | inbound   |

### Authentication to Model Flow {#authentication-to-model-flow}

**ID**: `navigation.navigationflow.authentication-to-model-flow`

**Type**: `navigationflow`

From a dr CLI link to the checkout it names: the token is taken from the fragment (main.tsx), the checkout link is read and replaced with the checkout's Model view, or the changeset or element a link form names; a bare /#/ opens the checkout picker (see Pick a Checkout Flow).

#### Relationships

| Type        | Related Element                                   | Predicate  | Direction |
| ----------- | ------------------------------------------------- | ---------- | --------- |
| intra-layer | `navigation.flowstep.checkout-link-step`          | `composes` | outbound  |
| intra-layer | `navigation.flowstep.cli-link-step`               | `composes` | outbound  |
| intra-layer | `navigation.flowstep.post-auth-model-entry-step`  | `composes` | outbound  |
| intra-layer | `navigation.flowstep.token-extraction-step`       | `composes` | outbound  |
| intra-layer | `navigation.navigationguard.authentication-guard` | `protects` | inbound   |

### Explore the Model Flow {#explore-the-model-flow}

**ID**: `navigation.navigationflow.explore-the-model-flow`

**Type**: `navigationflow`

Reading the model: open the Model view, choose an element (nav tree layer, node type, element; or topbar search), read it in the Inspector, open its page and follow its neighbours, and look its type up in the Schema view. Each move writes the URL (?layer, ?node, ?edge), so a link, reload or Back restores it.

#### Relationships

| Type        | Related Element                                   | Predicate  | Direction |
| ----------- | ------------------------------------------------- | ---------- | --------- |
| intra-layer | `navigation.flowstep.element-page-step`           | `composes` | outbound  |
| intra-layer | `navigation.flowstep.element-selection-step`      | `composes` | outbound  |
| intra-layer | `navigation.flowstep.inspector-reading-step`      | `composes` | outbound  |
| intra-layer | `navigation.flowstep.model-entry-step`            | `composes` | outbound  |
| intra-layer | `navigation.flowstep.schema-lookup-step`          | `composes` | outbound  |
| intra-layer | `navigation.navigationguard.authentication-guard` | `protects` | inbound   |

### Pick a Checkout Flow {#pick-a-checkout-flow}

**ID**: `navigation.navigationflow.pick-a-checkout-flow`

**Type**: `navigationflow`

From no checkout to one: a bare /#/ (or an old unscoped /#/:section/:view link) opens the checkout picker, which lists the farm's projects and checkouts and carries the old link's page over to the one chosen; the topbar's checkout switcher changes checkout from inside the shell. A farm with one checkout opens it directly.

#### Relationships

| Type        | Related Element                                   | Predicate  | Direction |
| ----------- | ------------------------------------------------- | ---------- | --------- |
| intra-layer | `navigation.flowstep.checkout-choice-step`        | `composes` | outbound  |
| intra-layer | `navigation.flowstep.checkout-switch-step`        | `composes` | outbound  |
| intra-layer | `navigation.flowstep.picker-entry-step`           | `composes` | outbound  |
| intra-layer | `navigation.navigationguard.authentication-guard` | `protects` | inbound   |

### Read the Architecture Flow {#read-the-architecture-flow}

**ID**: `navigation.navigationflow.read-the-architecture-flow`

**Type**: `navigationflow`

Reading the model as C4: open the Architecture view at System Context, drill down through Container and Component, read the Deployment level one environment at a time, lay a changeset over the diagrams, and export what is drawn. The level, scope and selected box are in the URL (?level, ?scope, ?node).

#### Relationships

| Type        | Related Element                                   | Predicate  | Direction |
| ----------- | ------------------------------------------------- | ---------- | --------- |
| intra-layer | `navigation.flowstep.architecture-entry-step`     | `composes` | outbound  |
| intra-layer | `navigation.flowstep.changeset-overlay-step`      | `composes` | outbound  |
| intra-layer | `navigation.flowstep.deployment-reading-step`     | `composes` | outbound  |
| intra-layer | `navigation.flowstep.diagram-export-step`         | `composes` | outbound  |
| intra-layer | `navigation.flowstep.level-drill-down-step`       | `composes` | outbound  |
| intra-layer | `navigation.navigationguard.authentication-guard` | `protects` | inbound   |

### Review a Changeset Flow {#review-a-changeset-flow}

**ID**: `navigation.navigationflow.review-a-changeset-flow`

**Type**: `navigationflow`

The user workflow Review a Staged Changeset as navigation: open a changeset from the Changesets inbox, decide each change, check the reach of what was kept in the Impact tab, and apply the kept changes.

#### Relationships

| Type        | Related Element                                   | Predicate  | Direction |
| ----------- | ------------------------------------------------- | ---------- | --------- |
| inter-layer | `product.userworkflow.review-a-staged-changeset`  | `realizes` | outbound  |
| intra-layer | `navigation.flowstep.change-review-step`          | `composes` | outbound  |
| intra-layer | `navigation.flowstep.changeset-apply-step`        | `composes` | outbound  |
| intra-layer | `navigation.flowstep.changeset-inbox-step`        | `composes` | outbound  |
| intra-layer | `navigation.flowstep.impact-check-step`           | `composes` | outbound  |
| intra-layer | `navigation.navigationguard.authentication-guard` | `protects` | inbound   |

### Embedded App Navigation Graph {#embedded-app-navigation-graph}

**ID**: `navigation.navigationgraph.embedded-app-navigation-graph`

**Type**: `navigationgraph`

Root routing container for the hash-based SPA; uses TanStack Router with createHashHistory(); defines the complete route tree with parent-child relationships.

#### Attributes

| Name        | Value                         |
| ----------- | ----------------------------- |
| application | documentation-robotics-viewer |
| version     | 1.0                           |

#### Relationships

| Type        | Related Element                                | Predicate  | Direction |
| ----------- | ---------------------------------------------- | ---------- | --------- |
| intra-layer | `navigation.route.app-shell-sectionview-route` | `composes` | outbound  |
| intra-layer | `navigation.route.checkout-index-route`        | `composes` | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`        | `composes` | outbound  |
| intra-layer | `navigation.route.index-route`                 | `composes` | outbound  |

### Authentication Guard {#authentication-guard}

**ID**: `navigation.navigationguard.authentication-guard`

**Type**: `navigationguard`

Auth guard that intercepts navigation to protected routes (model, spec, changesets); checks authStore for a valid bearer token; redirects to /#/ index route if token is absent.

#### Attributes

| Name  | Value |
| ----- | ----- |
| order | 1     |
| type  | auth  |

#### Relationships

| Type        | Related Element                                          | Predicate  | Direction |
| ----------- | -------------------------------------------------------- | ---------- | --------- |
| inter-layer | `security.securitypolicy.bearer-token-policy`            | `realizes` | outbound  |
| inter-layer | `security.role.authenticated-viewer`                     | `requires` | outbound  |
| intra-layer | `navigation.navigationflow.ask-dr-bot-flow`              | `protects` | outbound  |
| intra-layer | `navigation.navigationflow.authentication-to-model-flow` | `protects` | outbound  |
| intra-layer | `navigation.navigationflow.explore-the-model-flow`       | `protects` | outbound  |
| intra-layer | `navigation.navigationflow.pick-a-checkout-flow`         | `protects` | outbound  |
| intra-layer | `navigation.navigationflow.read-the-architecture-flow`   | `protects` | outbound  |
| intra-layer | `navigation.navigationflow.review-a-changeset-flow`      | `protects` | outbound  |

### CLI Deep-Link Transition {#cli-deep-link-transition}

**ID**: `navigation.navigationtransition.cli-deep-link-transition`

**Type**: `navigationtransition`

Reads a dr CLI viewer link: changesets/&lt;id&gt; opens the Changesets view on that changeset (and with ?element=&lt;id&gt; selects its change to that element); elements/&lt;id&gt; waits for the model, resolves the dotted id (or UUID) and opens the Model view on that element's layer with it selected; an id the model lacks shows the layer with a notice. Replaces the history entry, so Back never returns to the raw link.

#### Attributes

| Name    | Value                                                                          |
| ------- | ------------------------------------------------------------------------------ |
| from    | /p/:project/c/:checkout/changesets/:id \| /p/:project/c/:checkout/elements/:id |
| to      | /p/:project/c/:checkout/:section/:view                                         |
| trigger | redirect                                                                       |

#### Relationships

| Type        | Related Element                                                                                            | Predicate      | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------- | -------------- | --------- |
| inter-layer | `testing.testcasesketch.checkout-links-carries-an-old-unscoped-link-through-the-picker-without-its-token`  | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.checkout-links-encodes-each-name-of-the-checkout-route`                            | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.checkout-links-reads-the-changeset-and-element-link-forms-and-nothing-else`        | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.checkout-links-takes-the-token-out-of-the-fragment-and-keeps-the-other-parameters` | `tests`        | inbound   |
| intra-layer | `navigation.flowstep.cli-link-step`                                                                        | `triggers`     | inbound   |
| intra-layer | `navigation.flowstep.token-extraction-step`                                                                | `triggers`     | inbound   |
| intra-layer | `navigation.route.checkout-shell-route`                                                                    | `navigates-to` | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                                                                    | `flows-to`     | inbound   |

### Layer Deep-Link Transition {#layer-deep-link-transition}

**ID**: `navigation.navigationtransition.layer-deep-link-transition`

**Type**: `navigationtransition`

Deep links into a layer, element, changeset or C4 diagram: the router two-way syncs ?layer= / ?node= / ?edge= / ?changeset= (and ?vp= for the graph viewport), and ?level= / ?scope= in the Architecture view, with the UI store, so a shared link, reload or back/forward restores the selection. A drill-down in the Architecture view pushes a history entry; selecting a box replaces it.

#### Attributes

| Name    | Value            |
| ------- | ---------------- |
| from    | model-graph-view |
| to      | model-graph-view |
| trigger | programmatic     |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate      | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------- | --------- |
| inter-layer | `testing.testcasesketch.url-routing-browser-history-for-navigation-back-to-a-layer-entry-with-no-selection-clears-the-a28b7f79`       | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-browser-history-for-navigation-clicking-a-neighbor-on-a-node-page-pushes-history-back-e3e75f11`   | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-browser-history-for-navigation-graph-page-mode-is-in-the-url-and-in-history`                      | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-browser-history-for-navigation-switching-layers-pushes-history-back-returns-to-the-80219442`      | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-graph-viewport-history-a-settled-zoom-writes-vp-without-pushing-and-a-reload-restores-aff5cf38`   | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-graph-viewport-history-back-after-a-same-layer-navigation-restores-the-earlier-viewport-b6941f6f` | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-graph-viewport-history-back-to-a-previous-layer-restores-the-viewport-it-was-left-at`             | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-graph-viewport-history-back-to-an-entry-recorded-under-another-layout-drops-its-vp-d41cbb9f`      | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-graph-viewport-history-clicking-a-node-in-the-graph-selects-it-without-re-centering-the-197e4f4e` | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-left-panel-selections-reloading-a-deep-linked-layeredge-url-restores-that-edge-selection`         | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-left-panel-selections-reloading-a-deep-linked-layernode-url-restores-that-selection`              | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-left-panel-selections-selecting-a-changeset-updates-the-url-with-changeset`                       | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-left-panel-selections-selecting-a-layer-in-the-nav-tree-updates-the-url-with-layer`               | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-left-panel-selections-selecting-a-node-after-an-edge-clears-edge-from-the-url-mutually-ff344372`  | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-left-panel-selections-selecting-a-node-in-the-nav-tree-updates-the-url-with-layernode-a360c923`   | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-left-panel-selections-selecting-an-edge-on-the-model-graph-updates-the-url-with-edge-16ac9848`    | `tests`        | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-left-panel-selections-switching-views-pushes-history-selecting-within-a-view-replaces-it`         | `tests`        | inbound   |
| intra-layer | `navigation.flowstep.element-page-step`                                                                                               | `triggers`     | inbound   |
| intra-layer | `navigation.flowstep.element-selection-step`                                                                                          | `triggers`     | inbound   |
| intra-layer | `navigation.flowstep.level-drill-down-step`                                                                                           | `triggers`     | inbound   |
| intra-layer | `navigation.route.checkout-shell-route`                                                                                               | `navigates-to` | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                                                                                               | `flows-to`     | inbound   |

### Tab Navigation Transition {#tab-navigation-transition}

**ID**: `navigation.navigationtransition.tab-navigation-transition`

**Type**: `navigationtransition`

Switching between the Architecture, Model, Schema and Changesets sections in the sidebar nav tree (an accordion: opening a section collapses the others). The section is the route's :section segment.

#### Attributes

| Name    | Value        |
| ------- | ------------ |
| from    | any-route    |
| to      | section-root |
| trigger | user-click   |

#### Relationships

| Type        | Related Element                               | Predicate      | Direction |
| ----------- | --------------------------------------------- | -------------- | --------- |
| intra-layer | `navigation.flowstep.architecture-entry-step` | `triggers`     | inbound   |
| intra-layer | `navigation.flowstep.changeset-inbox-step`    | `triggers`     | inbound   |
| intra-layer | `navigation.flowstep.model-entry-step`        | `triggers`     | inbound   |
| intra-layer | `navigation.flowstep.schema-lookup-step`      | `triggers`     | inbound   |
| intra-layer | `navigation.route.checkout-shell-route`       | `navigates-to` | outbound  |

### App Shell Section/View Route {#app-shell-section-view-route}

**ID**: `navigation.route.app-shell-sectionview-route`

**Type**: `route`

The old unscoped route /#/:section/:view (section = model \| spec \| changesets \| architecture). Since the viewer runs on the dr CLI's central process (dr serve), whose project data is served only per checkout, it no longer renders the shell: it opens the Checkout Picker View, which carries the section, view and search over to the checkout chosen (or opens the farm's only checkout directly).

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | redirect |

#### Relationships

| Type        | Related Element                                                                                                   | Predicate      | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------- | -------------- | --------- |
| inter-layer | `ux.view.checkout-picker-view`                                                                                    | `maps-to`      | outbound  |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-restores-level-and-scope-from-the-url-and-the-selected-box` | `tests`        | inbound   |
| intra-layer | `navigation.navigationgraph.embedded-app-navigation-graph`                                                        | `composes`     | inbound   |
| intra-layer | `navigation.route.checkout-shell-route`                                                                           | `navigates-to` | outbound  |
| intra-layer | `navigation.route.index-route`                                                                                    | `navigates-to` | inbound   |

### Checkout Index Route {#checkout-index-route}

**ID**: `navigation.route.checkout-index-route`

**Type**: `route`

/#/p/:project/c/:checkout (with or without a trailing slash): the CLI's checkout link; replaced with the checkout's Model view.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | redirect |

#### Relationships

| Type        | Related Element                                            | Predicate      | Direction |
| ----------- | ---------------------------------------------------------- | -------------- | --------- |
| inter-layer | `motivation.requirement.open-the-checkout-a-link-names`    | `satisfies`    | outbound  |
| intra-layer | `navigation.flowstep.checkout-link-step`                   | `navigates-to` | inbound   |
| intra-layer | `navigation.navigationgraph.embedded-app-navigation-graph` | `composes`     | inbound   |
| intra-layer | `navigation.route.checkout-shell-route`                    | `navigates-to` | outbound  |

### Checkout Shell Route {#checkout-shell-route}

**ID**: `navigation.route.checkout-shell-route`

**Type**: `route`

/#/p/:project/c/:checkout/:section/:view: the app shell for one checkout of the central process, with the same search params as the unscoped shell route had (?layer, ?node, ?edge, ?changeset, ?level, ?scope, ?built, ?vp). Its params set the current checkout (checkoutStore) that every API call, query key, websocket subscription and DrBot send is scoped to. It also takes the CLI's link forms: changesets/&lt;id&gt; (with ?element=) and elements/&lt;id&gt; are read as links and replaced with the shell URL they open.

#### Attributes

| Name | Value     |
| ---- | --------- |
| type | protected |

#### Relationships

| Type        | Related Element                                                      | Predicate      | Direction |
| ----------- | -------------------------------------------------------------------- | -------------- | --------- |
| inter-layer | `data-model.objectschema.checkout-ref`                               | `accesses`     | outbound  |
| inter-layer | `ux.view.architecture-view`                                          | `maps-to`      | outbound  |
| inter-layer | `ux.view.changesets-view`                                            | `maps-to`      | outbound  |
| inter-layer | `ux.view.model-view`                                                 | `maps-to`      | outbound  |
| inter-layer | `ux.view.schema-view`                                                | `maps-to`      | outbound  |
| inter-layer | `motivation.requirement.keep-checkouts-apart-in-one-browser`         | `satisfies`    | outbound  |
| inter-layer | `motivation.requirement.open-the-checkout-a-link-names`              | `satisfies`    | outbound  |
| inter-layer | `application.applicationservice.checkout-scope`                      | `uses`         | outbound  |
| inter-layer | `application.applicationservice.history-policy`                      | `uses`         | outbound  |
| inter-layer | `ux.errorconfig.checkout-unavailable-error`                          | `uses`         | outbound  |
| inter-layer | `testing.testcasesketch.back-steps-through-graph-moves-in-each-view` | `tests`        | inbound   |
| intra-layer | `navigation.flowstep.architecture-entry-step`                        | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.change-review-step`                             | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.changeset-apply-step`                           | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.changeset-inbox-step`                           | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.changeset-overlay-step`                         | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.checkout-choice-step`                           | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.checkout-switch-step`                           | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.cli-link-step`                                  | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.deployment-reading-step`                        | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.diagram-export-step`                            | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.dr-bot-open-step`                               | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.dr-bot-question-step`                           | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.element-page-step`                              | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.element-selection-step`                         | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.impact-check-step`                              | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.inspector-reading-step`                         | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.level-drill-down-step`                          | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.model-entry-step`                               | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.post-auth-model-entry-step`                     | `navigates-to` | inbound   |
| intra-layer | `navigation.flowstep.schema-lookup-step`                             | `navigates-to` | inbound   |
| intra-layer | `navigation.navigationgraph.embedded-app-navigation-graph`           | `composes`     | inbound   |
| intra-layer | `navigation.navigationtransition.cli-deep-link-transition`           | `navigates-to` | inbound   |
| intra-layer | `navigation.navigationtransition.layer-deep-link-transition`         | `navigates-to` | inbound   |
| intra-layer | `navigation.navigationtransition.tab-navigation-transition`          | `navigates-to` | inbound   |
| intra-layer | `navigation.route.app-shell-sectionview-route`                       | `navigates-to` | inbound   |
| intra-layer | `navigation.route.checkout-index-route`                              | `navigates-to` | inbound   |
| intra-layer | `navigation.navigationtransition.cli-deep-link-transition`           | `flows-to`     | outbound  |
| intra-layer | `navigation.navigationtransition.layer-deep-link-transition`         | `flows-to`     | outbound  |
| intra-layer | `navigation.route.index-route`                                       | `navigates-to` | inbound   |

### Index Route {#index-route}

**ID**: `navigation.route.index-route`

**Type**: `route`

Landing route at /#/ (bare, no project): the dr CLI's central process serves many projects and checkouts, so it renders the Checkout Picker View. A token in the fragment (?token=) is stored and removed from the address bar first. When the farm has exactly one checkout it opens that checkout's Model view directly.

#### Attributes

| Name | Value  |
| ---- | ------ |
| type | public |

#### Relationships

| Type        | Related Element                                            | Predicate      | Direction |
| ----------- | ---------------------------------------------------------- | -------------- | --------- |
| inter-layer | `ux.view.checkout-picker-view`                             | `maps-to`      | outbound  |
| intra-layer | `navigation.flowstep.picker-entry-step`                    | `navigates-to` | inbound   |
| intra-layer | `navigation.navigationgraph.embedded-app-navigation-graph` | `composes`     | inbound   |
| intra-layer | `navigation.route.app-shell-sectionview-route`             | `navigates-to` | outbound  |
| intra-layer | `navigation.route.checkout-shell-route`                    | `navigates-to` | outbound  |

---

Generated: 2026-12-07T20:34:23.676Z | Model Version: 0.1.0
