# Application

[← Back to README](../README.md)

Application components, services, and interactions.

## Report Index

- [Layer Introduction](#layer-introduction)
- [Intra-Layer Relationships](#intra-layer-relationships)
- [Inter-Layer Dependencies](#inter-layer-dependencies)
- [Inter-Layer Relationships Table](#inter-layer-relationships-table)
- [Element Reference](#element-reference)

## Layer Introduction

| Metric                    | Count |
| ------------------------- | ----- |
| Elements                  | 80    |
| Intra-Layer Relationships | 133   |
| Inter-Layer Relationships | 1166  |
| Inbound Relationships     | 926   |
| Outbound Relationships    | 240   |

**Cross-Layer References**:

- **Upstream layers**: [API](./07-api-layer-report.md), [APM](./12-apm-layer-report.md), [Navigation](./11-navigation-layer-report.md), [Technology](./06-technology-layer-report.md), [Testing](./13-testing-layer-report.md), [UX](./10-ux-layer-report.md)
- **Downstream layers**: [Business](./02-business-layer-report.md), [Data Model](./08-data-model-layer-report.md), [Data Store](./09-data-store-layer-report.md), [Motivation](./01-motivation-layer-report.md), [Product](./03-product-layer-report.md), [Security](./04-security-layer-report.md), [Technology](./06-technology-layer-report.md), [UX](./10-ux-layer-report.md)

## Intra-Layer Relationships

*This layer has >30 elements. Summary table shown instead of diagram.*

| Element                                                          | Type                   | Relationships |
| ---------------------------------------------------------------- | ---------------------- | ------------- |
| `application.applicationcomponent.embedded-viewer-spa`           | `applicationcomponent` | 0             |
| `application.applicationevent.chat-turn-queued`                  | `applicationevent`     | 1             |
| `application.applicationevent.chat-turn-started`                 | `applicationevent`     | 1             |
| `application.applicationevent.checkout-removed`                  | `applicationevent`     | 2             |
| `application.applicationevent.server-stopping`                   | `applicationevent`     | 2             |
| `application.applicationfunction.auth-store`                     | `applicationfunction`  | 1             |
| `application.applicationfunction.chat-frame-routing`             | `applicationfunction`  | 4             |
| `application.applicationfunction.chat-store`                     | `applicationfunction`  | 2             |
| `application.applicationfunction.checkout-feed-subscription`     | `applicationfunction`  | 5             |
| `application.applicationfunction.checkout-store`                 | `applicationfunction`  | 6             |
| `application.applicationfunction.connection-store`               | `applicationfunction`  | 2             |
| `application.applicationfunction.local-review-store`             | `applicationfunction`  | 1             |
| `application.applicationfunction.ui-store`                       | `applicationfunction`  | 4             |
| `application.applicationinterface.dr-cli-rest-interface`         | `applicationinterface` | 1             |
| `application.applicationinterface.dr-cli-web-socket-interface`   | `applicationinterface` | 2             |
| `application.applicationservice.c4-changeset-diff`               | `applicationservice`   | 4             |
| `application.applicationservice.c4-diagram-export`               | `applicationservice`   | 3             |
| `application.applicationservice.c4-diagram-layout`               | `applicationservice`   | 3             |
| `application.applicationservice.c4-diagram-marks`                | `applicationservice`   | 2             |
| `application.applicationservice.c4-link-resolution`              | `applicationservice`   | 1             |
| `application.applicationservice.c4-model-transform`              | `applicationservice`   | 6             |
| `application.applicationservice.c4-plan-comparison`              | `applicationservice`   | 4             |
| `application.applicationservice.c4-view-scoping`                 | `applicationservice`   | 6             |
| `application.applicationservice.change-origin-helpers`           | `applicationservice`   | 1             |
| `application.applicationservice.changeset-drift`                 | `applicationservice`   | 2             |
| `application.applicationservice.changeset-impact-analysis`       | `applicationservice`   | 6             |
| `application.applicationservice.changeset-model-overlay`         | `applicationservice`   | 5             |
| `application.applicationservice.changeset-op-rows`               | `applicationservice`   | 1             |
| `application.applicationservice.changeset-purpose`               | `applicationservice`   | 3             |
| `application.applicationservice.changeset-review-model`          | `applicationservice`   | 4             |
| `application.applicationservice.chat-adapter`                    | `applicationservice`   | 0             |
| `application.applicationservice.chat-anchor`                     | `applicationservice`   | 0             |
| `application.applicationservice.chat-context-builder`            | `applicationservice`   | 4             |
| `application.applicationservice.chat-panel-layout`               | `applicationservice`   | 1             |
| `application.applicationservice.chat-service`                    | `applicationservice`   | 5             |
| `application.applicationservice.chat-validation`                 | `applicationservice`   | 1             |
| `application.applicationservice.checkout-scope`                  | `applicationservice`   | 7             |
| `application.applicationservice.commit-progress`                 | `applicationservice`   | 2             |
| `application.applicationservice.deployment-view`                 | `applicationservice`   | 0             |
| `application.applicationservice.error-tracker`                   | `applicationservice`   | 4             |
| `application.applicationservice.exception-classifier`            | `applicationservice`   | 1             |
| `application.applicationservice.generated-api-client`            | `applicationservice`   | 14            |
| `application.applicationservice.graph-viewport-key`              | `applicationservice`   | 1             |
| `application.applicationservice.history-policy`                  | `applicationservice`   | 1             |
| `application.applicationservice.json-rpc-handler`                | `applicationservice`   | 4             |
| `application.applicationservice.layer-domain-palette`            | `applicationservice`   | 5             |
| `application.applicationservice.layered-reach`                   | `applicationservice`   | 2             |
| `application.applicationservice.load-state`                      | `applicationservice`   | 1             |
| `application.applicationservice.mapped-graph-client`             | `applicationservice`   | 1             |
| `application.applicationservice.markdown-excerpt`                | `applicationservice`   | 0             |
| `application.applicationservice.model-graph-transform`           | `applicationservice`   | 9             |
| `application.applicationservice.nav-tree-changeset-groups`       | `applicationservice`   | 1             |
| `application.applicationservice.nav-tree-groups`                 | `applicationservice`   | 3             |
| `application.applicationservice.neighborhood-graph`              | `applicationservice`   | 4             |
| `application.applicationservice.node-type-label`                 | `applicationservice`   | 12            |
| `application.applicationservice.page-data-builder`               | `applicationservice`   | 7             |
| `application.applicationservice.plan-verification`               | `applicationservice`   | 4             |
| `application.applicationservice.predicate-definitions`           | `applicationservice`   | 0             |
| `application.applicationservice.relationship-derivation`         | `applicationservice`   | 2             |
| `application.applicationservice.search-index`                    | `applicationservice`   | 4             |
| `application.applicationservice.shell-params`                    | `applicationservice`   | 2             |
| `application.applicationservice.spec-graph-transform`            | `applicationservice`   | 4             |
| `application.applicationservice.structural-predicate-classifier` | `applicationservice`   | 1             |
| `application.applicationservice.type-bands`                      | `applicationservice`   | 2             |
| `application.applicationservice.use-annotations`                 | `applicationservice`   | 1             |
| `application.applicationservice.use-c4model`                     | `applicationservice`   | 10            |
| `application.applicationservice.use-changeset-review`            | `applicationservice`   | 6             |
| `application.applicationservice.use-changesets`                  | `applicationservice`   | 7             |
| `application.applicationservice.use-cli-version`                 | `applicationservice`   | 3             |
| `application.applicationservice.use-edge-interaction`            | `applicationservice`   | 1             |
| `application.applicationservice.use-hover-dwell`                 | `applicationservice`   | 0             |
| `application.applicationservice.use-model`                       | `applicationservice`   | 14            |
| `application.applicationservice.use-projects`                    | `applicationservice`   | 1             |
| `application.applicationservice.use-spec`                        | `applicationservice`   | 10            |
| `application.applicationservice.use-tier1`                       | `applicationservice`   | 4             |
| `application.applicationservice.use-type-name`                   | `applicationservice`   | 3             |
| `application.applicationservice.use-viewport-history`            | `applicationservice`   | 2             |
| `application.applicationservice.verdict-styles`                  | `applicationservice`   | 1             |
| `application.applicationservice.web-socket-client`               | `applicationservice`   | 8             |
| `application.message.feed-subscription`                          | `message`              | 1             |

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
  api --> application
  apm --> application
  application --> business
  application --> data_model
  application --> data_store
  application --> motivation
  application --> product
  application --> security
  application --> technology
  application --> ux
  navigation --> application
  technology --> application
  testing --> application
  ux --> application
  class application current
```

## Inter-Layer Relationships Table

| Relationship ID                                                                      | Source Node                                                                                                                                            | Dest Node                                                           | Dest Layer    | Predicate    | Cardinality  | Strength |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- | ------------- | ------------ | ------------ | -------- |
| `a77489e0-4e1f-42b1-b3e1-b1b534e6e7f8-accesses-ea84399d-45dc-4fef-a5a1-759c9b5b5870` | `a77489e0-4e1f-42b1-b3e1-b1b534e6e7f8`                                                                                                                 | `ea84399d-45dc-4fef-a5a1-759c9b5b5870`                              | `business`    | `accesses`   | unknown      | unknown  |
| `a77489e0-4e1f-42b1-b3e1-b1b534e6e7f8-realizes-35295e18-08a8-4ca0-ada3-40a017cb4318` | `a77489e0-4e1f-42b1-b3e1-b1b534e6e7f8`                                                                                                                 | `35295e18-08a8-4ca0-ada3-40a017cb4318`                              | `business`    | `realizes`   | unknown      | unknown  |
| `a77489e0-4e1f-42b1-b3e1-b1b534e6e7f8-requires-a47870bf-898b-425f-9f73-92663193355a` | `a77489e0-4e1f-42b1-b3e1-b1b534e6e7f8`                                                                                                                 | `a47870bf-898b-425f-9f73-92663193355a`                              | `security`    | `requires`   | unknown      | unknown  |
| `a920ab1c-c481-46b6-bdb4-4050501adeac-realizes-e642ad79-62ea-47a4-ae04-d512d0ef7881` | `a920ab1c-c481-46b6-bdb4-4050501adeac`                                                                                                                 | `e642ad79-62ea-47a4-ae04-d512d0ef7881`                              | `business`    | `realizes`   | unknown      | unknown  |
| `a920ab1c-c481-46b6-bdb4-4050501adeac-serves-c20e00b6-ef86-415a-92a3-3e9fd9dc7cd6`   | `a920ab1c-c481-46b6-bdb4-4050501adeac`                                                                                                                 | `c20e00b6-ef86-415a-92a3-3e9fd9dc7cd6`                              | `business`    | `serves`     | unknown      | unknown  |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts-checkout-annotations-annotation-id`                                                                  | `application.applicationservice.generated-api-client`               | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts-checkout-annotations-annotation-id-replies`                                                          | `application.applicationservice.generated-api-client`               | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts-checkout-annotations-annotation-id-replies`                                                          | `application.applicationservice.use-annotations`                    | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts-checkout-annotations`                                                                                | `application.applicationservice.use-annotations`                    | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts-checkout-changesets-changeset-id-verification`                                                       | `application.applicationservice.plan-verification`                  | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts-checkout-changesets`                                                                                 | `application.applicationservice.use-changesets`                     | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts-checkout-layers-layer-name`                                                                          | `application.applicationservice.generated-api-client`               | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts-checkout-model`                                                                                      | `application.applicationservice.use-model`                          | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts-checkout-tier1`                                                                                      | `application.applicationservice.use-tier1`                          | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects-project-checkouts`                                                                                                     | `application.applicationservice.use-projects`                       | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-api-projects`                                                                                                                       | `application.applicationservice.use-projects`                       | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.get-ws`                                                                                                                                 | `application.applicationservice.web-socket-client`                  | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.post-api-projects-project-checkouts-checkout-annotations-annotation-id-replies`                                                         | `application.applicationservice.generated-api-client`               | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.post-api-projects-project-checkouts-checkout-annotations-annotation-id-replies`                                                         | `application.applicationservice.use-annotations`                    | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.post-api-projects-project-checkouts-checkout-annotations`                                                                               | `application.applicationservice.use-annotations`                    | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.post-api-projects-project-checkouts-checkout-changesets-changeset-id-commit`                                                            | `application.applicationservice.generated-api-client`               | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.post-api-projects-project-checkouts-checkout-changesets-changeset-id-commit`                                                            | `application.applicationservice.use-changesets`                     | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.post-api-projects-project-checkouts-checkout-changesets-changeset-id-discard`                                                           | `application.applicationservice.generated-api-client`               | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.post-api-projects-project-checkouts-checkout-changesets-changeset-id-discard`                                                           | `application.applicationservice.use-changesets`                     | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.put-api-projects-project-checkouts-checkout-annotations-annotation-id`                                                                  | `application.applicationservice.generated-api-client`               | `application` | `references` | many-to-many | medium   |
| `api.operation.references.application.applicationservice`                            | `api.operation.put-api-projects-project-checkouts-checkout-changesets-changeset-id-review`                                                             | `application.applicationservice.use-changeset-review`               | `application` | `references` | many-to-many | medium   |
| `apm.metricinstrument.monitors.application.applicationservice`                       | `apm.metricinstrument.web-socket-reconnection-attempt-counter`                                                                                         | `application.applicationservice.web-socket-client`                  | `application` | `monitors`   | many-to-many | medium   |
| `application.applicationcomponent.depends-on.technology.artifact`                    | `application.applicationcomponent.embedded-viewer-spa`                                                                                                 | `technology.artifact.embedded-app-bundle`                           | `technology`  | `depends-on` | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`                   | `application.applicationfunction.chat-frame-routing`                                                                                                   | `data-model.objectschema.checkout-ref`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.satisfies.motivation.requirement`                   | `application.applicationfunction.chat-frame-routing`                                                                                                   | `motivation.requirement.keep-checkouts-apart-in-one-browser`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`                   | `application.applicationfunction.chat-store`                                                                                                           | `data-model.objectschema.chat-message`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`                   | `application.applicationfunction.chat-store`                                                                                                           | `data-model.objectschema.tool-invocation-content`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`                   | `application.applicationfunction.checkout-feed-subscription`                                                                                           | `data-model.objectschema.checkout-ref`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.satisfies.motivation.requirement`                   | `application.applicationfunction.checkout-feed-subscription`                                                                                           | `motivation.requirement.keep-checkouts-apart-in-one-browser`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`                   | `application.applicationfunction.checkout-store`                                                                                                       | `data-model.objectschema.checkout-ref`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`                   | `application.applicationfunction.local-review-store`                                                                                                   | `data-model.objectschema.review-decision`                           | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-store.collection`                     | `application.applicationfunction.local-review-store`                                                                                                   | `data-store.collection.local-review-verdicts`                       | `data-store`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-model.objectschema`                   | `application.applicationfunction.ui-store`                                                                                                             | `data-model.objectschema.graph-move`                                | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationfunction.accesses.data-store.collection`                     | `application.applicationfunction.ui-store`                                                                                                             | `data-store.collection.ui-preferences`                              | `data-store`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-changeset-diff`                                                                                                     | `data-model.objectschema.c4-diff`                                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-changeset-diff`                                                                                                     | `data-model.objectschema.c4-model`                                  | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-changeset-diff`                                                                                                     | `data-model.objectschema.c4-view`                                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.c4-changeset-diff`                                                                                                     | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-changeset-diff`                                                                                                     | `product.feature.c4-changeset-overlay`                              | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.c4-changeset-diff`                                                                                                     | `motivation.requirement.changesets-read-as-architecture-change`     | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.c4-changeset-diff`                                                                                                     | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-diagram-export`                                                                                                     | `data-model.objectschema.c4-export-mark`                            | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-diagram-export`                                                                                                     | `data-model.objectschema.c4-model`                                  | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-diagram-export`                                                                                                     | `data-model.objectschema.c4-view`                                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.c4-diagram-export`                                                                                                     | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-diagram-export`                                                                                                     | `product.feature.c4-diagram-export`                                 | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-diagram-export`                                                                                                     | `product.feature.c4-overlay-change-counts`                          | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.c4-diagram-export`                                                                                                     | `motivation.requirement.diagrams-travel-outside-the-viewer`         | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.c4-diagram-export`                                                                                                     | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-diagram-layout`                                                                                                     | `data-model.objectschema.c4-view`                                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-diagram-layout`                                                                                                     | `product.feature.c4-architecture-diagrams`                          | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-diagram-marks`                                                                                                      | `data-model.objectschema.c4-export-mark`                            | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-diagram-marks`                                                                                                      | `data-model.objectschema.c4-view`                                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-diagram-marks`                                                                                                      | `data-model.objectschema.plan-verification`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.c4-diagram-marks`                                                                                                      | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-diagram-marks`                                                                                                      | `product.feature.c4-changeset-overlay`                              | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-diagram-marks`                                                                                                      | `product.feature.c4-plan-vs-as-built`                               | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-link-resolution`                                                                                                    | `data-model.objectschema.c4-model`                                  | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-link-resolution`                                                                                                    | `product.feature.links-by-element-id`                               | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.c4-link-resolution`                                                                                                    | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-model-transform`                                                                                                    | `data-model.objectschema.c4-model`                                  | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-model-transform`                                                                                                    | `data-model.objectschema.mapped-graph`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-model-transform`                                                                                                    | `data-model.objectschema.plan-verification`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.c4-model-transform`                                                                                                    | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-model-transform`                                                                                                    | `product.feature.c4-architecture-diagrams`                          | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.c4-model-transform`                                                                                                    | `motivation.requirement.architecture-reads-as-c4-diagrams`          | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.c4-model-transform`                                                                                                    | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-plan-comparison`                                                                                                    | `data-model.objectschema.c4-model`                                  | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-plan-comparison`                                                                                                    | `data-model.objectschema.c4-plan-comparison`                        | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-plan-comparison`                                                                                                    | `data-model.objectschema.c4-view`                                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-plan-comparison`                                                                                                    | `data-model.objectschema.plan-verification`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.c4-plan-comparison`                                                                                                    | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-plan-comparison`                                                                                                    | `product.feature.c4-plan-vs-as-built`                               | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.c4-plan-comparison`                                                                                                    | `motivation.requirement.plan-outcome-reads-as-architecture`         | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.c4-plan-comparison`                                                                                                    | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-view-scoping`                                                                                                       | `data-model.objectschema.c4-model`                                  | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.c4-view-scoping`                                                                                                       | `data-model.objectschema.c4-view`                                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.c4-view-scoping`                                                                                                       | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.c4-view-scoping`                                                                                                       | `product.feature.c4-architecture-diagrams`                          | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.c4-view-scoping`                                                                                                       | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.change-origin-helpers`                                                                                                 | `data-model.objectschema.change-origin`                             | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.change-origin-helpers`                                                                                                 | `product.feature.change-origin-badges`                              | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.changeset-drift`                                                                                                       | `business.businessservice.changeset-review`                         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.changeset-drift`                                                                                                       | `motivation.requirement.drift-shows-before-apply`                   | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.accesses.business.businessobject`                    | `application.applicationservice.changeset-impact-analysis`                                                                                             | `business.businessobject.changeset`                                 | `business`    | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.changeset-impact-analysis`                                                                                             | `data-model.objectschema.changeset-detail`                          | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.changeset-impact-analysis`                                                                                             | `data-model.objectschema.plan-verification`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.changeset-impact-analysis`                                                                                             | `business.businessservice.changeset-review`                         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.changeset-impact-analysis`                                                                                             | `product.feature.changeset-impact-tab`                              | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.changeset-impact-analysis`                                                                                             | `motivation.requirement.each-review-change-reads-on-its-own`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.changeset-model-overlay`                                                                                               | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.changeset-model-overlay`                                                                                               | `product.feature.c4-changeset-overlay`                              | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.changeset-model-overlay`                                                                                               | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.changeset-op-rows`                                                                                                     | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.changeset-purpose`                                                                                                     | `business.businessservice.changeset-review`                         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.changeset-purpose`                                                                                                     | `motivation.requirement.only-the-servers-allowed-moves-are-offered` | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.changeset-purpose`                                                                                                     | `ux.view.changesets-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.changeset-review-model`                                                                                                | `data-model.objectschema.commit-body`                               | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.changeset-review-model`                                                                                                | `data-model.objectschema.review-decision`                           | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.changeset-review-model`                                                                                                | `business.businessservice.changeset-review`                         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.softwarecapability`                 | `application.applicationservice.changeset-review-model`                                                                                                | `product.softwarecapability.changeset-review`                       | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.changeset-review-model`                                                                                                | `motivation.requirement.each-review-change-reads-on-its-own`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.business.businessprocess`                     | `application.applicationservice.changeset-review-model`                                                                                                | `business.businessprocess.changeset-review-flow`                    | `business`    | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.changeset-review-model`                                                                                                | `ux.view.apply-review`                                              | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.chat-adapter`                                                                                                          | `data-model.objectschema.chat-message`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.chat-adapter`                                                                                                          | `data-model.objectschema.tool-invocation-content`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.chat-adapter`                                                                                                          | `ux.view.dr-bot-chat-drawer`                                        | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.chat-anchor`                                                                                                           | `business.businessservice.ai-assisted-architecture-chat`            | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.chat-anchor`                                                                                                           | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.chat-anchor`                                                                                                           | `ux.view.changesets-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.chat-anchor`                                                                                                           | `ux.view.dr-bot-chat-drawer`                                        | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.chat-anchor`                                                                                                           | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.chat-anchor`                                                                                                           | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.chat-context-builder`                                                                                                  | `ux.view.dr-bot-chat-drawer`                                        | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.chat-panel-layout`                                                                                                     | `business.businessservice.ai-assisted-architecture-chat`            | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.chat-panel-layout`                                                                                                     | `ux.view.dr-bot-chat-drawer`                                        | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.chat-service`                                                                                                          | `data-model.objectschema.chat-message`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.chat-service`                                                                                                          | `data-model.objectschema.checkout-ref`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.chat-service`                                                                                                          | `data-model.objectschema.tool-invocation-content`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.softwarecapability`                 | `application.applicationservice.chat-service`                                                                                                          | `product.softwarecapability.model-chat`                             | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.chat-service`                                                                                                          | `motivation.requirement.keep-checkouts-apart-in-one-browser`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.chat-service`                                                                                                          | `ux.view.dr-bot-chat-drawer`                                        | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.chat-validation`                                                                                                       | `data-model.objectschema.chat-message`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.chat-validation`                                                                                                       | `data-model.objectschema.tool-invocation-content`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.chat-validation`                                                                                                       | `business.businessservice.ai-assisted-architecture-chat`            | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.checkout-scope`                                                                                                        | `data-model.objectschema.checkout-ref`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.checkout-scope`                                                                                                        | `motivation.requirement.keep-checkouts-apart-in-one-browser`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.business.businessprocess`                     | `application.applicationservice.checkout-scope`                                                                                                        | `business.businessprocess.changeset-review-flow`                    | `business`    | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.commit-progress`                                                                                                       | `data-model.objectschema.commit-progress`                           | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.commit-progress`                                                                                                       | `product.feature.per-change-review`                                 | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.commit-progress`                                                                                                       | `motivation.requirement.apply-shows-commit-progress`                | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.deployment-view`                                                                                                       | `product.feature.c4-deployment-diagram`                             | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.deployment-view`                                                                                                       | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.business.businessprocess`                     | `application.applicationservice.generated-api-client`                                                                                                  | `business.businessprocess.changeset-review-flow`                    | `business`    | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.graph-viewport-key`                                                                                                    | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.history-policy`                                                                                                        | `data-model.objectschema.graph-move`                                | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.history-policy`                                                                                                        | `product.feature.c4-architecture-diagrams`                          | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.history-policy`                                                                                                        | `product.feature.changeset-impact-tab`                              | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.history-policy`                                                                                                        | `product.feature.model-graph-view`                                  | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.history-policy`                                                                                                        | `motivation.requirement.back-and-forward-replay-graph-moves`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.json-rpc-handler`                                                                                                      | `data-model.objectschema.json-rpc-request`                          | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.serves.business.businessprocess`                     | `application.applicationservice.json-rpc-handler`                                                                                                      | `business.businessprocess.real-time-model-synchronization`          | `business`    | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.layer-domain-palette`                                                                                                  | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.layer-domain-palette`                                                                                                  | `motivation.requirement.viewer-covers-every-spec-layer`             | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.layer-domain-palette`                                                                                                  | `ux.view.apply-review`                                              | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.layer-domain-palette`                                                                                                  | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.layer-domain-palette`                                                                                                  | `ux.view.inspector-drawer`                                          | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.layer-domain-palette`                                                                                                  | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.layer-domain-palette`                                                                                                  | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.layer-domain-palette`                                                                                                  | `ux.view.topbar-search`                                             | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.layered-reach`                                                                                                         | `product.feature.cross-layer-follow`                                | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.layered-reach`                                                                                                         | `ux.view.inspector-drawer`                                          | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.load-state`                                                                                                            | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.load-state`                                                                                                            | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.mapped-graph-client`                                                                                                   | `data-model.objectschema.mapped-graph`                              | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.mapped-graph-client`                                                                                                   | `product.feature.c4-architecture-diagrams`                          | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.mapped-graph-client`                                                                                                   | `motivation.requirement.architecture-reads-as-c4-diagrams`          | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.mapped-graph-client`                                                                                                   | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.markdown-excerpt`                                                                                                      | `business.businessservice.changeset-review`                         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.model-graph-transform`                                                                                                 | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.softwarecapability`                 | `application.applicationservice.model-graph-transform`                                                                                                 | `product.softwarecapability.model-visualization`                    | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.business.businessprocess`                     | `application.applicationservice.model-graph-transform`                                                                                                 | `business.businessprocess.changeset-review-flow`                    | `business`    | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.model-graph-transform`                                                                                                 | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.model-graph-transform`                                                                                                 | `ux.view.inspector-drawer`                                          | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.model-graph-transform`                                                                                                 | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.model-graph-transform`                                                                                                 | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.nav-tree-changeset-groups`                                                                                             | `product.feature.nav-tree-changeset-groups`                         | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.nav-tree-groups`                                                                                                       | `product.feature.nav-tree-type-groups`                              | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.node-type-label`                                                                                                       | `business.businessservice.schema-exploration`                       | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.node-type-label`                                                                                                       | `product.feature.model-view-by-type`                                | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.node-type-label`                                                                                                       | `product.feature.nav-tree-type-groups`                              | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.node-type-label`                                                                                                       | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.page-data-builder`                                                                                                     | `product.feature.page-view`                                         | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.plan-verification`                                                                                                     | `data-model.objectschema.plan-verification`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.plan-verification`                                                                                                     | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.plan-verification`                                                                                                     | `product.feature.c4-plan-vs-as-built`                               | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.plan-verification`                                                                                                     | `motivation.requirement.plan-outcome-reads-as-architecture`         | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.plan-verification`                                                                                                     | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.relationship-derivation`                                                                                               | `ux.view.inspector-drawer`                                          | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.search-index`                                                                                                          | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.search-index`                                                                                                          | `business.businessservice.schema-exploration`                       | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.search-index`                                                                                                          | `product.feature.topbar-search`                                     | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.search-index`                                                                                                          | `motivation.requirement.find-anything-by-name`                      | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.search-index`                                                                                                          | `ux.view.topbar-search`                                             | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.shell-params`                                                                                                          | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.shell-params`                                                                                                          | `product.feature.changeset-impact-tab`                              | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.shell-params`                                                                                                          | `product.feature.model-graph-view`                                  | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.shell-params`                                                                                                          | `motivation.requirement.back-and-forward-replay-graph-moves`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.spec-graph-transform`                                                                                                  | `business.businessservice.schema-exploration`                       | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.softwarecapability`                 | `application.applicationservice.spec-graph-transform`                                                                                                  | `product.softwarecapability.schema-exploration`                     | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.spec-graph-transform`                                                                                                  | `ux.view.inspector-drawer`                                          | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.spec-graph-transform`                                                                                                  | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.spec-graph-transform`                                                                                                  | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.structural-predicate-classifier`                                                                                       | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.structural-predicate-classifier`                                                                                       | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.type-bands`                                                                                                            | `data-model.objectschema.plan-verification`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.type-bands`                                                                                                            | `product.feature.model-view-by-type`                                | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.use-annotations`                                                                                                       | `business.businessservice.model-annotation`                         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.softwarecapability`                 | `application.applicationservice.use-annotations`                                                                                                       | `product.softwarecapability.model-annotation`                       | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.accesses.business.businessobject`                    | `application.applicationservice.use-c4model`                                                                                                           | `business.businessobject.changeset`                                 | `business`    | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-c4model`                                                                                                           | `data-model.objectschema.c4-diff`                                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-c4model`                                                                                                           | `data-model.objectschema.c4-model`                                  | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-c4model`                                                                                                           | `data-model.objectschema.c4-plan-comparison`                        | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-c4model`                                                                                                           | `data-model.objectschema.c4-view`                                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-c4model`                                                                                                           | `data-model.objectschema.changeset-detail`                          | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.use-c4model`                                                                                                           | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.use-c4model`                                                                                                           | `product.feature.c4-architecture-diagrams`                          | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-c4model`                                                                                                           | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.business.businessobject`                    | `application.applicationservice.use-changeset-review`                                                                                                  | `business.businessobject.changeset`                                 | `business`    | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.use-changeset-review`                                                                                                  | `business.businessservice.changeset-review`                         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.use-changeset-review`                                                                                                  | `product.feature.per-change-review`                                 | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.use-changeset-review`                                                                                                  | `motivation.requirement.each-review-change-reads-on-its-own`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-changesets`                                                                                                        | `data-model.objectschema.changeset-action-result`                   | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-changesets`                                                                                                        | `data-model.objectschema.changeset-summary`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-changesets`                                                                                                        | `data-model.objectschema.plan-verification`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.use-changesets`                                                                                                        | `business.businessservice.changeset-review`                         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.use-changesets`                                                                                                        | `motivation.requirement.writing-in-progress-shows-before-apply`     | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.business.businessprocess`                     | `application.applicationservice.use-changesets`                                                                                                        | `business.businessprocess.changeset-review-flow`                    | `business`    | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-changesets`                                                                                                        | `ux.view.changesets-view`                                           | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-edge-interaction`                                                                                                  | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-edge-interaction`                                                                                                  | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-hover-dwell`                                                                                                       | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-hover-dwell`                                                                                                       | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-model`                                                                                                             | `data-model.objectschema.plan-verification`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.use-model`                                                                                                             | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.business.businessprocess`                     | `application.applicationservice.use-model`                                                                                                             | `business.businessprocess.changeset-review-flow`                    | `business`    | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-model`                                                                                                             | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-model`                                                                                                             | `ux.view.inspector-drawer`                                          | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-model`                                                                                                             | `ux.view.topbar-search`                                             | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-projects`                                                                                                          | `ux.view.checkout-picker-view`                                      | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.use-spec`                                                                                                              | `business.businessservice.schema-exploration`                       | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-spec`                                                                                                              | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-spec`                                                                                                              | `ux.view.inspector-drawer`                                          | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-spec`                                                                                                              | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-spec`                                                                                                              | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-spec`                                                                                                              | `ux.view.topbar-search`                                             | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.use-tier1`                                                                                                             | `product.feature.tier1-mode-and-routing`                            | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.use-tier1`                                                                                                             | `product.feature.tier1-spend-panel`                                 | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.use-tier1`                                                                                                             | `product.feature.tier1-warming-progress`                            | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.business.businessprocess`                     | `application.applicationservice.use-type-name`                                                                                                         | `business.businessprocess.changeset-review-flow`                    | `business`    | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.use-viewport-history`                                                                                                  | `data-model.objectschema.graph-move`                                | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.use-viewport-history`                                                                                                  | `motivation.requirement.back-and-forward-replay-graph-moves`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-viewport-history`                                                                                                  | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-viewport-history`                                                                                                  | `ux.view.model-view`                                                | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.use-viewport-history`                                                                                                  | `ux.view.schema-view`                                               | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.verdict-styles`                                                                                                        | `data-model.objectschema.plan-verification`                         | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.realizes.business.businessservice`                   | `application.applicationservice.verdict-styles`                                                                                                        | `business.businessservice.architecture-model-visualization`         | `business`    | `realizes`   | many-to-many | medium   |
| `application.applicationservice.realizes.product.feature`                            | `application.applicationservice.verdict-styles`                                                                                                        | `product.feature.c4-plan-vs-as-built`                               | `product`     | `realizes`   | many-to-many | medium   |
| `application.applicationservice.serves.ux.view`                                      | `application.applicationservice.verdict-styles`                                                                                                        | `ux.view.architecture-view`                                         | `ux`          | `serves`     | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.web-socket-client`                                                                                                     | `data-model.objectschema.web-socket-event-map`                      | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.accesses.data-model.objectschema`                    | `application.applicationservice.web-socket-client`                                                                                                     | `data-model.objectschema.web-socket-message`                        | `data-model`  | `accesses`   | many-to-many | medium   |
| `application.applicationservice.satisfies.motivation.requirement`                    | `application.applicationservice.web-socket-client`                                                                                                     | `motivation.requirement.keep-checkouts-apart-in-one-browser`        | `motivation`  | `satisfies`  | many-to-many | medium   |
| `application.applicationservice.serves.business.businessprocess`                     | `application.applicationservice.web-socket-client`                                                                                                     | `business.businessprocess.real-time-model-synchronization`          | `business`    | `serves`     | many-to-many | medium   |
| `b7775f1a-2418-4c7a-84aa-997efd658a97-realizes-35295e18-08a8-4ca0-ada3-40a017cb4318` | `b7775f1a-2418-4c7a-84aa-997efd658a97`                                                                                                                 | `35295e18-08a8-4ca0-ada3-40a017cb4318`                              | `business`    | `realizes`   | unknown      | unknown  |
| `b7775f1a-2418-4c7a-84aa-997efd658a97-requires-a47870bf-898b-425f-9f73-92663193355a` | `b7775f1a-2418-4c7a-84aa-997efd658a97`                                                                                                                 | `a47870bf-898b-425f-9f73-92663193355a`                              | `security`    | `requires`   | unknown      | unknown  |
| `b7775f1a-2418-4c7a-84aa-997efd658a97-serves-83c81f34-4376-4ff9-8fb4-98f3ecbc6d68`   | `b7775f1a-2418-4c7a-84aa-997efd658a97`                                                                                                                 | `83c81f34-4376-4ff9-8fb4-98f3ecbc6d68`                              | `business`    | `serves`     | unknown      | unknown  |
| `fbd68c51-36fa-48ef-b381-5599d2678a90-serves-83c81f34-4376-4ff9-8fb4-98f3ecbc6d68`   | `fbd68c51-36fa-48ef-b381-5599d2678a90`                                                                                                                 | `83c81f34-4376-4ff9-8fb4-98f3ecbc6d68`                              | `business`    | `serves`     | unknown      | unknown  |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.architecture-entry-step`                                                                                                          | `application.applicationservice.c4-link-resolution`                 | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.architecture-entry-step`                                                                                                          | `application.applicationservice.c4-model-transform`                 | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.architecture-entry-step`                                                                                                          | `application.applicationservice.use-c4model`                        | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.change-review-step`                                                                                                               | `application.applicationservice.changeset-review-model`             | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.change-review-step`                                                                                                               | `application.applicationservice.use-changeset-review`               | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.changeset-apply-step`                                                                                                             | `application.applicationservice.changeset-drift`                    | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.changeset-apply-step`                                                                                                             | `application.applicationservice.commit-progress`                    | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.changeset-inbox-step`                                                                                                             | `application.applicationservice.changeset-purpose`                  | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.changeset-inbox-step`                                                                                                             | `application.applicationservice.use-changesets`                     | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.changeset-overlay-step`                                                                                                           | `application.applicationservice.c4-changeset-diff`                  | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.changeset-overlay-step`                                                                                                           | `application.applicationservice.c4-plan-comparison`                 | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.changeset-overlay-step`                                                                                                           | `application.applicationservice.changeset-model-overlay`            | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.checkout-choice-step`                                                                                                             | `application.applicationservice.checkout-scope`                     | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.checkout-link-step`                                                                                                               | `application.applicationservice.checkout-scope`                     | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.checkout-switch-step`                                                                                                             | `application.applicationservice.checkout-scope`                     | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.checkout-switch-step`                                                                                                             | `application.applicationservice.use-projects`                       | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.cli-link-step`                                                                                                                    | `application.applicationservice.use-changesets`                     | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.cli-link-step`                                                                                                                    | `application.applicationservice.use-model`                          | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.deployment-reading-step`                                                                                                          | `application.applicationservice.deployment-view`                    | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.diagram-export-step`                                                                                                              | `application.applicationservice.c4-diagram-export`                  | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.dr-bot-open-step`                                                                                                                 | `application.applicationservice.chat-anchor`                        | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.dr-bot-open-step`                                                                                                                 | `application.applicationservice.chat-panel-layout`                  | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.dr-bot-question-step`                                                                                                             | `application.applicationservice.chat-context-builder`               | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.dr-bot-question-step`                                                                                                             | `application.applicationservice.chat-service`                       | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.element-page-step`                                                                                                                | `application.applicationservice.neighborhood-graph`                 | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.element-page-step`                                                                                                                | `application.applicationservice.page-data-builder`                  | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.element-selection-step`                                                                                                           | `application.applicationservice.nav-tree-groups`                    | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.element-selection-step`                                                                                                           | `application.applicationservice.search-index`                       | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.impact-check-step`                                                                                                                | `application.applicationservice.changeset-impact-analysis`          | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.inspector-reading-step`                                                                                                           | `application.applicationservice.layered-reach`                      | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.inspector-reading-step`                                                                                                           | `application.applicationservice.relationship-derivation`            | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.inspector-reading-step`                                                                                                           | `application.applicationservice.use-annotations`                    | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.level-drill-down-step`                                                                                                            | `application.applicationservice.c4-view-scoping`                    | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.model-entry-step`                                                                                                                 | `application.applicationservice.model-graph-transform`              | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.model-entry-step`                                                                                                                 | `application.applicationservice.use-model`                          | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.model-entry-step`                                                                                                                 | `application.applicationservice.use-spec`                           | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.picker-entry-step`                                                                                                                | `application.applicationservice.use-projects`                       | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.post-auth-model-entry-step`                                                                                                       | `application.applicationservice.use-model`                          | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.post-auth-model-entry-step`                                                                                                       | `application.applicationservice.use-spec`                           | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.schema-lookup-step`                                                                                                               | `application.applicationservice.spec-graph-transform`               | `application` | `uses`       | many-to-many | medium   |
| `navigation.flowstep.uses.application.applicationservice`                            | `navigation.flowstep.schema-lookup-step`                                                                                                               | `application.applicationservice.use-spec`                           | `application` | `uses`       | many-to-many | medium   |
| `navigation.route.uses.application.applicationservice`                               | `navigation.route.checkout-shell-route`                                                                                                                | `application.applicationservice.checkout-scope`                     | `application` | `uses`       | many-to-many | medium   |
| `navigation.route.uses.application.applicationservice`                               | `navigation.route.checkout-shell-route`                                                                                                                | `application.applicationservice.history-policy`                     | `application` | `uses`       | many-to-many | medium   |
| `technology.node.serves.application.applicationcomponent`                            | `technology.node.dr-serve-e2e`                                                                                                                         | `application.applicationcomponent.embedded-viewer-spa`              | `application` | `serves`     | many-to-many | medium   |
| `technology.node.serves.application.applicationcomponent`                            | `technology.node.dr-serve-installed-cli`                                                                                                               | `application.applicationcomponent.embedded-viewer-spa`              | `application` | `serves`     | many-to-many | medium   |
| `technology.node.serves.application.applicationcomponent`                            | `technology.node.vite-dev-server`                                                                                                                      | `application.applicationcomponent.embedded-viewer-spa`              | `application` | `serves`     | many-to-many | medium   |
| `technology.technologyservice.serves.application.applicationservice`                 | `technology.technologyservice.dr-cli-rest-server`                                                                                                      | `application.applicationservice.mapped-graph-client`                | `application` | `serves`     | many-to-many | medium   |
| `technology.technologyservice.serves.application.applicationservice`                 | `technology.technologyservice.web-socket-model-service`                                                                                                | `application.applicationservice.commit-progress`                    | `application` | `serves`     | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.a-page-load-asks-for-projects-checkouts-and-changesets-once-however-many-components-read-them`                                 | `application.applicationservice.use-changesets`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.annotations-mutations-invalidate-refetch-create-adds-an-annotation-and-the-element-list-refetches-2bad9889`                    | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.annotations-mutations-invalidate-refetch-delete-removes-an-annotation-and-the-list-refetches-cdc2828e`                         | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.annotations-mutations-invalidate-refetch-patch-updates-content-resolved-and-the-list-reflects-it-accf90b4`                     | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.architecture-canvas-drills-from-a-container-into-its-components-and-back`                                                      | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.architecture-canvas-opens-on-the-system-context-the-system-as-one-box-with-who-and-what-is-around-it`                          | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.architecture-canvas-opens-on-the-system-context-the-system-as-one-box-with-who-and-what-is-around-it`                          | `application.applicationservice.use-c4model`                        | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.architecture-canvas-shows-the-default-container-when-the-components-level-has-no-scope`                                        | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.architecture-view-c4-diagrams-export-downloads-each-format-named-after-the-diagram-overlaid-with-e3a85da6`                     | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.architecture-view-c4-diagrams-export-the-open-export-menu-passes-axe-wcag-2-1-aa-on-the-tone-canvas`                           | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.architecture-view-c4-diagrams-plan-vs-as-built-changeset-built-draws-the-plan-with-each-box-marked-2b95f6b0`                   | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.architecture-view-c4-diagrams-plan-vs-as-built-changeset-built-the-compared-component-diagram-7d7d8a3a`                        | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.architecture-view-c4-diagrams-selecting-a-box-pushes-a-history-entry-619-a-source-link-opens-the-9912d25c`                     | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-state-c4-level-scope-selected-box-does-not-persist-the-c4-level-scope-or-9202dcca`                           | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-state-c4-level-scope-selected-box-keeps-a-scope-only-at-the-component-level`                                 | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-state-c4-level-scope-selected-box-select-c4-and-restore-c4-are-not-navigations`                              | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-state-c4-level-scope-selected-box-show-c4-opens-a-diagram-as-a-navigation-and-e568ecee`                      | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-does-not-persist-the-overlaid-changeset-48c2b3f6`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-never-touches-the-changesets-views-own-c01a8495`                      | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-restore-c4-sets-the-overlay-from-the-url-a1e3f568`                    | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-show-c4-keeps-the-overlay-across-levels-871930ff`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-show-c4-overlay-is-a-navigation-that-keeps-cfbb68d8`                  | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-show-c4-overlay-with-the-changeset-already-fe65933a`                  | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-starts-with-no-changeset-overlaid`                                    | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-architecture-each-box-selected-is-a-step-a-settled-zoom-b78fac95`                      | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-changesets-review-each-change-opened-is-a-step-seq`                                    | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-impact-each-focus-is-a-step-and-a-copied-url-reopens-it`                               | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-model-a-nav-tree-selection-and-the-recentre-it-causes-make-2e269812`                   | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-model-by-type-lanes-opening-a-folded-lane-is-a-step`                                   | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-section-model-model-schema-each-node-clicked-is-a-step-f71a3612`                       | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-chat-context-describes-a-schema-node-type-and-a-relationship`                                                            | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-chat-context-describes-the-selected-changeset-in-the-changesets-view`                                                    | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-chat-context-in-the-architecture-view-names-the-changeset-laid-over-the-diagram-how-it-is-0bfed332`                      | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-chat-context-in-the-architecture-view-names-the-diagram-and-the-selected-box-with-the-model-bb8d387b`                    | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-chat-context-in-the-architecture-view-returns-null-before-the-c4-model-is-known`                                         | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-chat-context-in-the-architecture-view-says-when-nothing-is-selected-and-that-a-stand-in-box-c4e9cc39`                    | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-chat-context-names-the-selected-element-by-display-name-dotted-id-type-and-uuid`                                         | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-chat-context-returns-null-when-nothing-is-open-beyond-the-view`                                                          | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-chat-context-says-when-only-a-layer-is-open`                                                                             | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-diff-lines-add-null-before-all-lines-are-added`                                                                          | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-diff-lines-both-sides-null-empty-diff`                                                                                   | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-diff-lines-delete-null-after-all-lines-are-removed`                                                                      | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-diff-lines-update-unchanged-lines-drop-out-only-diffed-lines-appear`                                                     | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-model-index-445-link-resolution-regression-exercises-both-endpoint-forms-links-reference-a4b0d394`                       | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-model-index-445-link-resolution-regression-has-zero-dotted-id-collisions-across-the-model`                               | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-model-index-445-link-resolution-regression-indexes-every-node-under-both-its-uuid-and-its-cb640c5b`                      | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-model-index-445-link-resolution-regression-resolve-endpoint-returns-undefined-for-an-unknown-ab483634`                   | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-model-index-445-link-resolution-regression-resolves-all-445-link-endpoints-zero-unresolved`                              | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-model-index-445-link-resolution-regression-the-fixture-really-has-285-nodes-and-445-links`                               | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-model-layered-index-indexes-every-element-in-the-dr-layers-in-spec-order`                                                | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-model-layered-index-resolves-every-link-endpoint-uuid-or-dotted-id-no-dangling-edges`                                    | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-a-cascaded-change-needs-no-decision-of-its-own`                                                             | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-cascades-a-dropped-add-to-its-links-and-updates-and-drops-only-the-explicit-seq-e16da9a7`                   | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-counts-a-link-between-two-kept-deletes-once`                                                                | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-flags-a-dropped-link-delete-whose-element-a-kept-delete-removes-and-holds-apply`                            | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-holds-apply-while-a-blocked-delete-is-undecided`                                                            | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-ignores-a-decision-on-a-change-revised-after-it`                                                            | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-is-ready-once-every-change-is-kept-or-dropped-the-body-still-names-both-lists`                              | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-lets-apply-land-undecided-changes-as-kept-the-body-drops-and-deletes-only-what-was-decided`                 | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-names-link-ends-from-the-changesets-own-adds-when-the-model-lacks-them`                                     | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-previews-the-cascade-into-a-cancel-out-pair-member-as-the-server-drops-it`                                  | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-re-opens-a-kept-delete-that-gained-a-blocker-since-it-was-kept-here`                                        | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-sends-kept-blocked-deletes-as-delete-blocked-links-and-counts-their-links`                                  | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.build-review-model-tallies-decisions-and-is-not-ready-while-changes-are-undecided`                                             | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-changeset-overlay-applied-changeset-shown-reverted-opens-no-model-view-link-from-a-box-whose-c399f26f`                      | `application.applicationservice.use-c4model`                        | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-marks-a-comparison-marks-a-card-with-its-verdict-and-wins-over-an-overlay`                                          | `application.applicationservice.c4-diagram-marks`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-marks-an-overlay-gives-an-arrow-its-op-colour-and-for-an-export-the-dash-the-canvas-d055955e`                       | `application.applicationservice.c4-diagram-marks`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-marks-an-overlay-marks-a-card-with-its-op-outline-glyph-and-words-and-a-box-whose-parts-954d6db6`                   | `application.applicationservice.c4-diagram-marks`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-marks-as-c4-export-marks-carries-the-same-status-glyph-and-words-with-each-colour-77f111b4`                         | `application.applicationservice.c4-diagram-marks`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-marks-as-c4-export-marks-takes-a-comparisons-verdicts-and-roll-ups-never-the-overlays`                              | `application.applicationservice.c4-diagram-marks`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-marks-change-counts-629-exports-the-same-chip-and-count`                                                            | `application.applicationservice.c4-diagram-marks`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-marks-change-counts-629-never-counts-on-a-comparison-mark`                                                          | `application.applicationservice.c4-diagram-marks`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-marks-change-counts-629-puts-the-count-on-a-boxs-chip-and-in-its-words-and-leaves-it-off-602629c2`                  | `application.applicationservice.c4-diagram-marks`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-marks-change-counts-629-puts-the-count-on-an-arrow-past-one-in-its-words-and-as-the-c45f920d`                       | `application.applicationservice.c4-diagram-marks`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-viewport-history-619-reports-a-dwell-once-a-zoom-has-been-still-for-c4-dwell-ms-not-20219c5b`                       | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-viewport-history-619-reports-a-non-silent-set-viewport-as-imperative-and-its-mount-fit-75d88e00`                    | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-viewport-history-619-restores-a-viewport-silently-the-world-point-lands-mid-container-b420770f`                     | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-viewport-history-619-starts-at-initial-viewport-instead-of-the-fit`                                                 | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-diagram-viewport-history-619-treats-a-double-click-as-one-step-the-second-click-does-not-undo-2d1220e2`                     | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-c4-plant-uml-keeps-identifiers-valid-and-unique-and-quotes-safe`                                                     | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-c4-plant-uml-keeps-identifiers-valid-and-unique-and-quotes-safe`                                                     | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-c4-plant-uml-keeps-identifiers-valid-and-unique-and-quotes-safe`                                                     | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-c4-plant-uml-puts-a-component-diagram-inside-its-container-and-writes-marks-as-tags-with-09987d4d`                   | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-c4-plant-uml-puts-a-component-diagram-inside-its-container-and-writes-marks-as-tags-with-09987d4d`                   | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-c4-plant-uml-puts-a-container-diagram-inside-the-system-boundary-with-a-data-store-and-an-f56309ca`                  | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-c4-plant-uml-puts-a-container-diagram-inside-the-system-boundary-with-a-data-store-and-an-f56309ca`                  | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-c4-plant-uml-writes-a-context-diagram-with-the-level-include-each-element-by-kind-and-no-9800b42e`                   | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-c4-plant-uml-writes-a-context-diagram-with-the-level-include-each-element-by-kind-and-no-9800b42e`                   | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-names-and-colours-draws-a-png-at-2x-or-smaller-when-that-canvas-would-be-too-large-for-a-e88df82f`                   | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-names-and-colours-names-a-file-after-the-diagram`                                                                    | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-names-and-colours-names-a-file-after-the-diagram`                                                                    | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-names-and-colours-reads-heimdalls-token-values-as-hex`                                                               | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-structurizr-dsl-gives-a-component-view-whose-scope-has-no-container-the-unassigned-one`                              | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-structurizr-dsl-keeps-sibling-names-unique-as-structurizr-requires`                                                  | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-structurizr-dsl-keeps-sibling-names-unique-as-structurizr-requires`                                                  | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-structurizr-dsl-nests-a-component-view-inside-its-container-and-writes-marks-as-tags-with-6f7fb30f`                  | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-structurizr-dsl-nests-a-component-view-inside-its-container-and-writes-marks-as-tags-with-6f7fb30f`                  | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-structurizr-dsl-writes-a-container-view-of-the-system-including-exactly-the-drawn-elements`                          | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-structurizr-dsl-writes-a-container-view-of-the-system-including-exactly-the-drawn-elements`                          | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-structurizr-dsl-writes-a-system-context-view-with-people-and-external-systems-outside-the-333082e7`                  | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-structurizr-dsl-writes-a-system-context-view-with-people-and-external-systems-outside-the-333082e7`                  | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-draws-a-mark-as-an-outline-a-chip-with-its-glyph-and-words-and-a-dashed-coloured-arrow`                          | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-draws-a-mark-as-an-outline-a-chip-with-its-glyph-and-words-and-a-dashed-coloured-arrow`                          | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-draws-an-overlays-change-counts-as-the-screen-does-on-the-chip-and-at-the-end-of-the-b74031ee`                   | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-draws-an-overlays-change-counts-as-the-screen-does-on-the-chip-and-at-the-end-of-the-b74031ee`                   | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-draws-the-boundary-a-card-per-element-and-an-arrow-per-relationship-nothing-more`                                | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-draws-the-boundary-a-card-per-element-and-an-arrow-per-relationship-nothing-more`                                | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-escapes-the-text-it-draws`                                                                                       | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-escapes-the-text-it-draws`                                                                                       | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-escapes-the-text-it-draws`                                                                                       | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-has-no-boundary-on-a-context-diagram`                                                                            | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-has-no-boundary-on-a-context-diagram`                                                                            | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-export-svg-wraps-a-long-name-at-words-and-ends-what-is-left-over-with-an-ellipsis`                                          | `application.applicationservice.c4-diagram-export`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-a-marked-arrow-label-cuts-the-glyph-and-labels-never-the-count`                                                      | `application.applicationservice.c4-diagram-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-draws-a-context-diagram-without-a-boundary`                                                                          | `application.applicationservice.c4-diagram-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-draws-a-context-diagram-without-a-boundary`                                                                          | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-is-pure-the-same-view-lays-out-the-same`                                                                             | `application.applicationservice.c4-diagram-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-is-the-canvass-graph-the-boundary-is-a-group-of-the-in-scope-cards-outside-cards-and-21a13a44`                       | `application.applicationservice.c4-diagram-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-keeps-every-label-inside-the-diagram`                                                                                | `application.applicationservice.c4-diagram-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-labels-an-arrow-with-its-predicates-and-past-one-link-a-count`                                                       | `application.applicationservice.c4-diagram-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-lays-out-nothing-for-an-empty-view`                                                                                  | `application.applicationservice.c4-diagram-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-lays-out-nothing-for-an-empty-view`                                                                                  | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-places-every-element-inside-its-boundary-and-everything-else-outside-it`                                             | `application.applicationservice.c4-diagram-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-places-every-element-inside-its-boundary-and-everything-else-outside-it`                                             | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-routes-one-arrow-per-relationship-from-box-edge-to-box-edge-with-a-label`                                            | `application.applicationservice.c4-diagram-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-layout-routes-one-arrow-per-relationship-from-box-edge-to-box-edge-with-a-label`                                            | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-containment-leaves-unowned-components-unassigned-when-the-model-has-several-application-d0eced5c`                     | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-containment-nests-components-by-composes-and-puts-unowned-ones-in-the-app-container`                                  | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-containment-never-closes-a-containment-cycle`                                                                         | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-containment-puts-an-element-several-parents-claim-under-their-nearest-common-ancestor`                                | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-containment-reads-ux-views-sub-views-and-library-components-as-components-nested-by-421176fc`                         | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-containment-stands-in-a-container-when-the-model-has-none-and-says-so`                                                | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-elements-and-identity-gives-a-container-its-technology-from-the-model-and-a-component-the-ef081318`                   | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-elements-and-identity-merges-a-persona-and-its-business-role-into-one-person`                                         | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-elements-and-identity-reads-an-actor-by-its-type-and-one-external-system-for-a-same-named-820f1737`                   | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-of-the-real-fixture-accounts-for-every-model-element-a-c4-element-folded-onto-one-a-7bd2b577`                         | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-of-the-real-fixture-places-every-element-in-exactly-one-parent-chain-that-ends-at-the-1523f51b`                       | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-relationships-derives-the-arrows-the-model-holds-as-a-two-link-path`                                                  | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-relationships-folds-what-is-not-a-c4-element-onto-the-one-it-tests-or-references-and-31f28e39`                        | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-relationships-keeps-the-source-ids-of-every-element-and-relationship`                                                 | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-model-relationships-turns-serves-round-so-every-arrow-reads-as-a-use`                                                       | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-plan-comparison-never-offers-to-compare-a-plan-with-an-as-built-changeset-that-isnt-its-own-69e914fd`                       | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-plan-comparison-the-changeset-bar-offers-the-comparison-for-a-plan-with-a-verification-record-a60e1aaa`                     | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-levels-container-the-containers-inside-the-system-boundary`                                                           | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-levels-context-the-system-as-one-box-with-every-person-and-external-system`                                           | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-levels-keeps-technology-elements-out-of-context-and-container-diagrams`                                               | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-lifting-caps-the-outside-of-a-component-diagram-at-the-most-linked-and-says-how-many-it-f2c645dc`                     | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-lifting-caps-the-outside-of-a-component-diagram-at-the-most-linked-and-says-how-many-it-f2c645dc`                     | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-lifting-lifts-an-outside-neighbour-to-its-nearest-visible-ancestor-and-counts-the-links`                              | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-lifting-merges-several-links-between-one-pair-into-one-arrow-with-a-count-and-its-labels`                             | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-lifting-merges-several-links-between-one-pair-into-one-arrow-with-a-count-and-its-labels`                             | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-scope-falls-back-to-the-default-container-for-an-unknown-or-part-less-scope`                                          | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-scope-falls-back-to-the-default-container-for-an-unknown-or-part-less-scope`                                          | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-scope-keys-a-view-by-its-content`                                                                                     | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-scope-lists-every-element-with-parts-for-the-nav-tree-nested-as-the-model-nests-them`                                 | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4-views-scope-names-a-level-by-its-scope-and-parses-a-level-from-a-url`                                                       | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4diagram-drawing-draws-no-boundary-on-a-context-diagram`                                                                      | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4diagram-drawing-draws-the-boundary-a-card-per-element-and-a-labelled-edge-per-relationship`                                  | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4diagram-drawing-marks-the-selected-card-and-the-arrows-that-touch-it`                                                        | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4diagram-drawing-selects-a-card-on-click-clears-it-on-a-second-click-and-opens-one-from-its-parts-0c452f03`                   | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4diagram-keyboard-clears-the-selection-with-escape`                                                                           | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4diagram-keyboard-keeps-the-cards-to-one-tab-stop`                                                                            | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.c4diagram-keyboard-moves-between-cards-with-the-arrow-keys-and-drills-in-with-enter`                                           | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.cancel-pairs-folds-an-element-add-and-its-delete-an-update-between-stays-a-change-to-decide`                                   | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.cancel-pairs-leaves-a-delete-of-a-model-element-no-earlier-add-alone`                                                          | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.cancel-pairs-never-folds-a-delete-that-has-blockers-it-stays-a-blocked-delete-to-resolve`                                      | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.cancel-pairs-pairs-the-fixtures-four-link-adds-that-a-later-link-delete-removes`                                               | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.canvas-first-load-in-the-schema-view-waits-on-the-spec-loading-and-no-node-type-count-until-it-a506272e`                       | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.canvas-first-load-keeps-its-graph-and-count-through-a-background-refetch-no-flash-back-to-loading`                             | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.canvas-first-load-says-the-model-could-not-be-loaded-when-its-first-read-fails`                                                | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.canvas-first-load-says-the-spec-could-not-be-loaded-when-the-schema-views-first-read-fails`                                    | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.canvas-first-load-shows-loading-and-no-element-count-until-the-model-answers`                                                  | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.canvas-first-load-shows-loading-in-page-mode-instead-of-a-page-built-from-nothing`                                             | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.cap-bands-always-keeps-the-selection-and-shows-a-whole-lane-once-it-is-expanded`                                               | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.cap-bands-folds-a-lane-over-the-cap-into-a-n-more-node-keeping-the-most-linked`                                                | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.card-short-card-shortj-j`                                                                                                      | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.change-detail-add-of-an-element-added-type`                                                                                    | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.change-detail-delete-of-an-element-removed-type`                                                                               | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.change-detail-relationship-add-added-relationship`                                                                             | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.change-detail-relationship-delete-removed-relationship`                                                                        | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.change-detail-update-lists-the-changed-top-level-fields`                                                                       | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.change-detail-update-with-3-changed-fields-shows-n-more`                                                                       | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.change-detail-update-with-no-field-differences-updated-type`                                                                   | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changed-paths-ignores-metadata-id-and-path`                                                                                    | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-action-error-message-falls-back-to-the-raw-body-then-the-error-message`                                              | `application.applicationservice.generated-api-client`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-action-error-message-falls-back-to-the-raw-body-then-the-error-message`                                              | `application.applicationservice.use-changesets`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-action-error-message-returns-the-servers-error-message`                                                              | `application.applicationservice.generated-api-client`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-action-error-message-returns-the-servers-error-message`                                                              | `application.applicationservice.use-changesets`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-drift-folds-the-next-page-of-base-changes-into-what-is-shown`                                                        | `application.applicationservice.changeset-drift`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-drift-keeps-the-details-overlaps-and-base-changes-dropping-malformed-entries`                                        | `application.applicationservice.changeset-drift`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-drift-reads-a-missing-blocks-commit-deprecated-as-false-but-drops-a-non-boolean-one`                                 | `application.applicationservice.changeset-drift`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-drift-reads-a-newer-dr-cli-consequence-and-resolve-per-overlap-not-checked-the-page-8489ed02`                        | `application.applicationservice.changeset-drift`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-drift-reads-no-drift-from-an-older-dr-cli`                                                                           | `application.applicationservice.changeset-drift`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-drift-reads-the-drift-a-commit-landed-over-and-nothing-malformed`                                                    | `application.applicationservice.changeset-drift`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-drift-reads-the-summary-and-drops-a-malformed-drift`                                                                 | `application.applicationservice.changeset-drift`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-drift-reads-when-a-changeset-was-re-baselined-and-drops-a-malformed-record`                                          | `application.applicationservice.changeset-drift`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-drift-tells-a-blocking-drift-from-a-quiet-note-and-an-unchecked-one`                                                 | `application.applicationservice.changeset-drift`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-groups-puts-staged-changesets-in-open-and-every-other-status-in-closed`                                              | `application.applicationservice.nav-tree-changeset-groups`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-groups-puts-staged-changesets-in-open-and-every-other-status-in-closed`                                              | `application.applicationservice.nav-tree-groups`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-groups-returns-both-groups-empty-for-an-empty-list`                                                                  | `application.applicationservice.nav-tree-changeset-groups`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-focus-finds-no-origin-for-an-element-the-model-and-the-changeset-lack`                                        | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-focus-reaches-from-the-focused-element-only-and-still-marks-every-change`                                     | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-focus-records-which-changes-touch-each-element`                                                               | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-net-ops-over-a-sequence-of-changes-cancels-a-relationship-added-and-then-deleted-9c1a5476`                    | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-net-ops-over-a-sequence-of-changes-drops-an-element-the-changeset-adds-and-then-5d507275`                     | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-net-ops-over-a-sequence-of-changes-keeps-an-element-the-changeset-adds-and-then-bdf8a330`                     | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-net-ops-over-a-sequence-of-changes-nets-two-changes-to-one-element`                                           | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-origins-adds-a-staged-element-and-relationship-that-the-model-does-not-have-yet`                              | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-origins-counts-changes-it-cannot-place-instead-of-dropping-them-silently`                                     | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-origins-is-empty-without-changes-or-without-a-model`                                                          | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-origins-marks-every-changed-element-with-its-op-and-relationship-ends-as-relink`                              | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-reach-and-blast-radius-reaches-further-as-follow-grows-and-direct-still-reaches-aa2d8c08`                     | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-reach-and-blast-radius-returns-only-the-reached-subgraph-every-node-reached-every-0780aa71`                   | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-impact-reach-and-blast-radius-summarizes-reached-elements-outside-the-changeset-per-layer-40c51d6e`                  | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-purpose-keeps-known-actions-drops-unknown-ones-and-reads-no-array-as-an-older-dr-cli`                                | `application.applicationservice.changeset-purpose`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-purpose-offers-apply-and-discard-from-the-servers-actions-or-from-a-staged-status-on-an-older-dr-cli`                | `application.applicationservice.changeset-purpose`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-purpose-reads-a-known-purpose-and-ignores-an-unknown-one`                                                            | `application.applicationservice.changeset-purpose`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-purpose-reads-an-upgrade-record-never-applied-reviewed-restored-from-by-hand-discarded`                              | `application.applicationservice.changeset-purpose`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-purpose-sorts-the-inbox-by-purpose-and-pairs-each-verification-record-with-its-plan`                                 | `application.applicationservice.changeset-purpose`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-summary-falls-back-to-the-name-when-stats-are-missing`                                                               | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.changeset-summary-renders-the-additions-modifications-deletions-sentence`                                                      | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-panel-layout-597-fills-an-area-under-720px-and-hides-an-open-drawer`                                                      | `application.applicationservice.chat-panel-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-panel-layout-597-leaves-240px-of-graph-and-fits-the-area-height`                                                          | `application.applicationservice.chat-panel-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-panel-layout-597-sits-at-the-top-right-with-no-drawer`                                                                    | `application.applicationservice.chat-panel-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-panel-layout-597-steps-left-of-an-open-drawer-when-panel-drawer-240px-fit`                                                | `application.applicationservice.chat-panel-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-panel-layout-597-takes-the-drawers-place-when-they-dont-fit`                                                              | `application.applicationservice.chat-panel-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-error-sets-the-store-error-stops-streaming-and-appends-an-error-part`                                        | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-response-chunk-appends-streamed-text-to-the-current-streaming-assistant-message`                             | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-response-chunk-does-not-throw-when-no-streaming-message-exists-logs-a-warning-f9e38281`                      | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-response-chunk-targets-the-streaming-assistant-message-not-an-earlier-non-c683d47f`                          | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-send-timeout-allows-long-tool-heavy-answers-well-over-the-old-60s-cap`                                       | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-thinking-chat-usage-appends-a-thinking-part-with-the-provided-content`                                       | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-thinking-chat-usage-appends-a-usage-part-mapping-snake-case-token-counts-to-camel-45865e0b`                  | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-tool-invoke-adds-a-tool-invocation-keyed-by-tool-use-id-mapping-executingexecuting`                          | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-tool-invoke-completes-a-tool-sent-with-a-tool-use-id-but-no-status-once-the-reply-51e37d9b`                  | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-tool-invoke-in-the-dr-visualize-wire-shape-adds-each-call-as-its-own-tool-part-8142d265`                     | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-tool-invoke-in-the-dr-visualize-wire-shape-marks-a-call-completed-once-the-reply-c09c276a`                   | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-tool-invoke-maps-failed-state-failed-error`                                                                  | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-chat-tool-invoke-updates-an-existing-tool-by-tool-use-id-in-place-completedresult`                                | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-conversation-id-cancels-the-current-conversation-by-id`                                                           | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-conversation-id-sends-the-same-conversation-id-with-every-message-so-dr-bot-resumes-cf426d4d`                     | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-conversation-id-starts-a-new-conversation-with-a-new-id-after-reset`                                              | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-notification-handler-registration-registers-exactly-7-notification-handlers-one-per-85bd8171`                     | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-ends-the-conversation-when-the-tab-switches-bcb63c05`                      | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-keeps-the-conversation-when-the-checkout-shown-d9fa6eeb`                   | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-sends-chat-status-with-the-checkout-shown`                                 | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-shows-a-turn-queued-behind-the-server-cap-until-ee129cc8`                  | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-takes-the-reply-frames-of-its-own-conversation-b803e5ae`                   | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-send-message-32001-sdk-unavailable-path-surfaces-gracefully-sets-store-error-stops-6aada0d7`                      | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-send-message-success-path-clears-the-assistant-is-streaming-flag-and-store-is-dd0f6815`                           | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.chat-service-viewer-context-sends-the-context-with-the-question-but-shows-only-the-question-in-the-ae72b4ff`                   | `application.applicationservice.chat-service`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.checkout-store-clears-a-stopping-notice-when-the-process-answers-again-not-a-removal`                                          | `application.applicationfunction.checkout-store`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.checkout-store-marks-only-the-checkout-shown-unavailable-and-a-new-checkout-clears-it`                                         | `application.applicationfunction.checkout-store`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.clamp-panel-size-resize-by-key-clamps-and-fills-in-a-malformed-size`                                                           | `application.applicationservice.chat-panel-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.clamp-panel-size-resize-by-key-grows-on-arrow-left-shrinks-on-arrow-right-jumps-on-home-end-ignores-f944b243`                  | `application.applicationservice.chat-panel-layout`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-gives-each-box-the-worst-verdict-behind-it-rolled-up`                                                          | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-places-unplanned-as-built-elements-on-the-plans-diagram`                                                       | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-arrow-marks-an-arrow-by-the-links-behind-it-also-when-lifted-and-53708ad5`                        | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-arrow-marks-an-arrow-by-the-links-behind-it-also-when-lifted-and-53708ad5`                        | `application.applicationservice.c4-view-scoping`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-finds-an-element-by-the-shortened-id-the-cli-gives-a-long-name-and-4a4e4acc`                  | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-finds-an-element-by-the-shortened-id-the-cli-gives-a-long-name-and-4a4e4acc`                  | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-finds-an-element-whose-id-the-report-spells-differently-and-counts-c5d7a3e5`                  | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-folds-an-element-onto-the-box-it-is-folded-onto-and-says-so-when-b4d91774`                    | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-folds-an-element-onto-the-box-it-is-folded-onto-and-says-so-when-b4d91774`                    | `application.applicationservice.verdict-styles`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-gives-each-box-the-worst-verdict-behind-it-and-rolls-it-up-to-each-314607f2`                  | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-gives-each-box-the-worst-verdict-behind-it-and-rolls-it-up-to-each-314607f2`                  | `application.applicationservice.verdict-styles`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-marks-the-as-built-twin-of-a-probable-match-too-so-it-never-reads-b53e28e9`                   | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-orders-verdicts-worst-first-with-built-not-planned-last`                                      | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.comparison-model-the-model-a-comparison-is-drawn-on-applies-a-staged-plan-then-lays-a-staged-as-c4277a89`                      | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.comparison-model-the-model-a-comparison-is-drawn-on-applies-a-staged-plan-then-lays-a-staged-as-c4277a89`                      | `application.applicationservice.c4-plan-comparison`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.comparison-model-the-model-a-comparison-is-drawn-on-applies-a-staged-plan-then-lays-a-staged-as-c4277a89`                      | `application.applicationservice.use-c4model`                        | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.comparison-model-the-model-a-comparison-is-drawn-on-leaves-an-applied-plan-and-an-applied-as-built-886c406f`                   | `application.applicationservice.use-c4model`                        | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-coalesces-a-recentre-after-a-pushed-recentre-onto-the-same-node-within-the-cba6e260`                       | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-coalesces-a-recentre-onto-the-node-the-entry-already-selects`                                              | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-coalesces-a-recentre-that-follows-the-push-of-its-own-selection`                                           | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-coalesces-a-repeat-of-the-last-push-within-a-double-click`                                                 | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-does-not-coalesce-a-different-kind-of-move-on-the-same-target`                                             | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-never-coalesces-two-clears-nor-a-recentre-with-no-target`                                                  | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-pushes-a-clear-right-after-its-select-the-double-click-a-toggle-undoes-is-two-97beac51`                    | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-pushes-a-destination-change-whatever-the-move`                                                             | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-pushes-a-recentre-onto-a-node-the-entry-does-not-select`                                                   | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-pushes-a-s`                                                                                                | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-pushes-each-of-several-selections-on-different-targets-however-quick`                                      | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-pushes-the-same-move-again-once-the-double-click-window-has-passed`                                        | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-replaces-a-change-with-no-move-a-restore-a-stale-selection-dropped`                                        | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.decide-history-step-replaces-a-s-panning-alone-adds-no-entry`                                                                  | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.description-excerpt-reads-plain-text-unchanged-single-newlines-folded`                                                         | `application.applicationservice.markdown-excerpt`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.description-excerpt-takes-only-the-first-paragraph-and-drops-list-and-heading-markup`                                          | `application.applicationservice.markdown-excerpt`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-counts-a-change-to-an-element-no-rule-places`                                                 | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-counts-a-change-to-an-element-no-rule-places`                                                 | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-counts-a-change-to-an-element-no-rule-places`                                                 | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-passes-on-what-the-overlay-could-not-place-or-netted-out`                                     | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-passes-on-what-the-overlay-could-not-place-or-netted-out`                                     | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-passes-on-what-the-overlay-could-not-place-or-netted-out`                                     | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-added-with-the-parent-whose-parts-changed`                                                            | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-added-with-the-parent-whose-parts-changed`                                                            | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-added-with-the-parent-whose-parts-changed`                                                            | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-changed-its-own-element-or-one-folded-onto-it`                                                        | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-changed-its-own-element-or-one-folded-onto-it`                                                        | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-changed-its-own-element-or-one-folded-onto-it`                                                        | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-matches-a-renamed-element-by-its-uuid-changed-not-removed-and-added`                                  | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-matches-a-renamed-element-by-its-uuid-changed-not-removed-and-added`                                  | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-matches-a-renamed-element-by-its-uuid-changed-not-removed-and-added`                                  | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-moved-its-parent-changed-and-both-parents-parts-changed`                                              | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-moved-its-parent-changed-and-both-parents-parts-changed`                                              | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-moved-its-parent-changed-and-both-parents-parts-changed`                                              | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-removed-and-the-arrows-at-it`                                                                         | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-removed-and-the-arrows-at-it`                                                                         | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-element-statuses-removed-and-the-arrows-at-it`                                                                         | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-between-two-builds-of-one-model-matched-by-sources-not-identity`                              | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-between-two-builds-of-one-model-matched-by-sources-not-identity`                              | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-for-an-empty-changeset`                                                                       | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-for-an-empty-changeset`                                                                       | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-for-an-empty-changeset`                                                                       | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-relationship-statuses-added-with-the-change-behind-it`                                                                 | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-relationship-statuses-added-with-the-change-behind-it`                                                                 | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-relationship-statuses-added-with-the-change-behind-it`                                                                 | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-relationship-statuses-relabelled-a-new-label-on-an-existing-arrow`                                                     | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-relationship-statuses-relabelled-a-new-label-on-an-existing-arrow`                                                     | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-relationship-statuses-relabelled-a-new-label-on-an-existing-arrow`                                                     | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-relationship-statuses-relinked-same-label-another-model-link-behind-it`                                                | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-relationship-statuses-relinked-same-label-another-model-link-behind-it`                                                | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-relationship-statuses-relinked-same-label-another-model-link-behind-it`                                                | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-roll-up-to-the-box-a-diagram-shows-counts-a-change-on-every-ancestor-so-each-level-shows-it`                           | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-roll-up-to-the-box-a-diagram-shows-counts-an-arrow-on-the-elements-that-hold-both-its-ends`                            | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-roll-up-to-the-box-a-diagram-shows-counts-an-arrow-on-the-elements-that-hold-both-its-ends`                            | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-roll-up-to-the-box-a-diagram-shows-counts-an-arrow-on-the-elements-that-hold-both-its-ends`                            | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-cannot-bring-back-links-an-applied-delete-took-without-a-815f0d56`                    | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-cannot-bring-back-links-an-applied-delete-took-without-a-815f0d56`                    | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-cannot-bring-back-links-an-applied-delete-took-without-a-815f0d56`                    | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-gives-one-diff-for-a-changeset-applied-forward-or-reverted-dfa2fb04`                  | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-gives-one-diff-for-a-changeset-applied-forward-or-reverted-dfa2fb04`                  | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-gives-one-diff-for-a-changeset-applied-forward-or-reverted-dfa2fb04`                  | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.dotted-id-composes-layer-id-type-slugname`                                                                                     | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.dotted-id-drops-dots-in-the-name-segment-2-1-21`                                                                               | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.dotted-id-matches-slugify-name-for-the-name-segment-on-every-fixture-node`                                                     | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.drbot-panel-steps-left-of-an-open-inspector-drawer-follows-the-drawer-when-it-is-resized`                                      | `application.applicationservice.chat-anchor`                        | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edge-metadata-leaves-spec-relationship-undefined-when-no-spec-relationship-schema-matches`                                     | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edge-metadata-resolves-a-cross-layer-edge-whose-spec-relationship-is-declared-in-the-source-layer-847b57ae`                    | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edge-metadata-resolves-a-real-edge-to-source-target-identity-type-predicate`                                                   | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edge-metadata-resolves-the-matching-spec-relationship-schema-when-one-is-declared`                                             | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edge-metadata-returns-undefined-for-an-unknown-edge-id`                                                                        | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edge-metadata-returns-undefined-when-an-endpoint-fails-to-resolve`                                                             | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edge-metadata-works-with-an-undefined-spec-payload-spec-relationship-stays-undefined`                                          | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edges-for-layer-edge-count-intra-rel-count-minus-self-loops`                                                                   | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edges-for-layer-excludes-cross-layer-links-from-the-layer-graph`                                                               | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edges-for-layer-includes-an-edge-only-when-both-endpoints-resolve-into-the-layer`                                              | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edges-for-layer-includes-only-intra-layer-relationships-source-layer-dest-layer-slug`                                          | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edges-for-layer-label-is-the-predicate`                                                                                        | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edges-for-layer-maps-endpoints-to-node-uuids-and-label-to-link-type`                                                           | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.edges-for-layer-produces-zero-edges-for-a-layer-with-no-nodes`                                                                 | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-by-layer-counts-every-reached-element-once-per-layer-in-layer-order`                                             | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-every-single-predicate-followed-row-names-a-real-link-in-its-direction-with-the-type-06a4ec8c`                   | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-follow-0-lists-no-followed-rows-the-reach-is-exactly-the-direct-neighbours`                                      | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-follow-1-rows-are-hop-2-outside-the-origin-layer-reached-over-a-real-cross-layer-link-2b4032cc`                  | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-follow-2-extends-follow-1-with-hop-3-rows-reached-from-hop-2-elements`                                           | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-link-direction-and-bundling-synthetic-models-joins-a-bundled-links-predicates-and-a57cc350`                      | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-link-direction-and-bundling-synthetic-models-joins-a-bundled-links-predicates-and-a57cc350`                      | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-link-direction-and-bundling-synthetic-models-reads-an-incoming-link-from-the-via-ff8cabf9`                       | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-link-direction-and-bundling-synthetic-models-reads-an-incoming-link-from-the-via-ff8cabf9`                       | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-returns-nothing-for-an-unknown-element-id`                                                                       | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.element-reach-sorts-rows-nearest-hop-first-then-by-layer-order`                                                                | `application.applicationservice.layered-reach`                      | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.filter-structural-inter-layer-filters-out-edges-whose-nodes-were-removed`                                                      | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.filter-structural-inter-layer-filters-out-foreign-nodes-without-structural-predicates`                                         | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.filter-structural-inter-layer-handles-reverse-direction-foreign-native-with-structural-predicate`                              | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.filter-structural-inter-layer-keeps-all-nodes-when-all-have-structural-predicates`                                             | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.filter-structural-inter-layer-maintains-invariant-foreign-node-ids-matches-filtered-foreign-nodes`                             | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.filter-structural-inter-layer-returns-early-when-foreign-nodes-is-empty`                                                       | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.first-node-type-id-returns-the-first-slug-shortname-for-a-populated-layer`                                                     | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.first-node-type-id-returns-undefined-for-a-layer-with-no-schema`                                                               | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.first-visit-defaults-vs-a-persisted-choice-596-597-a-first-visit-on-a-wide-window-still-gets-a-light-canvas-and-dr-bot-closed` | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.first-visit-defaults-vs-a-persisted-choice-596-597-a-persisted-dark-canvas-and-open-dr-bot-still-win-over-the-defaults`        | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.first-visit-defaults-vs-a-persisted-choice-596-597-a-persisted-dr-bot-size-out-of-range-or-f6a43fee`                           | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.focus-page-view-target-layer-overview-vs-node-detail-select-layer-sets-focus-to-layer`                                         | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.focus-page-view-target-layer-overview-vs-node-detail-select-node-select-graph-node-navigate-to-6a261bdc`                       | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.focus-page-view-target-layer-overview-vs-node-detail-starts-as-layer`                                                          | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.focus-page-view-target-layer-overview-vs-node-detail-toggle-layer-sets-focus-to-layer-when-ba1fdca1`                           | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.generated-api-client-auth-token-still-prefers-a-token-set-explicitly-with-set-token`                                           | `application.applicationservice.generated-api-client`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.generated-api-client-auth-token-uses-a-token-stored-after-the-module-was-imported`                                             | `application.applicationservice.generated-api-client`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.graph-canvas-key-changes-with-every-input-that-remounts-the-canvas`                                                            | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.graph-canvas-key-gives-each-model-by-type-view-its-own-key-and-keeps-the-old-key-for-the-graph`                                | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-layout-display-preferences-default-to-organic-layout-boundaries-on-every-relation-visible-c5a4dba8`                      | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-layout-display-preferences-set-graph-layout-switches-the-layout-engine`                                                  | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-layout-display-preferences-set-node-display-switches-between-card-and-pill`                                              | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-layout-display-preferences-set-node-margin-preset-switches-the-preset`                                                   | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-layout-display-preferences-toggle-cluster-boundaries-flips-show-cluster-boundaries`                                      | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-layout-display-preferences-toggle-show-all-relations-flips-show-all-relations`                                           | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-layout-display-preferences-toggle-show-inter-layer-nodes-flips-show-inter-layer-nodes`                                   | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-moves-619-drops-impacts-opened-groups-when-a-navigation-lands-in-model-on-the-same-layer-id`                             | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-moves-619-drops-opened-groups-with-the-layer-the-view-or-the-by-type-view`                                               | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-moves-619-keeps-the-move-seq-rising-across-a-checkout-switch`                                                            | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-moves-619-records-a-move-with-each-deliberate-graph-action-in-the-same-write`                                            | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-moves-619-records-every-clear-with-target-null`                                                                          | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-moves-619-records-no-move-on-restores`                                                                                   | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.graph-moves-619-records-the-viewport-cause-as-a-dwell-recentre-or-fit`                                                         | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.grid-layout-clamps-columns-to-24`                                                                                              | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.grid-layout-is-deterministic-same-ids-produce-identical-positions`                                                             | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.grid-layout-positions-every-id-and-is-recentered-on-the-origin-mean-ish-0`                                                     | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.group-review-items-filters-to-needs-decision-and-decided`                                                                      | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.group-review-items-groups-by-layer-in-layer-order`                                                                             | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.group-review-items-groups-by-review-weight-with-a-bulk-keep-over-the-undecided-routine-updates`                                | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.highlighted-edge-id-transient-cross-view-highlight-clears-on-the-next-explicit-selection-a-fresh-2a3d8b66`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.highlighted-edge-id-transient-cross-view-highlight-clears-on-the-next-explicit-selection-select-9ffca8bf`                      | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.highlighted-edge-id-transient-cross-view-highlight-clears-on-the-next-explicit-selection-toggle-1a7a2152`                      | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.highlighted-edge-id-transient-cross-view-highlight-clears-on-the-next-explicit-selection-toggle-e5ecd4a2`                      | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.history-policy-pushes-moves-replaces-dwells-and-coalesces-a-selection-with-its-recentre`                                       | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-counts-each-facet-over-the-whole-impact`                                               | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-drops-a-hidden-op-layer-or-type-with-its-links`                                        | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-finds-elements-by-name-changed-ones-first`                                             | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-folds-a-large-lane-by-type-keeping-what-it-is-told-to-and-e41db012`                    | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-folds-a-large-lane-by-type-keeping-what-it-is-told-to-and-e41db012`                    | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-leaves-small-lanes-and-opened-groups-alone`                                            | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-shows-everything-with-no-filter-and-only-changes-with-1a772d3d`                        | `application.applicationservice.changeset-impact-analysis`          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-assigns-each-foreign-node-its-own-layers-domain-color-not-the-active-ee72e1e3`                     | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-covers-both-incoming-and-outgoing-cross-layer-links`                                               | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-cross-layer-edges-carry-opacity-0-4-and-stroke-dash-6-4`                                           | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-cross-layer-edges-carry-the-link-predicate-as-label`                                               | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-cross-layer-edges-map-source-id-target-id-to-node-uuids`                                           | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-deduplicates-foreign-nodes-by-uuid-a-node-linked-via-multiple-00f445bc`                            | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-includes-foreign-nodes-for-every-cross-layer-link-where-the-layer-has-5a137101`                    | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-leaves-foreign-nodes-unpositioned-for-the-layout-engine-grouped-by-layer`                          | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-manually-counts-cross-layer-links-for-a-layer-and-matches-the-result`                              | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-maps-foreign-node-properties-id-uuid-label-name-kind-type`                                         | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-returns-empty-arrays-for-a-layer-with-no-cross-layer-links`                                        | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.inter-layer-nodes-and-edges-returns-the-expected-data-structure-with-foreign-nodes-cross-edges-and-d2b1801f`                   | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-layer-slug-narrows-valid-slugs-and-rejects-unknown-ones`                                                                    | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-structural-edge-reads-the-edge-label-as-the-predicate`                                                                      | `application.applicationservice.structural-predicate-classifier`    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-structural-predicate-classifies-behavioral-dependency-other-category-predicates-as-non-structural`                          | `application.applicationservice.structural-predicate-classifier`    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-structural-predicate-classifies-dr-structural-category-predicates-as-structural`                                            | `application.applicationservice.structural-predicate-classifier`    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-structural-predicate-exports-exactly-the-12-predicate-structural-category`                                                  | `application.applicationservice.structural-predicate-classifier`    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-structural-predicate-treats-undefined-unknown-predicates-as-non-structural`                                                 | `application.applicationservice.structural-predicate-classifier`    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-tier1unavailable-treats-a-missing-route-or-a-non-json-body-as-an-older-server`                                              | `application.applicationservice.generated-api-client`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-tier1unavailable-treats-a-missing-route-or-a-non-json-body-as-an-older-server`                                              | `application.applicationservice.use-tier1`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-tier1unavailable-treats-anything-else-as-an-error-worth-showing`                                                            | `application.applicationservice.generated-api-client`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.is-tier1unavailable-treats-anything-else-as-an-error-worth-showing`                                                            | `application.applicationservice.use-tier1`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.json-rpc-handler-connection-close-rejects-pending-requests-as-soon-as-the-socket-closes-not-at-6e371d2b`                       | `application.applicationservice.json-rpc-handler`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.json-rpc-handler-on-notification-dispatch-dispatches-a-notification-to-handlers-registered-for-its-797b1838`                   | `application.applicationservice.json-rpc-handler`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.json-rpc-handler-on-notification-dispatch-does-not-invoke-handlers-for-a-different-method-and-47d6ebb5`                        | `application.applicationservice.json-rpc-handler`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.json-rpc-handler-send-request-correlation-ignores-a-late-duplicate-response-after-the-request-7cb4f53b`                        | `application.applicationservice.json-rpc-handler`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.json-rpc-handler-send-request-correlation-ignores-a-response-whose-id-matches-no-pending-request`                              | `application.applicationservice.json-rpc-handler`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.json-rpc-handler-send-request-correlation-rejects-with-a-json-rpc-error-result-when-an-error-fe592f8d`                         | `application.applicationservice.json-rpc-handler`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.json-rpc-handler-send-request-correlation-resolves-when-a-response-with-the-matching-id-arrives`                               | `application.applicationservice.json-rpc-handler`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.json-rpc-handler-timeout-rejects-after-the-request-timeout-elapses-with-no-response`                                           | `application.applicationservice.json-rpc-handler`                   | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.labels-cascade-of-drops-is-empty-without-dropped-adds`                                                                         | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.labels-cascade-of-drops-matches-a-link-that-names-the-dropped-add-by-uuid`                                                     | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.labels-kind-counts-label-leaves-zeros-out`                                                                                     | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.labels-landed-by-layer-counts-per-layer`                                                                                       | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.labels-origin-label`                                                                                                           | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-color-falls-back-to-gray-for-unknown-empty-null-slugs`                                                                   | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-color-layer-colors-domain-colorss`                                                                                       | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-color-returns-a-distinct-hex-color-for-every-one-of-the-13-slugs`                                                        | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-label-layer-labels-domain-labelss`                                                                                       | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-label-renders-the-known-special-case-labels`                                                                             | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-label-returns-empty-string-for-null-undefined`                                                                           | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-label-title-cases-an-unknown-hyphenated-slug-as-a-fallback`                                                              | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-order-has-no-duplicates`                                                                                                 | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-order-has-the-13-spec-layers-product-third`                                                                              | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-order-matches-the-spec-manifest-order-derived-from-the-api-spec-fixture`                                                 | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-builds-the-header-crumbs-summary-description-from-real-spec-model-data`                                        | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-carries-the-4-stats-in-node-types-relationships-elements-layer-order`                                          | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-cross-layer-references-predicate-cells-carry-no-edge-info-every-row-here-is-cross-2930a453`                    | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-cross-layer-references-row-carries-predicate-node-type-tooltips`                                               | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-cross-layer-references-table-lists-meta-model-business-twice-navigating-to-the-e5a7a199`                       | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-elements-in-model-row-carries-a-node-type-tooltip-on-the-type-cell`                                            | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-elements-in-model-table-has-one-row-per-element-in-the-layer-navigating-to-it`                                 | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-layer-spec-facts-read-the-real-inspired-by-fields-and-leave-the-description-out-593`                           | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-returns-null-for-a-layer-slug-that-is-not-one-of-the-12-domains`                                               | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-spec-node-types-row-carries-a-node-type-tooltip-on-the-type-cell`                                              | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-page-data-spec-node-types-table-has-one-row-per-node-schemas-entry-navigating-to-the-spec-node`                          | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-standard-resolves-the-inspiring-standard-for-a-known-slug`                                                               | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.layer-standard-returns-empty-string-for-unknown-slugs`                                                                         | `application.applicationservice.layer-domain-palette`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.left-rail-and-status-bar-first-load-keep-their-versions-and-counts-through-a-background-refetch-no-bb756a30`                   | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.left-rail-and-status-bar-first-load-keeps-for-a-health-that-sends-no-cli-version-once-it-has-bff08bac`                         | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.left-rail-and-status-bar-first-load-say-until-api-spec-api-model-and-health-answer-then-the-real-9b7042f4`                     | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.left-rail-and-status-bar-first-load-show-and-model-unavailable-when-their-first-reads-fail-never-0`                            | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.live-canvas-key-changes-with-the-impact-focus-so-a-viewport-never-crosses-foci`                                                | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.live-canvas-key-is-the-c4-diagram-in-architecture-ignoring-a-scope-the-level-ignores`                                          | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.live-canvas-key-is-the-graph-key-in-model-and-schema`                                                                          | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.live-canvas-key-is-the-impact-lanes-on-the-impact-tab-none-on-review-or-the-inbox`                                             | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.live-canvas-key-leaves-the-impact-labels-out-of-the-scope-not-in-the-url-but-not-out-of-the-lanes-df757fcd`                    | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.load-state-combines-reads-an-error-wins-then-loading`                                                                          | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.load-state-reads-data-in-hand-as-ready-even-while-refetching-or-after-a-failed-refetch`                                        | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.local-storage-persistence-canvas-theme-light-by-default-persists-across-a-reload`                                              | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.local-storage-persistence-dr-bot-open-closed-state-persists-across-a-reload`                                                   | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.local-storage-persistence-graph-layout-setting-persists-across-a-reload`                                                       | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.merge-commit-progress-ignores-another-changeset-when-following-one`                                                            | `application.applicationservice.commit-progress`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.merge-commit-progress-never-moves-applied-backwards-within-a-phase-but-follows-a-new-phase-or-a-new-2f8c4e80`                  | `application.applicationservice.commit-progress`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.metadata-for-element-curates-a-fixed-properties-set-layer-type-provenance-source-no-attribute-spread`                          | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.metadata-for-element-defaults-provenance-to-authored-and-omits-source-when-no-reference`                                       | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.metadata-for-element-falls-back-to-the-file-path-when-a-location-has-only-a-file`                                              | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.metadata-for-element-works-on-a-real-fixture-node-provenance-source-resolve`                                                   | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.mode-graph-page-toggle-persists-across-a-layer-node-selection-design-mode-toggle-persists-across-3ccf9f32`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.mode-graph-page-toggle-set-mode-switches-the-mode`                                                                             | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-center-element-appears-exactly-once-even-with-self-referential-8e12388b`                      | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-center-element-appears-exactly-once-even-with-self-referential-8e12388b`                      | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-creates-edges-for-each-incoming-relationship`                                                 | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-creates-edges-for-each-outgoing-relationship`                                                 | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-deduplicates-neighbors-reachable-via-multiple-edges`                                          | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-edge-count-matches-the-number-of-relationships`                                               | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-excludes-self-referential-relationships-from-neighbors`                                       | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-excludes-self-referential-relationships-from-neighbors`                                       | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-includes-all-directly-connected-neighbors-with-is-centerfalse`                                | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-includes-cross-layer-neighbors-from-different-layers`                                         | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-includes-the-center-element-with-is-centertrue`                                               | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-marks-element-with-no-connections-as-empty`                                                   | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-marks-element-with-no-connections-as-empty`                                                   | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-preserves-node-type-and-layer-information-per-neighbor`                                       | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-element-neighborhood-graph-returns-empty-result-for-unknown-element-id`                                                  | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-node-page-data-an-intra-layer-outgoing-predicate-cell-carries-edge-info-pointing-at-the-real-a6465e0b`                   | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-node-page-data-builds-header-stats-facts-for-meta-model-from-real-links-metadata`                                        | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-node-page-data-conforms-to-outgoing-incoming-rows-carry-node-type-predicate-tooltips`                                    | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-node-page-data-conforms-to-table-points-at-the-owning-spec-node-type`                                                    | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-node-page-data-outgoing-relationships-table-lists-all-3-real-links-intra-cross-layer-by-name`                            | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-node-page-data-returns-null-when-the-element-does-not-exist-or-lives-in-another-layer`                                   | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-node-page-data-the-intra-layer-incoming-predicate-cell-carries-edge-info-pointing-at-the-real-b753a6c1`                  | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-overlay-apply-adds-and-deletes-relationships-resolving-ends-by-dotted-id-and-by-the-ids-the-4435102b`                    | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-overlay-apply-keeps-a-link-that-names-a-renamed-element-by-its-dotted-id`                                                | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-overlay-revert-brings-a-deleted-element-back-from-its-before-with-its-uuid`                                              | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.model-overlay-revert-is-the-inverse-of-apply-applying-then-reverting-gives-the-model-back`                                     | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nav-tree-first-load-keeps-its-counts-through-a-background-refetch-no-flash-back-to-loading`                                    | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nav-tree-first-load-says-a-failed-model-read-once-per-section-as-plain-text-never-as-an-alert`                                 | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nav-tree-first-load-says-loading-once-per-section-however-many-of-its-layers-are-open`                                         | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nav-tree-first-load-says-loading-with-no-counts-until-the-reads-answer-then-shows-the-real-counts`                             | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nav-tree-first-load-shows-a-failed-first-changesets-read-as-an-error-never-no-changesets`                                      | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nav-tree-first-load-shows-no-architecture-or-containers-count-until-the-model-and-spec-answer`                                 | `application.applicationservice.load-state`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nav-tree-groups-groups-a-layers-elements-by-type-with-counts-sorted`                                                           | `application.applicationservice.nav-tree-groups`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nav-tree-groups-keys-a-group-by-the-spec-node-id-of-its-type`                                                                  | `application.applicationservice.nav-tree-groups`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nav-tree-groups-labels-every-group-by-its-type-id-without-a-spec-and-groups-nothing-for-an-empty-5e53dde6`                     | `application.applicationservice.nav-tree-groups`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.navigate-to-element-cross-layer-navigation-same-layer-navigation-keeps-the-expanded-layers-set-c59270be`                       | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.navigate-to-element-cross-layer-navigation-switches-layer-id-keeps-the-model-view-and-expands-the-58e03b42`                    | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.navigate-to-element-with-edge-cross-view-navigation-from-a-predicate-click-behaves-like-navigate-to-0232fbdd`                  | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.navigate-to-element-with-edge-cross-view-navigation-from-a-predicate-click-does-not-persist-953ed5f4`                          | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.navigate-to-spec-node-cross-layer-navigation-in-schema-view-stays-in-the-schema-view-and-switches-99f64adb`                    | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.neighborhood-graph-integration-with-page-data-model-element-page-data-includes-neighborhood-graph`                             | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.neighborhood-graph-integration-with-page-data-spec-node-page-data-includes-neighborhood-graph`                                 | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.net-stats-leaves-the-stats-alone-when-nothing-cancels-out`                                                                     | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.net-stats-takes-each-cancel-out-pair-off-additions-and-deletions-as-the-review-counts-do`                                      | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-connections-inbound-entries-carry-the-source-type`                                                                   | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-connections-outbound-entries-carry-the-raw-predicate-no-cardinality-suffix-the-7e4da5c7`                             | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-connections-returns-empty-lists-for-a-node-type-with-no-relationship-schemas`                                        | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-exposes-the-word-split-and-plural-rules`                            | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-falls-back-to-the-type-id-when-the-spec-4702a09a`                   | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-keeps-a-title-that-is-only-the-layer-word`                          | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-keeps-acronyms-and-known-compounds-whole`                           | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-keeps-every-word-of-a-type-whose-title-bbc1f185`                    | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-pluralizes-y-s-x-and-irregular-nouns-and-2f35bc06`                  | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-puts-the-count-after-the-label`                                     | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-reads-a-title-from-the-layer-spec-info-80053bec`                    | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-splits-a-multi-word-title-makes-it-772b8a24`                        | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word`                                                                    | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-tooltip-data-resolves-specifier-title-description-connections-for-a-known-node-type`                                 | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-tooltip-data-returns-null-for-an-undefined-spec`                                                                     | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-type-tooltip-data-returns-null-for-an-unpublished-node-type`                                                              | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-data-model-has-an-empty-layer-f8e2471c`                   | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-id-is-slug-shortname-label-is-b935f9f8`                   | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-id-is-slug-shortname-label-is-b935f9f8`                   | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-returns-for-a-layer-with-no-b6df00e5`                     | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-returns-one-node-type-per-node-2011b8a5`                  | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-for-layer-ids-are-the-node-uuids-selectable-by-graph-canvas`                                                             | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-for-layer-returns-an-empty-array-for-a-layer-with-no-elements`                                                           | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-for-layer-returns-exactly-the-layer-resident-nodes-mapped-to-graph-node-data`                                            | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-with-card-data-a-node-with-no-cross-layer-links-gets-an-empty-cross-links-array-and-zero-28cb7eb0`                       | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-with-card-data-counts-intra-layer-connections-per-node-developer-4-security-model-5`                                     | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-with-card-data-enumerates-inter-layer-connections-with-predicate-target-name-and-target-layer`                           | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-with-card-data-has-intra-count-matching-edges-for-layer-degree-for-every-node-cross-check-be4095a1`                      | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-with-card-data-returns-empty-nodes-card-data-for-a-layer-with-no-elements`                                               | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-with-card-data-returns-the-same-nodes-as-nodes-for-layer-plus-one-card-data-entry-per-node`                              | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.nodes-with-card-data-sums-to-the-manually-counted-intra-cross-link-totals-for-a-layer-api-19-intra-811b6b34`                   | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.normalize-op-normalize-opj-j`                                                                                                  | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.op-meta-add-emerald-add`                                                                                                       | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.op-meta-background-is-a-translucent-tint-of-the-color`                                                                         | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.op-meta-color-light-is-the-darker-light-canvas-shade-for-every-op`                                                             | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.op-meta-delete-rose-del`                                                                                                       | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.op-meta-update-cyan-mod`                                                                                                       | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.op-row-counts-reconcile-with-stats-relationship-folded-every-row-has-a-stable-unique-key-and-d619e523`                         | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.op-row-counts-reconcile-with-stats-relationship-folded-folded-add-update-delete-counts-equal-stats-858c257f`                   | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.op-row-counts-reconcile-with-stats-relationship-folded-the-fixture-has-the-pr-497-style-mix-12-add-7c541989`                   | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.op-row-counts-reconcile-with-stats-relationship-folded-to-change-rowsundefined-is`                                             | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-details-formats-probabilities-as-whole-percentages-clamped-to-0100`                                                     | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-details-lists-rule-provider-model-upstream-probabilities-and-confirmation-in-order`                                     | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-details-says-the-type-was-not-asked-when-its-probability-is-null`                                                       | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-details-shows-only-what-a-tier-0-origin-carries`                                                                        | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-filter-cuts-a-long-decider-name-short-in-the-filter`                                                                    | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-filter-keeps-deciders-named-all-or-none-apart-from-the-fixed-keys`                                                      | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-filter-matches-by-decider-or-the-changes-without-one`                                                                   | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-filter-offers-all-the-deciders-in-a-fixed-order-then-no-origin-with-counts`                                             | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-filter-offers-nothing-when-no-change-carries-an-origin`                                                                 | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-of-drops-every-field-that-is-not-of-its-documented-type`                                                                | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-of-keeps-a-numeric-layer-probability-with-a-null-or-bad-type-probability-as-not-asked`                                  | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-of-keeps-an-origin-from-a-newer-cli-under-its-own-name`                                                                 | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.origin-of-reads-a-well-formed-origin-and-ignores-a-missing-or-malformed-one`                                                   | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.persist-hydration-validates-graph-layout-node-margin-preset-show-inter-layer-nodes-falls-back-to-98f0a96f`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.persist-hydration-validates-graph-layout-node-margin-preset-show-inter-layer-nodes-falls-back-to-a76359d4`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.persist-hydration-validates-graph-layout-node-margin-preset-show-inter-layer-nodes-keeps-a-09783d4e`                           | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.persist-hydration-validates-graph-layout-node-margin-preset-show-inter-layer-nodes-keeps-the-7dacf17c`                         | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.persist-hydration-validates-inspector-follow-falls-back-to-1-layer-for-an-invalid-stored-value-s`                              | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.persist-hydration-validates-inspector-follow-keeps-a-valid-stored-depth-s`                                                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.persist-hydration-validates-model-view-falls-back-to-the-graph-for-an-invalid-stored-value-s`                                  | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.persist-hydration-validates-model-view-keeps-a-valid-stored-view-s`                                                            | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.persist-hydration-validates-model-view-persists-the-choice`                                                                    | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.plan-verification-pairs-a-verification-record-with-its-plan`                                                                   | `application.applicationservice.plan-verification`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.plan-verification-validates-the-wire-result-and-reads-a-404-as-an-older-cli`                                                   | `application.applicationservice.plan-verification`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.predicate-definitions-predicate-definition-defines-every-predicate-used-in-the-live-fixture-model`                             | `application.applicationservice.predicate-definitions`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.predicate-definitions-predicate-definition-every-catalog-entry-has-a-non-empty-description-and-a-af566223`                     | `application.applicationservice.predicate-definitions`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.predicate-definitions-predicate-definition-every-predicates-ts-structural-predicates-entry-resolves-5732ed6f`                  | `application.applicationservice.predicate-definitions`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.predicate-definitions-predicate-definition-predicate-definition-returns-the-same-entry-as-the-raw-a817d5b6`                    | `application.applicationservice.predicate-definitions`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.predicate-definitions-predicate-definition-predicate-definition-returns-undefined-for-an-unknown-aa3a7492`                     | `application.applicationservice.predicate-definitions`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.predicate-definitions-predicate-definition-predicate-definition-returns-undefined-for-undefined-32705097`                      | `application.applicationservice.predicate-definitions`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.predicate-definitions-predicate-definition-spot-checks-a-few-well-known-predicates`                                            | `application.applicationservice.predicate-definitions`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.predicate-definitions-predicate-definition-the-fixture-model-really-uses-66-distinct-predicates`                               | `application.applicationservice.predicate-definitions`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.relationships-for-element-counts-reconcile-with-the-raw-links-touching-the-element`                                            | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.relationships-for-element-derives-out-in-links-with-correct-target-title-domain-predicate-direction`                           | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.relationships-for-element-every-relationship-link-has-a-unique-id-no-react-key-clashes`                                        | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.relationships-for-element-includes-tooltip-metadata-source-type-label-destination-type-label`                                  | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.relationships-for-element-returns-for-an-unknown-element-id`                                                                   | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.relationships-for-element-target-domain-is-the-other-endpoint-layer-cross-layer-rels-carry-it`                                 | `application.applicationservice.relationship-derivation`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.revert-decisions-undoes-only-the-given-verdicts-restoring-what-was-there-before`                                               | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.review-counts-the-definition-shared-with-the-dr-cli-list-counts-a-delete-with-blockers-not-a-pair-efde28cd`                    | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.review-counts-the-definition-shared-with-the-dr-cli-list-total-excludes-cancel-pair-members-decided-4d377468`                  | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.revision-diff-via-build-review-model-is-null-before-any-review`                                                                | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.revision-diff-via-build-review-model-splits-revised-new-withdrawn-and-carried-over`                                            | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.revision-diff-via-build-review-model-the-since-filter-shows-only-revised-and-new-changes`                                      | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.same-viewport-compares-values-and-treats-two-nulls-as-equal`                                                                   | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.schema-for-layer-resolves-the-slug-json-schema-entry`                                                                          | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.schema-for-layer-returns-undefined-for-an-undefined-spec`                                                                      | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.schema-for-layer-returns-undefined-for-an-unknown-layer`                                                                       | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.search-index-groups-results-by-layer-in-spec-order-and-caps-them`                                                              | `application.applicationservice.search-index`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.search-index-ignores-case-and-extra-spaces-and-returns-nothing-for-a-blank-query`                                              | `application.applicationservice.search-index`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.search-index-offers-fuzzy-matches-only-when-few-names-match-better`                                                            | `application.applicationservice.search-index`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.search-index-ranks-exact-prefix-word-prefix-substring-then-fuzzy-matches-and-returns-highlight-ranges`                         | `application.applicationservice.search-index`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.search-index-stays-fast-on-a-large-model`                                                                                      | `application.applicationservice.search-index`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-a-node-selection-d5ef826a`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-clear-edge-5c674d20`                           | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-does-not-persist-b09a8cde`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-select-edge-sets-bc239ee3`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-select-layer-and-76820b98`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-select-node-select-5e30da1e`                   | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-set-highlighted-bda650c6`                      | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-toggle-layer-cbdf5693`                         | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-toggle-section-dadd2e34`                       | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-clamps-the-panel-size-and-the-dock-width-to-their-limits-50d1110e`                   | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-select-changeset-switches-to-the-changesets-view`                                    | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-select-layer-clears-selection-and-expands-the-layer-under-f85d4217`                  | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-toggle-chat-expands-a-collapsed-dock-instead-of-closing-f5c164ec`                    | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-toggle-chat-flips-chat-open`                                                         | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-node-select-graph-node-select-graph-node-expands-the-active-section-and-layer-when-set`                                 | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.select-node-select-graph-node-select-node-sets-selected-id-without-touching-the-view`                                          | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.server-versions-never-takes-healths-api-version-for-the-clis`                                                                  | `application.applicationservice.use-cli-version`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.server-versions-reads-the-spec-version-from-the-spec-manifest-not-the-responses-version`                                       | `application.applicationservice.use-spec`                           | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.shell-params-reads-seq-as-a-whole-number-only-as-the-router-hands-it-over-number-or-quoted-string`                             | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.shell-params-reads-seq-as-a-whole-number-only-as-the-router-hands-it-over-number-or-quoted-string`                             | `application.applicationservice.shell-params`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.shell-params-round-trips-open-sorted-and-de-duplicated-empty-as-absent`                                                        | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.shell-params-round-trips-open-sorted-and-de-duplicated-empty-as-absent`                                                        | `application.applicationservice.shell-params`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.short-name-falls-back-to-the-segment-after-the-last-dot-when-prefix-differs`                                                   | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.short-name-returns-the-id-unchanged-when-there-is-no-dot`                                                                      | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.short-name-strips-the-owning-layer-prefix`                                                                                     | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.slugify-name-is-idempotent-slug-of-a-slug-is-itself-for-clean-inputs`                                                          | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.slugify-name-only-hyphenates-at-lowerupper-boundaries-never-digitupper`                                                        | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.slugify-name-slugify-namej-j-s`                                                                                                | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.slugify-name-trims-both-leading-and-trailing-hyphen-runs`                                                                      | `application.applicationservice.model-graph-transform`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-metadata-for-node-returns-null-when-the-node-type-has-no-schema`                                                          | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-metadata-for-node-surfaces-the-node-type-attributes-as-the-metadata-grid`                                                 | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-center-spec-node-appears-exactly-once-even-with-self-referential-278126ce`                        | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-creates-edges-for-incoming-relationships`                                                         | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-creates-edges-for-outgoing-relationships`                                                         | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-deduplicates-node-types-reachable-via-multiple-predicates`                                        | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-edge-predicates-are-actual-relationship-predicates`                                               | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-excludes-self-referential-relationships-from-neighbors`                                           | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-includes-all-related-node-types-with-is-centerfalse`                                              | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-includes-cross-layer-related-node-types`                                                          | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-includes-the-center-spec-node-with-is-centertrue`                                                 | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-marks-node-type-with-no-relationships-as-empty`                                                   | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-preserves-node-title-and-layer-information-per-neighbor`                                          | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-returns-empty-result-for-unknown-spec-node-id`                                                    | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-neighborhood-graph-self-referential-relationships-do-not-create-edges-in-the-result`                                 | `application.applicationservice.neighborhood-graph`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-page-data-attributes-table-flags-only-the-schema-required-attribute`                                                 | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-page-data-builds-header-stats-from-the-real-object-schema-node-schema`                                               | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-page-data-returns-null-when-the-node-type-is-not-published-for-the-layer`                                            | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-page-data-spec-node-facts-read-all-of-id-from-the-real-payload-and-required-is-honest-2b967e94`                      | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-page-data-valid-incoming-relationships-scans-every-layer-schema-not-just-the-owning-layer`                           | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-page-data-valid-outgoing-incoming-predicate-cells-carry-no-edge-info-these-are-2ff6b195`                             | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-node-page-data-valid-outgoing-incoming-rows-carry-predicate-node-type-tooltips`                                           | `application.applicationservice.page-data-builder`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-relationships-for-node-a-cross-layer-outgoing-rel-carries-the-other-layer-slug-as-target-domain`                          | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-relationships-for-node-every-relationship-link-has-a-unique-id`                                                           | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-relationships-for-node-incoming-rels-are-surfaced-with-direction-in-and-the-source-as-target`                             | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spec-relationships-for-node-outgoing-rels-point-at-the-destination-predicate-carries-cardinality`                              | `application.applicationservice.spec-graph-transform`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spend-colours-the-bar-by-state-and-never-red-for-a-cap-of-0`                                                                   | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spend-finds-the-80-warning-in-the-summary`                                                                                     | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spend-formats-dollars-thousands-sub-cent-counts-the-reset-date-utc-and-bytes`                                                  | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spend-orders-the-sources-extract-index-classify-probe`                                                                         | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.spend-uses-the-servers-percent-used-else-rounds-down-as-the-cli-does`                                                          | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.split-code-leaves-an-unpaired-backtick-as-text-and-yields-nothing-for-a-non-string`                                            | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.split-code-splits-backtick-spans-into-code`                                                                                    | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.status-bar-a-commit-started-elsewhere-628-shows-the-progress-the-cli-or-dr-bot-reports-for-a-commit-cfa0a99f`                  | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.tier1panel-warming-refetches-while-warming-and-stops-once-tier-1-is-on`                                                        | `application.applicationservice.use-tier1`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-change-row-derives-op-meta-element-id-layer-detail-and-has-diff`                                                            | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-change-row-falls-back-to-index-for-the-key-when-sequence-number-is-absent`                                                  | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-change-row-uses-unknown-when-element-id-is-missing`                                                                         | `application.applicationservice.changeset-op-rows`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-commit-progress-clamps-applied-to-total-and-keeps-phase-and-layer-only-as-text`                                             | `application.applicationservice.commit-progress`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-commit-progress-drops-anything-else-and-anything-malformed`                                                                 | `application.applicationservice.commit-progress`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-commit-progress-reads-a-plain-frame-and-a-json-rpc-notification-alike`                                                      | `application.applicationservice.commit-progress`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-consecutive-text-parts-coalesce-merges-adjacent-text-parts-into-one-markdown-2f926961`                    | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-error-and-usage-parts-error-part-inline-error-row-body-kind-error-not-streaming`                          | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-error-and-usage-parts-usage-part-meta-row-with-tokens-cost`                                               | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-error-and-usage-parts-usage-with-zero-cost-omits-the-cost-suffix`                                         | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-interleaved-text-thinking-tool-ordering-a-standalone-thinking-part-no-284ca8c8`                           | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-interleaved-text-thinking-tool-ordering-splits-into-correctly-ordered-bot-rows-b24e5a60`                  | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-interleaved-text-thinking-tool-ordering-two-consecutive-tool-parts-each-get-b44c1cd0`                     | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-robustness-an-empty-streaming-message-yields-one-empty-bot-row-does-not-throw`                            | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-robustness-an-invalid-timestamp-falls-back-to-the-raw-string-no-throw`                                    | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-robustness-maps-many-messages-preserving-message-order`                                                   | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-role-mapping-assistant-bot-sender-dr-bot`                                                                 | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-role-mapping-system-bot`                                                                                  | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-role-mapping-user-user-sender-you`                                                                        | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-tool-status-mapping-completed-success-and-surfaces-the-result-row`                                        | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-tool-status-mapping-executing-running`                                                                    | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-heimdall-messages-tool-status-mapping-failed-error-and-surfaces-the-error-row`                                              | `application.applicationservice.chat-adapter`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-projects-finds-the-farms-only-present-checkout`                                                                             | `application.applicationservice.use-projects`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-projects-keeps-well-formed-projects-and-checkouts-main-checkout-first`                                                      | `application.applicationservice.use-projects`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-projects-reads-a-server-without-the-project-routes-as-unsupported`                                                          | `application.applicationservice.generated-api-client`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-projects-reads-a-server-without-the-project-routes-as-unsupported`                                                          | `application.applicationservice.use-projects`                       | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-review-items-counts-the-links-each-new-element-gets-out-and-in-cancelled-ones-excluded`                                     | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-review-items-gives-each-link-end-its-name-layer-and-type-from-the-dotted-id`                                                | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-review-items-keeps-an-identity-changing-update-out-of-the-bulk-keep`                                                        | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-review-items-leaves-the-cancelled-pairs-out`                                                                                | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-review-items-marks-link-ends-new-to-the-changeset-on-the-ends-not-as-chips`                                                 | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-review-items-names-element-and-link-end-types-by-their-display-name-605`                                                    | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-review-items-names-the-changed-field-and-flags-a-type-only-change`                                                          | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-review-items-puts-a-delete-with-blockers-in-blocked-deletes-one-without-in-removals`                                        | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-review-items-weighs-updates-routine-adds-new-elements-link-adds-new-links`                                                  | `application.applicationservice.changeset-review-model`             | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-tier1status-accepts-every-documented-state`                                                                                 | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-tier1status-drops-malformed-credentials-per-source-rows-warnings-and-strings`                                               | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-tier1status-fills-a-partial-body-with-renderable-defaults`                                                                  | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-tier1status-keeps-percent-used-when-sent-clamped-null-for-a-cap-of-0-and-leaves-it-out-otherwise`                           | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.to-tier1status-rejects-a-body-that-is-not-a-tier-1-status`                                                                     | `application.applicationservice.change-origin-helpers`              | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.toggle-canvas-dark-toggles-body-dark-canvas-and-the-canvas-dark-flag`                                                          | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.toggle-layer-collapsing-a-layer-keeps-the-current-selection`                                                                   | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.toggle-layer-expands-a-layer-sets-it-active-clears-selection-activates-the-section`                                            | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.toggle-section-clears-selected-id-on-a-genuine-view-switch-selection-ids-are-not-portable-across-03048b0d`                     | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.toggle-section-collapses-an-expanded-section-and-activates-its-view`                                                           | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.toggle-section-expands-a-collapsed-section-and-switches-the-view-to-it`                                                        | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.toggle-section-toggling-the-already-active-section-pure-expand-collapse-leaves-selection-untouched`                            | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix-carries-the-full-count-in-the-band-title`                                       | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix-keeps-a-title-that-is-only-the-layer-word-and-splits-ab2b6c94`                  | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix-names-bands-from-the-spec-title-else-the-raw-type-814adacb`                     | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix`                                                                                | `application.applicationservice.node-type-label`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix`                                                                                | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other-keeps-busiest-first-order-when-the-types-share-no-e1bfb361`                   | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other-orders-more-than-seven-types-greedily-still-with-bbaffe74`                    | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other-places-a-chain-of-linked-types-in-chain-order`                                | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other-puts-every-motivation-type-in-exactly-one-band`                               | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other`                                                                              | `application.applicationservice.type-bands`                         | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.ui-store-default-state-defaults-to-a-light-canvas-and-dr-bot-closed-on-a-first-visit`                                          | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.ui-store-default-state-exposes-the-expected-action-surface-and-seeds-the-model-section`                                        | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.ui-store-local-storage-persistence-does-not-persist-navigation-state-view-layer-id-selected-id-8f2fc725`                       | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationfunction`                       | `testing.testcasesketch.ui-store-local-storage-persistence-persists-canvas-dark-chat-open-and-the-graph-settings-under-6586daaf`                       | `application.applicationfunction.ui-store`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-draws-a-removed-element-back-in-under-its-base-parent-with-its-arrows`                              | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-draws-a-removed-element-back-in-under-its-base-parent-with-its-arrows`                              | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-draws-a-removed-element-back-in-under-its-base-parent-with-its-arrows`                              | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-is-the-after-model-itself-when-nothing-was-removed`                                                 | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-is-the-after-model-itself-when-nothing-was-removed`                                                 | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-is-the-after-model-itself-when-nothing-was-removed`                                                 | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-is-the-plain-view-for-an-unchanged-model`                                                           | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-marks-a-lifted-arrow-relinked-when-only-the-links-behind-it-change`                                 | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-marks-a-lifted-arrow-relinked-when-only-the-links-behind-it-change`                                 | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-marks-a-lifted-arrow-relinked-when-only-the-links-behind-it-change`                                 | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-opens-a-removed-container-as-a-ghost-scope`                                                         | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-opens-a-removed-container-as-a-ghost-scope`                                                         | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-and-union-c4-view-opens-a-removed-container-as-a-ghost-scope`                                                         | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-view-a-component-diagram-past-the-outside-cap-leaves-the-same-outsiders-off-both-sides-so-17362412`                   | `application.applicationservice.c4-changeset-diff`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-view-a-component-diagram-past-the-outside-cap-leaves-the-same-outsiders-off-both-sides-so-17362412`                   | `application.applicationservice.c4-model-transform`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.union-c4-view-a-component-diagram-past-the-outside-cap-leaves-the-same-outsiders-off-both-sides-so-17362412`                   | `application.applicationservice.changeset-model-overlay`            | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.url-routing-browser-history-for-navigation-a-plain-graph-node-click-pushes-its-own-entry-619`                                  | `application.applicationservice.history-policy`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.url-routing-graph-viewport-history-changing-the-layout-replaces-vp-with-the-new-layouts-own-the-c9bc92b5`                      | `application.applicationservice.use-viewport-history`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-annotations-get-filtered-by-element-id-is-disabled-no-request-when-element-id-is-null`                                     | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-annotations-get-filtered-by-element-id-returns-only-annotations-for-the-requested-element`                                 | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-changeset-detail-hook-is-disabled-no-fetch-until-an-id-is-provided`                                                        | `application.applicationservice.use-model`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-changeset-detail-hook-maps-stats-change-rows-when-an-id-is-provided`                                                       | `application.applicationservice.use-model`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-changesets-maps-the-api-changesets-fixture-lists-changeset-summaries-newest-first`                                         | `application.applicationservice.use-changesets`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-commit-progress-follows-one-changesets-frames-while-listening-plain-or-json-rpc-for-this-9f6c5240`                         | `application.applicationservice.commit-progress`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-edge-interaction-edge-selection-props-mirrors-ui-store-selected-edge-id-and-wraps-select-edge`                             | `application.applicationservice.use-edge-interaction`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-hover-dwell-clears-on-leave-and-moving-to-another-id-restarts-the-wait`                                                    | `application.applicationservice.use-hover-dwell`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-hover-dwell-reports-an-id-only-after-it-has-been-hovered-for-the-full-delay`                                               | `application.applicationservice.use-hover-dwell`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-annotation-updates-ignores-an-annotation-event-stamped-for-another-checkout`                                          | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-annotation-updates-ignores-unrelated-messages-and-stops-listening-on-unmount`                                         | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-annotation-updates-keeps-a-deleted-comments-replies-while-a-thread-still-observes-them-no-870becd7`                   | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-annotation-updates-refetches-every-element-list-when-a-comment-is-updated-no-element-id`                              | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-annotation-updates-refetches-every-list-then-drops-the-unobserved-replies-when-a-comment-28fe9e50`                    | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-annotation-updates-refetches-the-element-list-when-a-comment-is-added`                                                | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-annotation-updates-refetches-the-replies-when-a-reply-is-added`                                                       | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-annotation-updates-the-checkouts-annotations-project-checkout-prefix-matches-its-element-1e6ca0e7`                    | `application.applicationservice.use-annotations`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-changeset-updates-refetches-the-changesets-when-the-server-announces-a-changeset-change`                              | `application.applicationservice.use-changesets`                     | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-changeset-updates-refetches-the-changesets-when-the-server-announces-a-changeset-change`                              | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-model-updates-refetches-the-model-and-changesets-when-the-server-announces-a-model-change`                            | `application.applicationservice.use-model`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-live-model-updates-refetches-the-model-and-changesets-when-the-server-announces-a-model-change`                            | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-model-maps-the-api-model-fixture-exposes-raw-nodes-links-and-derives-per-layer-counts-rel-count`                           | `application.applicationservice.use-model`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-outside-commit-progress-shows-a-commit-this-tab-didnt-start-until-it-ends-through-silent-phases`                           | `application.applicationservice.commit-progress`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-replies-lazy-does-not-fetch-on-initial-render-when-disabled`                                                               | `application.applicationservice.use-model`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-replies-lazy-fetches-replies-when-enabled`                                                                                 | `application.applicationservice.use-model`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-spec-maps-the-api-spec-fixture-derives-per-layer-node-type-info-from-node-schemas-keys-plus-the-f2c5a9ff`                  | `application.applicationservice.use-spec`                           | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-viewport-history-applies-a-viewport-set-from-outside-silently-once`                                                        | `application.applicationservice.use-viewport-history`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-viewport-history-ignores-a-viewport-scoped-to-another-canvas-and-offers-a-matching-one-as-e3fb6443`                        | `application.applicationservice.use-viewport-history`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-viewport-history-records-a-dwell-rounded-and-scoped-to-the-canvas-without-applying-it-back`                                | `application.applicationservice.use-viewport-history`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.use-viewport-history-records-every-canvas-move-the-mount-fit-included-with-its-cause`                                          | `application.applicationservice.use-viewport-history`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.viewport-vp-param-formats-center-to-0-1-zoom-to-4-significant-digits-then-the-scope-tag`                                       | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.viewport-vp-param-gives-different-layouts-of-the-same-layer-different-tags`                                                    | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.viewport-vp-param-only-fits-the-canvas-it-was-recorded-on-a-tagless-older-link-fits-any`                                       | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.viewport-vp-param-rejects-j`                                                                                                   | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.viewport-vp-param-round-trips-a-parsed-param-equals-the-rounded-viewport-it-came-from`                                         | `application.applicationservice.graph-viewport-key`                 | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.warming-polls-only-while-warming`                                                                                              | `application.applicationservice.use-tier1`                          | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-a-new-token-after-a-rest-fallback-tries-the-websocket-again-with-the-new-token`                               | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-a-server-error-frame-is-not-a-transport-error-emits-the-servers-type-error-as-389c934a`                       | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-auth-via-sec-web-socket-protocol-passes-no-subprotocol-when-no-token-is-set`                                  | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-auth-via-sec-web-socket-protocol-passes-token-actual-token-as-the-web-socket-08da44fa`                        | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-disconnect-clears-a-pending-reconnect-timer-so-no-socket-is-created-later`                                    | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-disconnect-detaches-all-handlers-and-closes-the-socket`                                                       | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-json-rpc-double-emit-guard-the-regression-dispatches-a-json-rpc-frame-no-type-to-d0e7c24f`                    | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-json-rpc-double-emit-guard-the-regression-dispatches-a-json-rpc-notification-no-2d3d6032`                     | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-orphan-guard-strict-mode-double-invoke-returns-early-without-a-new-socket-when-fea4196d`                      | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-orphan-guard-strict-mode-double-invoke-tears-down-a-prior-non-open-socket-when-f01e6a58`                      | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-reconnect-backoff-does-not-reconnect-after-an-intentional-disconnect`                                         | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-reconnect-backoff-schedules-a-reconnect-with-exponential-backoff-on-an-unexpected-f3243b34`                   | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-the-checkout-feed-dr-serve-drops-an-event-stamped-for-another-checkout-and-passes-614bcd3e`                   | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-the-checkout-feed-dr-serve-subscribes-again-after-a-reconnect`                                                | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-the-checkout-feed-dr-serve-subscribes-to-the-checkout-shown-on-open-and-moves-the-b82de064`                   | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-typed-app-frames-does-not-fire-a-model-listener-for-a-json-rpc-frame`                                         | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.websocket-client-typed-app-frames-fires-both-the-typed-listener-and-the-generic-message-listener-39526ac2`                     | `application.applicationservice.web-socket-client`                  | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.with-chat-context-puts-the-context-block-before-the-question-or-leaves-the-question-alone`                                     | `application.applicationservice.chat-context-builder`               | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.wording-announces-the-start-each-phase-and-each-quarter-not-every-frame`                                                       | `application.applicationservice.commit-progress`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcasesketch.tests.application.applicationservice`                        | `testing.testcasesketch.wording-labels-determinate-and-indeterminate-progress-with-grouped-counts`                                                     | `application.applicationservice.commit-progress`                    | `application` | `tests`      | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                                                 | `application.applicationservice.chat-service`                       | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                                                 | `application.applicationservice.use-annotations`                    | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                                                 | `application.applicationservice.use-changesets`                     | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                                                 | `application.applicationservice.use-model`                          | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                                                 | `application.applicationservice.use-spec`                           | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                                                 | `application.applicationservice.web-socket-client`                  | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.c4-diagram-layout`                  | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.c4-model-transform`                 | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.c4-view-scoping`                    | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.change-origin-helpers`              | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.changeset-drift`                    | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.changeset-impact-analysis`          | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.changeset-op-rows`                  | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.changeset-purpose`                  | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.changeset-review-model`             | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.chat-adapter`                       | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.chat-panel-layout`                  | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.graph-viewport-key`                 | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.layer-domain-palette`               | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.layered-reach`                      | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.markdown-excerpt`                   | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.model-graph-transform`              | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.predicate-definitions`              | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.search-index`                       | `application` | `covers`     | many-to-many | medium   |
| `testing.testcoveragetarget.covers.application.applicationservice`                   | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                                      | `application.applicationservice.structural-predicate-classifier`    | `application` | `covers`     | many-to-many | medium   |
| `ux.uxapplication.aggregates.application.applicationcomponent`                       | `ux.uxapplication.embedded-architecture-viewer`                                                                                                        | `application.applicationcomponent.embedded-viewer-spa`              | `application` | `aggregates` | many-to-many | medium   |

## Element Reference

### Embedded Viewer SPA {#embedded-viewer-spa}

**ID**: `application.applicationcomponent.embedded-viewer-spa`

**Type**: `applicationcomponent`

The viewer as deployed: the static bundle (index.html, hashed JS and CSS, fonts and licences, manifest.json) that dr serve or the Vite dev server serves and a browser runs. It reads its data from the dr serve that served it (REST and WebSocket, same origin; through the Vite proxy in development), so it is deployed wherever a dr serve is. Placed on each node that serves it.

#### Attributes

| Name | Value    |
| ---- | -------- |
| type | internal |

#### Relationships

| Type        | Related Element                                 | Predicate    | Direction |
| ----------- | ----------------------------------------------- | ------------ | --------- |
| inter-layer | `technology.artifact.embedded-app-bundle`       | `depends-on` | outbound  |
| inter-layer | `technology.node.dr-serve-e2e`                  | `serves`     | inbound   |
| inter-layer | `technology.node.dr-serve-installed-cli`        | `serves`     | inbound   |
| inter-layer | `technology.node.vite-dev-server`               | `serves`     | inbound   |
| inter-layer | `ux.uxapplication.embedded-architecture-viewer` | `aggregates` | inbound   |

### Chat Turn Queued {#chat-turn-queued}

**ID**: `application.applicationevent.chat-turn-queued`

**Type**: `applicationevent`

chat.turn.queued \{conversation_id, project, checkout, position, running, max_turns, message\}: a DrBot send waits behind the process's running-turn cap. The chat shows the queued state on the pending reply.

#### Attributes

| Name      | Value       |
| --------- | ----------- |
| eventType | integration |

#### Relationships

| Type        | Related Element                                      | Predicate  | Direction |
| ----------- | ---------------------------------------------------- | ---------- | --------- |
| intra-layer | `application.applicationfunction.chat-frame-routing` | `triggers` | outbound  |

### Chat Turn Started {#chat-turn-started}

**ID**: `application.applicationevent.chat-turn-started`

**Type**: `applicationevent`

chat.turn.started \{conversation_id, project, checkout, waited_ms\}: a queued DrBot send starts. The chat clears the queued state.

#### Attributes

| Name      | Value       |
| --------- | ----------- |
| eventType | integration |

#### Relationships

| Type        | Related Element                                      | Predicate  | Direction |
| ----------- | ---------------------------------------------------- | ---------- | --------- |
| intra-layer | `application.applicationfunction.chat-frame-routing` | `triggers` | outbound  |

### Checkout Removed {#checkout-removed}

**ID**: `application.applicationevent.checkout-removed`

**Type**: `applicationevent`

checkout.removed \{project, checkout\}: the central process found the checkout gone; its subscribers' DrBot turns end. The shell shows the Checkout Unavailable error for it.

#### Attributes

| Name      | Value       |
| --------- | ----------- |
| eventType | integration |

#### Relationships

| Type        | Related Element                                              | Predicate  | Direction |
| ----------- | ------------------------------------------------------------ | ---------- | --------- |
| intra-layer | `application.applicationfunction.checkout-feed-subscription` | `triggers` | outbound  |
| intra-layer | `application.applicationfunction.checkout-store`             | `triggers` | outbound  |

### Server Stopping {#server-stopping}

**ID**: `application.applicationevent.server-stopping`

**Type**: `applicationevent`

server.stopping \{project, checkout\}: the central process is shutting down. The shell says so; the websocket client reconnects and resubscribes when a process answers again.

#### Attributes

| Name      | Value  |
| --------- | ------ |
| eventType | system |

#### Relationships

| Type        | Related Element                                              | Predicate  | Direction |
| ----------- | ------------------------------------------------------------ | ---------- | --------- |
| intra-layer | `application.applicationfunction.checkout-feed-subscription` | `triggers` | outbound  |
| intra-layer | `application.applicationfunction.checkout-store`             | `triggers` | outbound  |

### Auth Store {#auth-store}

**ID**: `application.applicationfunction.auth-store`

**Type**: `applicationfunction`

Zustand store managing the DR CLI auth token, authentication state, and magic-link token extraction

#### Relationships

| Type        | Related Element                                       | Predicate  | Direction |
| ----------- | ----------------------------------------------------- | ---------- | --------- |
| intra-layer | `application.applicationservice.generated-api-client` | `realizes` | outbound  |

### Chat Frame Routing {#chat-frame-routing}

**ID**: `application.applicationfunction.chat-frame-routing`

**Type**: `applicationfunction`

In chatService: sends project and checkout with chat.send, chat.cancel and chat.status; ignores any chat notification whose conversation_id or project/checkout is not the current conversation's; starts a new conversation when the checkout changes (a conversation belongs to one checkout); and marks the pending reply queued on chat.turn.queued (position, the server's message) until chat.turn.started.

#### Relationships

| Type        | Related Element                                              | Predicate    | Direction |
| ----------- | ------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `data-model.objectschema.checkout-ref`                       | `accesses`   | outbound  |
| inter-layer | `motivation.requirement.keep-checkouts-apart-in-one-browser` | `satisfies`  | outbound  |
| intra-layer | `application.applicationevent.chat-turn-queued`              | `triggers`   | inbound   |
| intra-layer | `application.applicationevent.chat-turn-started`             | `triggers`   | inbound   |
| intra-layer | `application.applicationfunction.checkout-store`             | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.chat-service`                | `realizes`   | outbound  |

### Chat Store {#chat-store}

**ID**: `application.applicationfunction.chat-store`

**Type**: `applicationfunction`

Zustand store managing chat conversation history, streaming state, and active tool invocations for the AI assistant

#### Relationships

| Type        | Related Element                                    | Predicate    | Direction |
| ----------- | -------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.chat-message`             | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.tool-invocation-content`  | `accesses`   | outbound  |
| intra-layer | `application.applicationfunction.connection-store` | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.chat-validation`   | `serves`     | inbound   |

### Checkout Feed Subscription {#checkout-feed-subscription}

**ID**: `application.applicationfunction.checkout-feed-subscription`

**Type**: `applicationfunction`

In websocketClient: sends \{action: subscribe, project, checkout\} for the checkout shown (on connect, after a reconnect, and on a switch, with unsubscribe for the one left), and drops every plain event stamped with another project or checkout before it reaches a handler. Hands checkout.removed and server.stopping to checkoutStore.

#### Relationships

| Type        | Related Element                                              | Predicate    | Direction |
| ----------- | ------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `data-model.objectschema.checkout-ref`                       | `accesses`   | outbound  |
| inter-layer | `motivation.requirement.keep-checkouts-apart-in-one-browser` | `satisfies`  | outbound  |
| intra-layer | `application.applicationevent.checkout-removed`              | `triggers`   | inbound   |
| intra-layer | `application.applicationevent.server-stopping`               | `triggers`   | inbound   |
| intra-layer | `application.applicationfunction.checkout-store`             | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.web-socket-client`           | `realizes`   | outbound  |
| intra-layer | `application.message.feed-subscription`                      | `triggers`   | outbound  |

### Checkout Store {#checkout-store}

**ID**: `application.applicationfunction.checkout-store`

**Type**: `applicationfunction`

stores/checkoutStore.ts: Zustand store holding the checkout the route names and whether it is unavailable (and why). Not persisted: the URL is the authority. Read outside React by the websocket client and the chat service.

#### Relationships

| Type        | Related Element                                                                                                | Predicate    | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.checkout-ref`                                                                         | `accesses`   | outbound  |
| inter-layer | `testing.testcasesketch.checkout-store-clears-a-stopping-notice-when-the-process-answers-again-not-a-removal`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.checkout-store-marks-only-the-checkout-shown-unavailable-and-a-new-checkout-clears-it` | `tests`      | inbound   |
| intra-layer | `application.applicationevent.checkout-removed`                                                                | `triggers`   | inbound   |
| intra-layer | `application.applicationevent.server-stopping`                                                                 | `triggers`   | inbound   |
| intra-layer | `application.applicationfunction.chat-frame-routing`                                                           | `depends-on` | inbound   |
| intra-layer | `application.applicationfunction.checkout-feed-subscription`                                                   | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.chat-service`                                                                  | `realizes`   | outbound  |
| intra-layer | `application.applicationservice.checkout-scope`                                                                | `realizes`   | outbound  |

### Connection Store {#connection-store}

**ID**: `application.applicationfunction.connection-store`

**Type**: `applicationfunction`

Zustand store tracking WebSocket connection state (connected/disconnected/reconnecting) to the DR CLI server

#### Relationships

| Type        | Related Element                                    | Predicate    | Direction |
| ----------- | -------------------------------------------------- | ------------ | --------- |
| intra-layer | `application.applicationfunction.chat-store`       | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.web-socket-client` | `realizes`   | outbound  |

### Local Review Store {#local-review-store}

**ID**: `application.applicationfunction.local-review-store`

**Type**: `applicationfunction`

Zustand store (persisted to localStorage as dr-viewer-local-review) holding verdicts by changeset and sequence when the dr CLI can't store them, and the blockers seen per kept delete.

#### Relationships

| Type        | Related Element                                       | Predicate  | Direction |
| ----------- | ----------------------------------------------------- | ---------- | --------- |
| inter-layer | `data-model.objectschema.review-decision`             | `accesses` | outbound  |
| inter-layer | `data-store.collection.local-review-verdicts`         | `accesses` | outbound  |
| intra-layer | `application.applicationservice.use-changeset-review` | `realizes` | outbound  |

### UI Store {#ui-store}

**ID**: `application.applicationfunction.ui-store`

**Type**: `applicationfunction`

Zustand store for UI state: view (Model, Schema, Changesets or Architecture), layer, selection, changeset, graph/page mode, nav accordion, graph settings and canvas tone, plus the Architecture view's C4 level, scope element and selected box. A first visit gets a light canvas and DrBot closed; preferences persist to localStorage and a persisted choice wins; navigation state, the C4 level and scope included, is the router's and is not persisted.

#### Relationships

| Type        | Related Element                                                                                                                                        | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- | --------- |
| inter-layer | `data-model.objectschema.graph-move`                                                                                                                   | `accesses` | outbound  |
| inter-layer | `data-store.collection.ui-preferences`                                                                                                                 | `accesses` | outbound  |
| inter-layer | `testing.testcasesketch.architecture-view-state-c4-level-scope-selected-box-does-not-persist-the-c4-level-scope-or-9202dcca`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-state-c4-level-scope-selected-box-keeps-a-scope-only-at-the-component-level`                                 | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-state-c4-level-scope-selected-box-select-c4-and-restore-c4-are-not-navigations`                              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-state-c4-level-scope-selected-box-show-c4-opens-a-diagram-as-a-navigation-and-e568ecee`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-does-not-persist-the-overlaid-changeset-48c2b3f6`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-never-touches-the-changesets-views-own-c01a8495`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-restore-c4-sets-the-overlay-from-the-url-a1e3f568`                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-show-c4-keeps-the-overlay-across-levels-871930ff`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-show-c4-overlay-is-a-navigation-that-keeps-cfbb68d8`                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-show-c4-overlay-with-the-changeset-already-fe65933a`                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-the-overlaid-changeset-c4-changeset-id-starts-with-no-changeset-overlaid`                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.first-visit-defaults-vs-a-persisted-choice-596-597-a-first-visit-on-a-wide-window-still-gets-a-light-canvas-and-dr-bot-closed` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.first-visit-defaults-vs-a-persisted-choice-596-597-a-persisted-dark-canvas-and-open-dr-bot-still-win-over-the-defaults`        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.first-visit-defaults-vs-a-persisted-choice-596-597-a-persisted-dr-bot-size-out-of-range-or-f6a43fee`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.focus-page-view-target-layer-overview-vs-node-detail-select-layer-sets-focus-to-layer`                                         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.focus-page-view-target-layer-overview-vs-node-detail-select-node-select-graph-node-navigate-to-6a261bdc`                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.focus-page-view-target-layer-overview-vs-node-detail-starts-as-layer`                                                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.focus-page-view-target-layer-overview-vs-node-detail-toggle-layer-sets-focus-to-layer-when-ba1fdca1`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-layout-display-preferences-default-to-organic-layout-boundaries-on-every-relation-visible-c5a4dba8`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-layout-display-preferences-set-graph-layout-switches-the-layout-engine`                                                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-layout-display-preferences-set-node-display-switches-between-card-and-pill`                                              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-layout-display-preferences-set-node-margin-preset-switches-the-preset`                                                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-layout-display-preferences-toggle-cluster-boundaries-flips-show-cluster-boundaries`                                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-layout-display-preferences-toggle-show-all-relations-flips-show-all-relations`                                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-layout-display-preferences-toggle-show-inter-layer-nodes-flips-show-inter-layer-nodes`                                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-moves-619-drops-impacts-opened-groups-when-a-navigation-lands-in-model-on-the-same-layer-id`                             | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-moves-619-drops-opened-groups-with-the-layer-the-view-or-the-by-type-view`                                               | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-moves-619-keeps-the-move-seq-rising-across-a-checkout-switch`                                                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-moves-619-records-a-move-with-each-deliberate-graph-action-in-the-same-write`                                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-moves-619-records-every-clear-with-target-null`                                                                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-moves-619-records-no-move-on-restores`                                                                                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.graph-moves-619-records-the-viewport-cause-as-a-dwell-recentre-or-fit`                                                         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.highlighted-edge-id-transient-cross-view-highlight-clears-on-the-next-explicit-selection-a-fresh-2a3d8b66`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.highlighted-edge-id-transient-cross-view-highlight-clears-on-the-next-explicit-selection-select-9ffca8bf`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.highlighted-edge-id-transient-cross-view-highlight-clears-on-the-next-explicit-selection-toggle-1a7a2152`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.highlighted-edge-id-transient-cross-view-highlight-clears-on-the-next-explicit-selection-toggle-e5ecd4a2`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.local-storage-persistence-canvas-theme-light-by-default-persists-across-a-reload`                                              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.local-storage-persistence-dr-bot-open-closed-state-persists-across-a-reload`                                                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.local-storage-persistence-graph-layout-setting-persists-across-a-reload`                                                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mode-graph-page-toggle-persists-across-a-layer-node-selection-design-mode-toggle-persists-across-3ccf9f32`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.mode-graph-page-toggle-set-mode-switches-the-mode`                                                                             | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.navigate-to-element-cross-layer-navigation-same-layer-navigation-keeps-the-expanded-layers-set-c59270be`                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.navigate-to-element-cross-layer-navigation-switches-layer-id-keeps-the-model-view-and-expands-the-58e03b42`                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.navigate-to-element-with-edge-cross-view-navigation-from-a-predicate-click-behaves-like-navigate-to-0232fbdd`                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.navigate-to-element-with-edge-cross-view-navigation-from-a-predicate-click-does-not-persist-953ed5f4`                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.navigate-to-spec-node-cross-layer-navigation-in-schema-view-stays-in-the-schema-view-and-switches-99f64adb`                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.persist-hydration-validates-graph-layout-node-margin-preset-show-inter-layer-nodes-falls-back-to-98f0a96f`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.persist-hydration-validates-graph-layout-node-margin-preset-show-inter-layer-nodes-falls-back-to-a76359d4`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.persist-hydration-validates-graph-layout-node-margin-preset-show-inter-layer-nodes-keeps-a-09783d4e`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.persist-hydration-validates-graph-layout-node-margin-preset-show-inter-layer-nodes-keeps-the-7dacf17c`                         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.persist-hydration-validates-inspector-follow-falls-back-to-1-layer-for-an-invalid-stored-value-s`                              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.persist-hydration-validates-inspector-follow-keeps-a-valid-stored-depth-s`                                                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.persist-hydration-validates-model-view-falls-back-to-the-graph-for-an-invalid-stored-value-s`                                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.persist-hydration-validates-model-view-keeps-a-valid-stored-view-s`                                                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.persist-hydration-validates-model-view-persists-the-choice`                                                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-a-node-selection-d5ef826a`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-clear-edge-5c674d20`                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-does-not-persist-b09a8cde`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-select-edge-sets-bc239ee3`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-select-layer-and-76820b98`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-select-node-select-5e30da1e`                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-set-highlighted-bda650c6`                      | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-toggle-layer-cbdf5693`                         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-edge-set-highlighted-edge-id-edge-selection-mutually-exclusive-with-node-toggle-section-dadd2e34`                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-clamps-the-panel-size-and-the-dock-width-to-their-limits-50d1110e`                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-select-changeset-switches-to-the-changesets-view`                                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-select-layer-clears-selection-and-expands-the-layer-under-f85d4217`                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-toggle-chat-expands-a-collapsed-dock-instead-of-closing-f5c164ec`                    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-layer-select-changeset-toggle-chat-toggle-chat-flips-chat-open`                                                         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-node-select-graph-node-select-graph-node-expands-the-active-section-and-layer-when-set`                                 | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.select-node-select-graph-node-select-node-sets-selected-id-without-touching-the-view`                                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.toggle-canvas-dark-toggles-body-dark-canvas-and-the-canvas-dark-flag`                                                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.toggle-layer-collapsing-a-layer-keeps-the-current-selection`                                                                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.toggle-layer-expands-a-layer-sets-it-active-clears-selection-activates-the-section`                                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.toggle-section-clears-selected-id-on-a-genuine-view-switch-selection-ids-are-not-portable-across-03048b0d`                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.toggle-section-collapses-an-expanded-section-and-activates-its-view`                                                           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.toggle-section-expands-a-collapsed-section-and-switches-the-view-to-it`                                                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.toggle-section-toggling-the-already-active-section-pure-expand-collapse-leaves-selection-untouched`                            | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.ui-store-default-state-defaults-to-a-light-canvas-and-dr-bot-closed-on-a-first-visit`                                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.ui-store-default-state-exposes-the-expected-action-surface-and-seeds-the-model-section`                                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.ui-store-local-storage-persistence-does-not-persist-navigation-state-view-layer-id-selected-id-8f2fc725`                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.ui-store-local-storage-persistence-persists-canvas-dark-chat-open-and-the-graph-settings-under-6586daaf`                       | `tests`    | inbound   |
| intra-layer | `application.applicationservice.use-edge-interaction`                                                                                                  | `realizes` | outbound  |
| intra-layer | `application.applicationservice.use-viewport-history`                                                                                                  | `realizes` | outbound  |
| intra-layer | `application.applicationservice.chat-panel-layout`                                                                                                     | `serves`   | inbound   |
| intra-layer | `application.applicationservice.shell-params`                                                                                                          | `serves`   | inbound   |

### DR CLI REST Interface {#dr-cli-rest-interface}

**ID**: `application.applicationinterface.dr-cli-rest-interface`

**Type**: `applicationinterface`

The HTTP REST interface through which the embedded app communicates with the DR CLI visualization server

#### Attributes

| Name          | Value |
| ------------- | ----- |
| interfaceType | api   |
| protocol      | HTTP  |

#### Relationships

| Type        | Related Element                                       | Predicate     | Direction |
| ----------- | ----------------------------------------------------- | ------------- | --------- |
| intra-layer | `application.applicationservice.generated-api-client` | `assigned-to` | outbound  |

### DR CLI WebSocket Interface {#dr-cli-websocket-interface}

**ID**: `application.applicationinterface.dr-cli-web-socket-interface`

**Type**: `applicationinterface`

The WebSocket interface for subscribing to real-time model/changeset/annotation update events

#### Attributes

| Name          | Value     |
| ------------- | --------- |
| interfaceType | api       |
| protocol      | WebSocket |

#### Relationships

| Type        | Related Element                                    | Predicate     | Direction |
| ----------- | -------------------------------------------------- | ------------- | --------- |
| intra-layer | `application.applicationservice.json-rpc-handler`  | `assigned-to` | outbound  |
| intra-layer | `application.applicationservice.web-socket-client` | `assigned-to` | outbound  |

### C4 Changeset Diff {#c4-changeset-diff}

**ID**: `application.applicationservice.c4-changeset-diff`

**Type**: `applicationservice`

`data/c4/c4Diff.ts`: `diffC4(base, after, trace)` matches C4 elements across the two models by the model elements behind them (UUID, then dotted id), so a rename reads as changed; it gives each box a status (added, removed, moved, changed, parts changed) and each arrow one (added, removed, relabelled, or relinked: same label, different model links), with the change sequences behind each, roll-ups of changes below a box, and the changes no diagram shows (counted, never dropped). Ids are union ids (the after id, else a removed element's base id). `unionC4View` is the diagram drawn: the after view plus removed boxes and arrows as ghosts.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.c4-diff`                                                                                                     | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-model`                                                                                                    | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-view`                                                                                                     | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-changeset-overlay`                                                                                                | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.changesets-read-as-architecture-change`                                                                       | `satisfies`  | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                           | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.changeset-overlay-step`                                                                                          | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-counts-a-change-to-an-element-no-rule-places`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-passes-on-what-the-overlay-could-not-place-or-netted-out`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-added-with-the-parent-whose-parts-changed`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-changed-its-own-element-or-one-folded-onto-it`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-matches-a-renamed-element-by-its-uuid-changed-not-removed-and-added`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-moved-its-parent-changed-and-both-parents-parts-changed`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-removed-and-the-arrows-at-it`                                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-between-two-builds-of-one-model-matched-by-sources-not-identity`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-for-an-empty-changeset`                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-relationship-statuses-added-with-the-change-behind-it`                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-relationship-statuses-relabelled-a-new-label-on-an-existing-arrow`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-relationship-statuses-relinked-same-label-another-model-link-behind-it`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-roll-up-to-the-box-a-diagram-shows-counts-an-arrow-on-the-elements-that-hold-both-its-ends`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-cannot-bring-back-links-an-applied-delete-took-without-a-815f0d56`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-gives-one-diff-for-a-changeset-applied-forward-or-reverted-dfa2fb04` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-draws-a-removed-element-back-in-under-its-base-parent-with-its-arrows`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-is-the-after-model-itself-when-nothing-was-removed`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-is-the-plain-view-for-an-unchanged-model`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-marks-a-lifted-arrow-relinked-when-only-the-links-behind-it-change`                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-opens-a-removed-container-as-a-ghost-scope`                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-view-a-component-diagram-past-the-outside-cap-leaves-the-same-outsiders-off-both-sides-so-17362412`  | `tests`      | inbound   |
| intra-layer | `application.applicationservice.c4-model-transform`                                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.c4-view-scoping`                                                                                      | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.changeset-model-overlay`                                                                              | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-c4model`                                                                                          | `depends-on` | inbound   |

### C4 Diagram Export {#c4-diagram-export}

**ID**: `application.applicationservice.c4-diagram-export`

**Type**: `applicationservice`

`data/c4/c4Export.ts` (pure): `toSvg(view, layout, marks, palette)` draws a self-contained SVG from the laid-out view (no DOM capture: boundary, cards, right-angle arrows and labels, colours and fonts inlined); `toPlantUml(view, marks)` writes C4-PlantUML (the C4 stdlib include, Person / System / System_Ext / Container / ContainerDb / Component, System_Boundary / Container_Boundary, Rel with the arrow's labels, marks as $tags with a legend); `toStructurizr(view, marks)` writes a Structurizr DSL workspace holding this diagram's elements and one view of its kind (systemContext / container / component) including exactly the drawn elements, marks as tags. Identifiers are made valid per format and text is escaped. `toPng` rasterises the SVG through a canvas at 2x.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.c4-export-mark`                                                                                              | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-model`                                                                                                    | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-view`                                                                                                     | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-diagram-export`                                                                                                   | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-overlay-change-counts`                                                                                            | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.diagrams-travel-outside-the-viewer`                                                                           | `satisfies`  | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                           | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.diagram-export-step`                                                                                             | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-export-downloads-each-format-named-after-the-diagram-overlaid-with-e3a85da6`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-export-the-open-export-menu-passes-axe-wcag-2-1-aa-on-the-tone-canvas`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-c4-plant-uml-keeps-identifiers-valid-and-unique-and-quotes-safe`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-c4-plant-uml-puts-a-component-diagram-inside-its-container-and-writes-marks-as-tags-with-09987d4d`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-c4-plant-uml-puts-a-container-diagram-inside-the-system-boundary-with-a-data-store-and-an-f56309ca` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-c4-plant-uml-writes-a-context-diagram-with-the-level-include-each-element-by-kind-and-no-9800b42e`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-names-and-colours-draws-a-png-at-2x-or-smaller-when-that-canvas-would-be-too-large-for-a-e88df82f`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-names-and-colours-names-a-file-after-the-diagram`                                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-names-and-colours-reads-heimdalls-token-values-as-hex`                                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-structurizr-dsl-gives-a-component-view-whose-scope-has-no-container-the-unassigned-one`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-structurizr-dsl-keeps-sibling-names-unique-as-structurizr-requires`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-structurizr-dsl-nests-a-component-view-inside-its-container-and-writes-marks-as-tags-with-6f7fb30f` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-structurizr-dsl-writes-a-container-view-of-the-system-including-exactly-the-drawn-elements`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-structurizr-dsl-writes-a-system-context-view-with-people-and-external-systems-outside-the-333082e7` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-draws-a-mark-as-an-outline-a-chip-with-its-glyph-and-words-and-a-dashed-coloured-arrow`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-draws-an-overlays-change-counts-as-the-screen-does-on-the-chip-and-at-the-end-of-the-b74031ee`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-draws-the-boundary-a-card-per-element-and-an-arrow-per-relationship-nothing-more`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-escapes-the-text-it-draws`                                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-has-no-boundary-on-a-context-diagram`                                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-wraps-a-long-name-at-words-and-ends-what-is-left-over-with-an-ellipsis`                         | `tests`      | inbound   |
| intra-layer | `application.applicationservice.c4-diagram-layout`                                                                                    | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.c4-diagram-marks`                                                                                     | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.c4-model-transform`                                                                                   | `depends-on` | outbound  |

### C4 Diagram Layout {#c4-diagram-layout}

**ID**: `application.applicationservice.c4-diagram-layout`

**Type**: `applicationservice`

data/c4/c4Layout.ts: turns one C4 view into Heimdall graph nodes and edges (c4Graph: the scope's boundary is the parent of its boxes, every box a fixed-size card) and lays it out synchronously with Heimdall's compoundLayout (top to bottom). Returns absolute boxes for elements and the boundary plus a route and label position per relationship, so the SVG export draws what GraphCanvas draws. Arrow labels are wrapped to Heimdall's edgeLabelMaxWidth and placed with findClearLabelPosition; none is cut. Pure, so no cache or loader.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                  | Predicate    | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.c4-view`                                                                                                | `accesses`   | outbound  |
| inter-layer | `product.feature.c4-architecture-diagrams`                                                                                       | `realizes`   | outbound  |
| inter-layer | `testing.testcasesketch.c4-layout-a-marked-arrow-label-cuts-the-glyph-and-labels-never-the-count`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-draws-a-context-diagram-without-a-boundary`                                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-is-pure-the-same-view-lays-out-the-same`                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-is-the-canvass-graph-the-boundary-is-a-group-of-the-in-scope-cards-outside-cards-and-21a13a44` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-keeps-every-label-inside-the-diagram`                                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-labels-an-arrow-with-its-predicates-and-past-one-link-a-count`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-lays-out-nothing-for-an-empty-view`                                                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-places-every-element-inside-its-boundary-and-everything-else-outside-it`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-routes-one-arrow-per-relationship-from-box-edge-to-box-edge-with-a-label`                      | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                | `covers`     | inbound   |
| intra-layer | `application.applicationservice.c4-diagram-export`                                                                               | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.c4-view-scoping`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-c4model`                                                                                     | `depends-on` | inbound   |

### C4 Diagram Marks {#c4-diagram-marks}

**ID**: `application.applicationservice.c4-diagram-marks`

**Type**: `applicationservice`

ui/c4DiagramMarks.ts: one mark resolution for a C4 box or arrow (cardMark / edgeMark / isGhost) from a changeset overlay or a plan comparison, shared by C4Diagram on screen and by the export (toExportMarks resolves each token to a colour).

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.c4-export-mark`                                                                                              | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-view`                                                                                                     | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.plan-verification`                                                                                           | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-changeset-overlay`                                                                                                | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-plan-vs-as-built`                                                                                                 | `realizes`   | outbound  |
| inter-layer | `testing.testcasesketch.c4-diagram-marks-a-comparison-marks-a-card-with-its-verdict-and-wins-over-an-overlay`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-marks-an-overlay-gives-an-arrow-its-op-colour-and-for-an-export-the-dash-the-canvas-d055955e`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-marks-an-overlay-marks-a-card-with-its-op-outline-glyph-and-words-and-a-box-whose-parts-954d6db6`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-marks-as-c4-export-marks-carries-the-same-status-glyph-and-words-with-each-colour-77f111b4`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-marks-as-c4-export-marks-takes-a-comparisons-verdicts-and-roll-ups-never-the-overlays`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-marks-change-counts-629-exports-the-same-chip-and-count`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-marks-change-counts-629-never-counts-on-a-comparison-mark`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-marks-change-counts-629-puts-the-count-on-a-boxs-chip-and-in-its-words-and-leaves-it-off-602629c2` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-marks-change-counts-629-puts-the-count-on-an-arrow-past-one-in-its-words-and-as-the-c45f920d`      | `tests`      | inbound   |
| intra-layer | `application.applicationservice.c4-diagram-export`                                                                                    | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.verdict-styles`                                                                                       | `depends-on` | outbound  |

### C4 Link Resolution {#c4-link-resolution}

**ID**: `application.applicationservice.c4-link-resolution`

**Type**: `applicationservice`

data/c4/c4Link.ts: a pure function from a C4 model and a link's level, scope and node (model element ids: dotted id or UUID, or C4 ids) to the C4 ids and the diagram that shows the box: a person, system or external system on Context, a container on Container, a component on its parent's Component diagram. Reads the C4 model's elementOf / anchorsOf; holds no C4 rule.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                  | Predicate    | Direction |
| ----------- | ------------------------------------------------ | ------------ | --------- |
| inter-layer | `data-model.objectschema.c4-model`               | `accesses`   | outbound  |
| inter-layer | `product.feature.links-by-element-id`            | `realizes`   | outbound  |
| inter-layer | `ux.view.architecture-view`                      | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.architecture-entry-step`    | `uses`       | inbound   |
| intra-layer | `application.applicationservice.c4-view-scoping` | `depends-on` | outbound  |

### C4 Model Transform {#c4-model-transform}

**ID**: `application.applicationservice.c4-model-transform`

**Type**: `applicationservice`

`data/c4/c4Model.ts`: the adapter from a mapped graph (the DR CLI's spec mapping `c4`, read by `Mapped Graph Client`) to the C4 model the diagrams draw. It makes the Maps the views need (element by id, children, model element to C4 element, what was folded where), names each source with the element it came from, and keeps the C4 kinds. The C4 rules (which model types are people, containers or components, what folds onto what, which arrows are derived) are the CLI's, in `spec/mappings/c4`, and maintained through Context Studio; the viewer has none. Every C4 element and relationship keeps the dotted ids of its sources.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.c4-model`                                                                                                    | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.mapped-graph`                                                                                                | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.plan-verification`                                                                                           | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-architecture-diagrams`                                                                                            | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.architecture-reads-as-c4-diagrams`                                                                            | `satisfies`  | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                           | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.architecture-entry-step`                                                                                         | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-c4-plant-uml-keeps-identifiers-valid-and-unique-and-quotes-safe`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-escapes-the-text-it-draws`                                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-containment-leaves-unowned-components-unassigned-when-the-model-has-several-application-d0eced5c`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-containment-nests-components-by-composes-and-puts-unowned-ones-in-the-app-container`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-containment-never-closes-a-containment-cycle`                                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-containment-puts-an-element-several-parents-claim-under-their-nearest-common-ancestor`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-containment-reads-ux-views-sub-views-and-library-components-as-components-nested-by-421176fc`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-containment-stands-in-a-container-when-the-model-has-none-and-says-so`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-elements-and-identity-gives-a-container-its-technology-from-the-model-and-a-component-the-ef081318`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-elements-and-identity-merges-a-persona-and-its-business-role-into-one-person`                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-elements-and-identity-reads-an-actor-by-its-type-and-one-external-system-for-a-same-named-820f1737`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-of-the-real-fixture-accounts-for-every-model-element-a-c4-element-folded-onto-one-a-7bd2b577`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-of-the-real-fixture-places-every-element-in-exactly-one-parent-chain-that-ends-at-the-1523f51b`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-relationships-derives-the-arrows-the-model-holds-as-a-two-link-path`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-relationships-folds-what-is-not-a-c4-element-onto-the-one-it-tests-or-references-and-31f28e39`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-relationships-keeps-the-source-ids-of-every-element-and-relationship`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-model-relationships-turns-serves-round-so-every-arrow-reads-as-a-use`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-lifting-caps-the-outside-of-a-component-diagram-at-the-most-linked-and-says-how-many-it-f2c645dc`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-lifting-merges-several-links-between-one-pair-into-one-arrow-with-a-count-and-its-labels`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-scope-falls-back-to-the-default-container-for-an-unknown-or-part-less-scope`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-finds-an-element-by-the-shortened-id-the-cli-gives-a-long-name-and-4a4e4acc` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.comparison-model-the-model-a-comparison-is-drawn-on-applies-a-staged-plan-then-lays-a-staged-as-c4277a89`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-counts-a-change-to-an-element-no-rule-places`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-passes-on-what-the-overlay-could-not-place-or-netted-out`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-added-with-the-parent-whose-parts-changed`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-changed-its-own-element-or-one-folded-onto-it`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-matches-a-renamed-element-by-its-uuid-changed-not-removed-and-added`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-moved-its-parent-changed-and-both-parents-parts-changed`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-removed-and-the-arrows-at-it`                                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-between-two-builds-of-one-model-matched-by-sources-not-identity`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-for-an-empty-changeset`                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-relationship-statuses-added-with-the-change-behind-it`                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-relationship-statuses-relabelled-a-new-label-on-an-existing-arrow`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-relationship-statuses-relinked-same-label-another-model-link-behind-it`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-roll-up-to-the-box-a-diagram-shows-counts-a-change-on-every-ancestor-so-each-level-shows-it`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-roll-up-to-the-box-a-diagram-shows-counts-an-arrow-on-the-elements-that-hold-both-its-ends`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-cannot-bring-back-links-an-applied-delete-took-without-a-815f0d56`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-gives-one-diff-for-a-changeset-applied-forward-or-reverted-dfa2fb04` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-draws-a-removed-element-back-in-under-its-base-parent-with-its-arrows`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-is-the-after-model-itself-when-nothing-was-removed`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-marks-a-lifted-arrow-relinked-when-only-the-links-behind-it-change`                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-opens-a-removed-container-as-a-ghost-scope`                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-view-a-component-diagram-past-the-outside-cap-leaves-the-same-outsiders-off-both-sides-so-17362412`  | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                     | `covers`     | inbound   |
| intra-layer | `application.applicationservice.c4-changeset-diff`                                                                                    | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.c4-diagram-export`                                                                                    | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.model-graph-transform`                                                                                | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.c4-plan-comparison`                                                                                   | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.c4-view-scoping`                                                                                      | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-c4model`                                                                                          | `depends-on` | inbound   |

### C4 Plan Comparison {#c4-plan-comparison}

**ID**: `application.applicationservice.c4-plan-comparison`

**Type**: `applicationservice`

`data/c4/c4PlanCompare.ts`: `compareC4Plan(model, c4, verification)` lifts the plan verification's verdicts onto the C4 model the comparison is drawn on (built by `useC4PlanComparison`: the plan applied, the as-built laid over it with `overlayModel`). An element goes to the C4 element it is or the ones it is folded onto (`elementOf` / `anchorsOf`); a relationship to every arrow carrying its model link (`viewArrowVerdicts` per drawn view). Each box shows the worst verdict behind it (planned but not built &gt; built differently &gt; probable &gt; can't be checked &gt; built as planned; built but not planned only alone), rolled up to its ancestors; what reaches no box is counted.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.c4-model`                                                                                                    | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-plan-comparison`                                                                                          | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-view`                                                                                                     | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.plan-verification`                                                                                           | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-plan-vs-as-built`                                                                                                 | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.plan-outcome-reads-as-architecture`                                                                           | `satisfies`  | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                           | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.changeset-overlay-step`                                                                                          | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-plan-vs-as-built-changeset-built-draws-the-plan-with-each-box-marked-2b95f6b0`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-plan-vs-as-built-changeset-built-the-compared-component-diagram-7d7d8a3a`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-plan-comparison-never-offers-to-compare-a-plan-with-an-as-built-changeset-that-isnt-its-own-69e914fd`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-plan-comparison-the-changeset-bar-offers-the-comparison-for-a-plan-with-a-verification-record-a60e1aaa`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-gives-each-box-the-worst-verdict-behind-it-rolled-up`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-places-unplanned-as-built-elements-on-the-plans-diagram`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-arrow-marks-an-arrow-by-the-links-behind-it-also-when-lifted-and-53708ad5`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-finds-an-element-by-the-shortened-id-the-cli-gives-a-long-name-and-4a4e4acc` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-finds-an-element-whose-id-the-report-spells-differently-and-counts-c5d7a3e5` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-folds-an-element-onto-the-box-it-is-folded-onto-and-says-so-when-b4d91774`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-gives-each-box-the-worst-verdict-behind-it-and-rolls-it-up-to-each-314607f2` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-marks-the-as-built-twin-of-a-probable-match-too-so-it-never-reads-b53e28e9`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-orders-verdicts-worst-first-with-built-not-planned-last`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.comparison-model-the-model-a-comparison-is-drawn-on-applies-a-staged-plan-then-lays-a-staged-as-c4277a89`     | `tests`      | inbound   |
| intra-layer | `application.applicationservice.c4-model-transform`                                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.model-graph-transform`                                                                                | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.plan-verification`                                                                                    | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-c4model`                                                                                          | `depends-on` | inbound   |

### C4 View Scoping {#c4-view-scoping}

**ID**: `application.applicationservice.c4-view-scoping`

**Type**: `applicationservice`

data/c4/c4Views.ts: a pure function from the C4 model, a level (context, container, component) and a scope element to one diagram: the scope's children, the outside elements they are linked to (each lifted to its nearest ancestor that isn't an ancestor of the scope), and the relationships between them aggregated per pair with a count, their predicates and their source link ids. Technology elements stay out of Context, Container and Component views. Also the scope's ancestor chain for the breadcrumb, and which elements can be drilled into.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.c4-model`                                                                                                    | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-view`                                                                                                     | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-architecture-diagrams`                                                                                            | `realizes`   | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                           | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.level-drill-down-step`                                                                                           | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-drills-from-a-container-into-its-components-and-back`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-opens-on-the-system-context-the-system-as-one-box-with-who-and-what-is-around-it`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-shows-the-default-container-when-the-components-level-has-no-scope`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-viewport-history-619-reports-a-dwell-once-a-zoom-has-been-still-for-c4-dwell-ms-not-20219c5b`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-viewport-history-619-reports-a-non-silent-set-viewport-as-imperative-and-its-mount-fit-75d88e00`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-viewport-history-619-restores-a-viewport-silently-the-world-point-lands-mid-container-b420770f`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-viewport-history-619-starts-at-initial-viewport-instead-of-the-fit`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-diagram-viewport-history-619-treats-a-double-click-as-one-step-the-second-click-does-not-undo-2d1220e2`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-c4-plant-uml-keeps-identifiers-valid-and-unique-and-quotes-safe`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-c4-plant-uml-puts-a-component-diagram-inside-its-container-and-writes-marks-as-tags-with-09987d4d`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-c4-plant-uml-puts-a-container-diagram-inside-the-system-boundary-with-a-data-store-and-an-f56309ca` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-c4-plant-uml-writes-a-context-diagram-with-the-level-include-each-element-by-kind-and-no-9800b42e`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-names-and-colours-names-a-file-after-the-diagram`                                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-structurizr-dsl-keeps-sibling-names-unique-as-structurizr-requires`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-structurizr-dsl-nests-a-component-view-inside-its-container-and-writes-marks-as-tags-with-6f7fb30f` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-structurizr-dsl-writes-a-container-view-of-the-system-including-exactly-the-drawn-elements`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-structurizr-dsl-writes-a-system-context-view-with-people-and-external-systems-outside-the-333082e7` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-draws-a-mark-as-an-outline-a-chip-with-its-glyph-and-words-and-a-dashed-coloured-arrow`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-draws-an-overlays-change-counts-as-the-screen-does-on-the-chip-and-at-the-end-of-the-b74031ee`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-draws-the-boundary-a-card-per-element-and-an-arrow-per-relationship-nothing-more`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-escapes-the-text-it-draws`                                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-export-svg-has-no-boundary-on-a-context-diagram`                                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-draws-a-context-diagram-without-a-boundary`                                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-lays-out-nothing-for-an-empty-view`                                                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-places-every-element-inside-its-boundary-and-everything-else-outside-it`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-layout-routes-one-arrow-per-relationship-from-box-edge-to-box-edge-with-a-label`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-levels-container-the-containers-inside-the-system-boundary`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-levels-context-the-system-as-one-box-with-every-person-and-external-system`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-levels-keeps-technology-elements-out-of-context-and-container-diagrams`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-lifting-caps-the-outside-of-a-component-diagram-at-the-most-linked-and-says-how-many-it-f2c645dc`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-lifting-lifts-an-outside-neighbour-to-its-nearest-visible-ancestor-and-counts-the-links`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-lifting-merges-several-links-between-one-pair-into-one-arrow-with-a-count-and-its-labels`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-scope-falls-back-to-the-default-container-for-an-unknown-or-part-less-scope`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-scope-keys-a-view-by-its-content`                                                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-scope-lists-every-element-with-parts-for-the-nav-tree-nested-as-the-model-nests-them`                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-views-scope-names-a-level-by-its-scope-and-parses-a-level-from-a-url`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-drawing-draws-no-boundary-on-a-context-diagram`                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-drawing-draws-the-boundary-a-card-per-element-and-a-labelled-edge-per-relationship`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-drawing-marks-the-selected-card-and-the-arrows-that-touch-it`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-drawing-selects-a-card-on-click-clears-it-on-a-second-click-and-opens-one-from-its-parts-0c452f03`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-keyboard-clears-the-selection-with-escape`                                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-keyboard-keeps-the-cards-to-one-tab-stop`                                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4diagram-keyboard-moves-between-cards-with-the-arrow-keys-and-drills-in-with-enter`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-arrow-marks-an-arrow-by-the-links-behind-it-also-when-lifted-and-53708ad5`       | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                     | `covers`     | inbound   |
| intra-layer | `application.applicationservice.c4-changeset-diff`                                                                                    | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.c4-diagram-layout`                                                                                    | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.c4-link-resolution`                                                                                   | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.c4-model-transform`                                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.chat-context-builder`                                                                                 | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-c4model`                                                                                          | `depends-on` | inbound   |

### Change Origin Helpers {#change-origin-helpers}

**ID**: `application.applicationservice.change-origin-helpers`

**Type**: `applicationservice`

Tier 1 wire types aliased from the generated client, and the checks that keep a change's origin and the Tier 1 status renderable (originOf, toTier1Status), with decider labels and spend formatting.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                              | Predicate    | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.change-origin`                                                                                      | `accesses`   | outbound  |
| inter-layer | `product.feature.change-origin-badges`                                                                                       | `realizes`   | outbound  |
| inter-layer | `testing.testcasesketch.origin-details-formats-probabilities-as-whole-percentages-clamped-to-0100`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-details-lists-rule-provider-model-upstream-probabilities-and-confirmation-in-order`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-details-says-the-type-was-not-asked-when-its-probability-is-null`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-details-shows-only-what-a-tier-0-origin-carries`                                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-cuts-a-long-decider-name-short-in-the-filter`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-keeps-deciders-named-all-or-none-apart-from-the-fixed-keys`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-matches-by-decider-or-the-changes-without-one`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-offers-all-the-deciders-in-a-fixed-order-then-no-origin-with-counts`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-filter-offers-nothing-when-no-change-carries-an-origin`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-of-drops-every-field-that-is-not-of-its-documented-type`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-of-keeps-a-numeric-layer-probability-with-a-null-or-bad-type-probability-as-not-asked`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-of-keeps-an-origin-from-a-newer-cli-under-its-own-name`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.origin-of-reads-a-well-formed-origin-and-ignores-a-missing-or-malformed-one`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spend-colours-the-bar-by-state-and-never-red-for-a-cap-of-0`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spend-finds-the-80-warning-in-the-summary`                                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spend-formats-dollars-thousands-sub-cent-counts-the-reset-date-utc-and-bytes`                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spend-orders-the-sources-extract-index-classify-probe`                                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spend-uses-the-servers-percent-used-else-rounds-down-as-the-cli-does`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.split-code-leaves-an-unpaired-backtick-as-text-and-yields-nothing-for-a-non-string`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.split-code-splits-backtick-spans-into-code`                                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-tier1status-accepts-every-documented-state`                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-tier1status-drops-malformed-credentials-per-source-rows-warnings-and-strings`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-tier1status-fills-a-partial-body-with-renderable-defaults`                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-tier1status-keeps-percent-used-when-sent-clamped-null-for-a-cap-of-0-and-leaves-it-out-otherwise` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-tier1status-rejects-a-body-that-is-not-a-tier-1-status`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                            | `covers`     | inbound   |
| intra-layer | `application.applicationservice.use-tier1`                                                                                   | `depends-on` | inbound   |

### Changeset Drift {#changeset-drift}

**ID**: `application.applicationservice.changeset-drift`

**Type**: `applicationservice`

Reads a changeset's base drift from the dr CLI's changeset endpoints (drift on GET /api/changesets and /api/changesets/:id): state (none, content-free, drifted, not-applicable, unknown), blocksCommit and the server's message, and on the detail the overlaps, when the changeset was re-baselined (rebaselined: when and how often) and what changed in the base (counts, per-layer, lists that are a page with truncated). mergeBaseChanges folds the next page into what is shown. toCommitDrift reads the drift a commit result carries when it landed over drift. Validated from the wire like tier1.ts: malformed values are dropped, an older dr CLI's missing drift reads as none known. driftTone says whether drift is a problem to warn about (blocks a commit), a quiet note (content-free), unchecked (unknown) or nothing to show.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                 | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `business.businessservice.changeset-review`                                                                                     | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.drift-shows-before-apply`                                                                               | `satisfies`  | outbound  |
| inter-layer | `navigation.flowstep.changeset-apply-step`                                                                                      | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.changeset-drift-folds-the-next-page-of-base-changes-into-what-is-shown`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-drift-keeps-the-details-overlaps-and-base-changes-dropping-malformed-entries`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-drift-reads-a-missing-blocks-commit-deprecated-as-false-but-drops-a-non-boolean-one`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-drift-reads-a-newer-dr-cli-consequence-and-resolve-per-overlap-not-checked-the-page-8489ed02` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-drift-reads-no-drift-from-an-older-dr-cli`                                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-drift-reads-the-drift-a-commit-landed-over-and-nothing-malformed`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-drift-reads-the-summary-and-drops-a-malformed-drift`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-drift-reads-when-a-changeset-was-re-baselined-and-drops-a-malformed-record`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-drift-tells-a-blocking-drift-from-a-quiet-note-and-an-unchecked-one`                          | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                               | `covers`     | inbound   |
| intra-layer | `application.applicationservice.generated-api-client`                                                                           | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-changesets`                                                                                 | `depends-on` | inbound   |

### Changeset Impact Analysis {#changeset-impact-analysis}

**ID**: `application.applicationservice.changeset-impact-analysis`

**Type**: `applicationservice`

Lays a changeset over the model (staged additions included), nets its ops in order, runs multi-origin computeReach from every changed element and returns the reached subgraph and per-layer blast radius; narrows it to a filter (change, layer, type, link category), a name search, or one focused element's reach, with per-facet counts, and groups a large lane's elements by type into group nodes named with the node type label's full plural and count ("Application Components · 12").

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `business.businessobject.changeset`                                                                                                   | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.changeset-detail`                                                                                            | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.plan-verification`                                                                                           | `accesses`   | outbound  |
| inter-layer | `business.businessservice.changeset-review`                                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.changeset-impact-tab`                                                                                                | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.each-review-change-reads-on-its-own`                                                                          | `satisfies`  | outbound  |
| inter-layer | `navigation.flowstep.impact-check-step`                                                                                               | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-focus-finds-no-origin-for-an-element-the-model-and-the-changeset-lack`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-focus-reaches-from-the-focused-element-only-and-still-marks-every-change`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-focus-records-which-changes-touch-each-element`                                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-net-ops-over-a-sequence-of-changes-cancels-a-relationship-added-and-then-deleted-9c1a5476`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-net-ops-over-a-sequence-of-changes-drops-an-element-the-changeset-adds-and-then-5d507275`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-net-ops-over-a-sequence-of-changes-keeps-an-element-the-changeset-adds-and-then-bdf8a330`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-net-ops-over-a-sequence-of-changes-nets-two-changes-to-one-element`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-origins-adds-a-staged-element-and-relationship-that-the-model-does-not-have-yet`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-origins-counts-changes-it-cannot-place-instead-of-dropping-them-silently`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-origins-is-empty-without-changes-or-without-a-model`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-origins-marks-every-changed-element-with-its-op-and-relationship-ends-as-relink`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-reach-and-blast-radius-reaches-further-as-follow-grows-and-direct-still-reaches-aa2d8c08`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-reach-and-blast-radius-returns-only-the-reached-subgraph-every-node-reached-every-0780aa71`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-impact-reach-and-blast-radius-summarizes-reached-elements-outside-the-changeset-per-layer-40c51d6e` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-counts-each-facet-over-the-whole-impact`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-drops-a-hidden-op-layer-or-type-with-its-links`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-finds-elements-by-name-changed-ones-first`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-folds-a-large-lane-by-type-keeping-what-it-is-told-to-and-e41db012`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-leaves-small-lanes-and-opened-groups-alone`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-shows-everything-with-no-filter-and-only-changes-with-1a772d3d`       | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                     | `covers`     | inbound   |
| intra-layer | `application.applicationservice.changeset-model-overlay`                                                                              | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.layer-domain-palette`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.model-graph-transform`                                                                                | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.node-type-label`                                                                                      | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.structural-predicate-classifier`                                                                      | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-model`                                                                                            | `depends-on` | outbound  |

### Changeset Model Overlay {#changeset-model-overlay}

**ID**: `application.applicationservice.changeset-model-overlay`

**Type**: `applicationservice`

`data/modelOverlay.ts`: the model with a changeset applied (staged) or reversed (applied), netted in change order, as a `ModelDerived`. Extracted from `changesetImpact.ts`, which then uses it too; changes that don't resolve against the model are counted, not dropped.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-changeset-overlay`                                                                                                | `realizes`   | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                           | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.changeset-overlay-step`                                                                                          | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-counts-a-change-to-an-element-no-rule-places`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-changes-no-diagram-shows-passes-on-what-the-overlay-could-not-place-or-netted-out`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-added-with-the-parent-whose-parts-changed`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-changed-its-own-element-or-one-folded-onto-it`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-matches-a-renamed-element-by-its-uuid-changed-not-removed-and-added`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-moved-its-parent-changed-and-both-parents-parts-changed`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-element-statuses-removed-and-the-arrows-at-it`                                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-nothing-changed-is-empty-for-an-empty-changeset`                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-relationship-statuses-added-with-the-change-behind-it`                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-relationship-statuses-relabelled-a-new-label-on-an-existing-arrow`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-relationship-statuses-relinked-same-label-another-model-link-behind-it`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-roll-up-to-the-box-a-diagram-shows-counts-an-arrow-on-the-elements-that-hold-both-its-ends`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-cannot-bring-back-links-an-applied-delete-took-without-a-815f0d56`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.diff-c4-staged-and-applied-read-the-same-gives-one-diff-for-a-changeset-applied-forward-or-reverted-dfa2fb04` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-draws-a-removed-element-back-in-under-its-base-parent-with-its-arrows`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-is-the-after-model-itself-when-nothing-was-removed`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-marks-a-lifted-arrow-relinked-when-only-the-links-behind-it-change`                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-and-union-c4-view-opens-a-removed-container-as-a-ghost-scope`                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.union-c4-view-a-component-diagram-past-the-outside-cap-leaves-the-same-outsiders-off-both-sides-so-17362412`  | `tests`      | inbound   |
| intra-layer | `application.applicationservice.c4-changeset-diff`                                                                                    | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.changeset-impact-analysis`                                                                            | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.model-graph-transform`                                                                                | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-model`                                                                                            | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-c4model`                                                                                          | `depends-on` | inbound   |

### Changeset Op Rows {#changeset-op-rows}

**ID**: `application.applicationservice.changeset-op-rows`

**Type**: `applicationservice`

Folds a changeset's change records into op rows (add, update, delete) with their changed fields, detail line and JSON diff lines.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `ux.view.architecture-view`                                                                                                          | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.build-diff-lines-add-null-before-all-lines-are-added`                                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-diff-lines-both-sides-null-empty-diff`                                                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-diff-lines-delete-null-after-all-lines-are-removed`                                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-diff-lines-update-unchanged-lines-drop-out-only-diffed-lines-appear`                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.change-detail-add-of-an-element-added-type`                                                                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.change-detail-delete-of-an-element-removed-type`                                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.change-detail-relationship-add-added-relationship`                                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.change-detail-relationship-delete-removed-relationship`                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.change-detail-update-lists-the-changed-top-level-fields`                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.change-detail-update-with-3-changed-fields-shows-n-more`                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.change-detail-update-with-no-field-differences-updated-type`                                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-summary-falls-back-to-the-name-when-stats-are-missing`                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-summary-renders-the-additions-modifications-deletions-sentence`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.normalize-op-normalize-opj-j`                                                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.op-meta-add-emerald-add`                                                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.op-meta-background-is-a-translucent-tint-of-the-color`                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.op-meta-color-light-is-the-darker-light-canvas-shade-for-every-op`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.op-meta-delete-rose-del`                                                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.op-meta-update-cyan-mod`                                                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.op-row-counts-reconcile-with-stats-relationship-folded-every-row-has-a-stable-unique-key-and-d619e523`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.op-row-counts-reconcile-with-stats-relationship-folded-folded-add-update-delete-counts-equal-stats-858c257f` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.op-row-counts-reconcile-with-stats-relationship-folded-the-fixture-has-the-pr-497-style-mix-12-add-7c541989` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.op-row-counts-reconcile-with-stats-relationship-folded-to-change-rowsundefined-is`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-change-row-derives-op-meta-element-id-layer-detail-and-has-diff`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-change-row-falls-back-to-index-for-the-key-when-sequence-number-is-absent`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-change-row-uses-unknown-when-element-id-is-missing`                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                    | `covers`     | inbound   |
| intra-layer | `application.applicationservice.changeset-review-model`                                                                              | `depends-on` | inbound   |

### Changeset Purpose {#changeset-purpose}

**ID**: `application.applicationservice.changeset-purpose`

**Type**: `applicationservice`

Reads a changeset's purpose (plan, chat, bootstrap, reconcile, verification) and allowed actions (commit, discard) from the dr CLI's /api/changesets and /api/changesets/:id, keeping only known values; answers whether Apply or Discard is offered (from actions, or a staged status on an older dr CLI that sends none); names each purpose and its lifecycle; and sorts the inbox by what each changeset needs: plans and chat to review, bootstrap/reconcile to land as built, verification records paired with the plan they verify, then history.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                         | Predicate    | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `business.businessservice.changeset-review`                                                                                             | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.only-the-servers-allowed-moves-are-offered`                                                                     | `satisfies`  | outbound  |
| inter-layer | `ux.view.changesets-view`                                                                                                               | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.changeset-inbox-step`                                                                                              | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.changeset-purpose-keeps-known-actions-drops-unknown-ones-and-reads-no-array-as-an-older-dr-cli`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-purpose-offers-apply-and-discard-from-the-servers-actions-or-from-a-staged-status-on-an-older-dr-cli` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-purpose-reads-a-known-purpose-and-ignores-an-unknown-one`                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-purpose-reads-an-upgrade-record-never-applied-reviewed-restored-from-by-hand-discarded`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-purpose-sorts-the-inbox-by-purpose-and-pairs-each-verification-record-with-its-plan`                  | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                       | `covers`     | inbound   |
| intra-layer | `application.applicationservice.generated-api-client`                                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.plan-verification`                                                                                      | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-changesets`                                                                                         | `depends-on` | inbound   |

### Changeset Review Model {#changeset-review-model}

**ID**: `application.applicationservice.changeset-review-model`

**Type**: `applicationservice`

Pure review model over a changeset: review items, groups, cancel-out pairs, effective decisions, drop cascade, conflicts, since-your-review diff and the apply plan. A link item carries each end's name, type, the type's display name, layer and whether this changeset adds it; an element item counts its new links out and in. Types read by their display name (#605). Apply needs a decision only where one is required (#573): canApply holds while a blocked delete is undecided, a change waits on DrBot or a drop conflicts, and otherwise undecided changes land as kept (apply.undecided lists them); ready still means every change has a verdict. The commit body is unchanged: drop names only dropped changes, deleteBlockedLinks only kept blocked deletes. A recorded changeset's changes read as 'as-built' outcomes (#667).

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                        | Predicate    | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.commit-body`                                                                                                  | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.review-decision`                                                                                              | `accesses`   | outbound  |
| inter-layer | `business.businessservice.changeset-review`                                                                                            | `realizes`   | outbound  |
| inter-layer | `product.softwarecapability.changeset-review`                                                                                          | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.each-review-change-reads-on-its-own`                                                                           | `satisfies`  | outbound  |
| inter-layer | `business.businessprocess.changeset-review-flow`                                                                                       | `serves`     | outbound  |
| inter-layer | `ux.view.apply-review`                                                                                                                 | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.change-review-step`                                                                                               | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-a-cascaded-change-needs-no-decision-of-its-own`                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-cascades-a-dropped-add-to-its-links-and-updates-and-drops-only-the-explicit-seq-e16da9a7`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-counts-a-link-between-two-kept-deletes-once`                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-flags-a-dropped-link-delete-whose-element-a-kept-delete-removes-and-holds-apply`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-holds-apply-while-a-blocked-delete-is-undecided`                                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-ignores-a-decision-on-a-change-revised-after-it`                                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-is-ready-once-every-change-is-kept-or-dropped-the-body-still-names-both-lists`              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-lets-apply-land-undecided-changes-as-kept-the-body-drops-and-deletes-only-what-was-decided` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-names-link-ends-from-the-changesets-own-adds-when-the-model-lacks-them`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-previews-the-cascade-into-a-cancel-out-pair-member-as-the-server-drops-it`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-re-opens-a-kept-delete-that-gained-a-blocker-since-it-was-kept-here`                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-sends-kept-blocked-deletes-as-delete-blocked-links-and-counts-their-links`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-review-model-tallies-decisions-and-is-not-ready-while-changes-are-undecided`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.cancel-pairs-folds-an-element-add-and-its-delete-an-update-between-stays-a-change-to-decide`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.cancel-pairs-leaves-a-delete-of-a-model-element-no-earlier-add-alone`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.cancel-pairs-never-folds-a-delete-that-has-blockers-it-stays-a-blocked-delete-to-resolve`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.cancel-pairs-pairs-the-fixtures-four-link-adds-that-a-later-link-delete-removes`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changed-paths-ignores-metadata-id-and-path`                                                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.group-review-items-filters-to-needs-decision-and-decided`                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.group-review-items-groups-by-layer-in-layer-order`                                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.group-review-items-groups-by-review-weight-with-a-bulk-keep-over-the-undecided-routine-updates`                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.labels-cascade-of-drops-is-empty-without-dropped-adds`                                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.labels-cascade-of-drops-matches-a-link-that-names-the-dropped-add-by-uuid`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.labels-kind-counts-label-leaves-zeros-out`                                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.labels-landed-by-layer-counts-per-layer`                                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.labels-origin-label`                                                                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.net-stats-leaves-the-stats-alone-when-nothing-cancels-out`                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.net-stats-takes-each-cancel-out-pair-off-additions-and-deletions-as-the-review-counts-do`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.revert-decisions-undoes-only-the-given-verdicts-restoring-what-was-there-before`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.review-counts-the-definition-shared-with-the-dr-cli-list-counts-a-delete-with-blockers-not-a-pair-efde28cd`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.review-counts-the-definition-shared-with-the-dr-cli-list-total-excludes-cancel-pair-members-decided-4d377468`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.revision-diff-via-build-review-model-is-null-before-any-review`                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.revision-diff-via-build-review-model-splits-revised-new-withdrawn-and-carried-over`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.revision-diff-via-build-review-model-the-since-filter-shows-only-revised-and-new-changes`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-review-items-counts-the-links-each-new-element-gets-out-and-in-cancelled-ones-excluded`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-review-items-gives-each-link-end-its-name-layer-and-type-from-the-dotted-id`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-review-items-keeps-an-identity-changing-update-out-of-the-bulk-keep`                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-review-items-leaves-the-cancelled-pairs-out`                                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-review-items-marks-link-ends-new-to-the-changeset-on-the-ends-not-as-chips`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-review-items-names-element-and-link-end-types-by-their-display-name-605`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-review-items-names-the-changed-field-and-flags-a-type-only-change`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-review-items-puts-a-delete-with-blockers-in-blocked-deletes-one-without-in-removals`                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-review-items-weighs-updates-routine-adds-new-elements-link-adds-new-links`                                  | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                      | `covers`     | inbound   |
| intra-layer | `application.applicationservice.changeset-op-rows`                                                                                     | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.node-type-label`                                                                                       | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-changeset-review`                                                                                  | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-changesets`                                                                                        | `depends-on` | inbound   |

### Chat Adapter {#chat-adapter}

**ID**: `application.applicationservice.chat-adapter`

**Type**: `applicationservice`

Maps the chat store's message parts onto Heimdall's chat message, tool and thinking blocks.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `data-model.objectschema.chat-message`                                                                                                | `accesses` | outbound  |
| inter-layer | `data-model.objectschema.tool-invocation-content`                                                                                     | `accesses` | outbound  |
| inter-layer | `ux.view.dr-bot-chat-drawer`                                                                                                          | `serves`   | outbound  |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-consecutive-text-parts-coalesce-merges-adjacent-text-parts-into-one-markdown-2f926961`   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-error-and-usage-parts-error-part-inline-error-row-body-kind-error-not-streaming`         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-error-and-usage-parts-usage-part-meta-row-with-tokens-cost`                              | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-error-and-usage-parts-usage-with-zero-cost-omits-the-cost-suffix`                        | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-interleaved-text-thinking-tool-ordering-a-standalone-thinking-part-no-284ca8c8`          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-interleaved-text-thinking-tool-ordering-splits-into-correctly-ordered-bot-rows-b24e5a60` | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-interleaved-text-thinking-tool-ordering-two-consecutive-tool-parts-each-get-b44c1cd0`    | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-robustness-an-empty-streaming-message-yields-one-empty-bot-row-does-not-throw`           | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-robustness-an-invalid-timestamp-falls-back-to-the-raw-string-no-throw`                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-robustness-maps-many-messages-preserving-message-order`                                  | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-role-mapping-assistant-bot-sender-dr-bot`                                                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-role-mapping-system-bot`                                                                 | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-role-mapping-user-user-sender-you`                                                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-tool-status-mapping-completed-success-and-surfaces-the-result-row`                       | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-tool-status-mapping-executing-running`                                                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.to-heimdall-messages-tool-status-mapping-failed-error-and-surfaces-the-error-row`                             | `tests`    | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                     | `covers`   | inbound   |

### Chat Anchor {#chat-anchor}

**ID**: `application.applicationservice.chat-anchor`

**Type**: `applicationservice`

ui/chatAnchor.ts: useChatAnchor(ref) lets a view register the area the DrBot panel anchors to (Canvas's graph area, ChangesetCanvas's body) in a small Zustand store; the chat drawer reads it and places the panel from the anchor's rect through a ResizeObserver. Also names the topbar launcher's test id so Escape can return focus to it.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                   | Predicate  | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `business.businessservice.ai-assisted-architecture-chat`                                                          | `realizes` | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                       | `serves`   | outbound  |
| inter-layer | `ux.view.changesets-view`                                                                                         | `serves`   | outbound  |
| inter-layer | `ux.view.dr-bot-chat-drawer`                                                                                      | `serves`   | outbound  |
| inter-layer | `ux.view.model-view`                                                                                              | `serves`   | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                             | `serves`   | outbound  |
| inter-layer | `navigation.flowstep.dr-bot-open-step`                                                                            | `uses`     | inbound   |
| inter-layer | `testing.testcasesketch.drbot-panel-steps-left-of-an-open-inspector-drawer-follows-the-drawer-when-it-is-resized` | `tests`    | inbound   |

### Chat Context Builder {#chat-context-builder}

**ID**: `application.applicationservice.chat-context-builder`

**Type**: `applicationservice`

Builds the &lt;viewer-context&gt; block (view, layer, selected element or changeset) sent ahead of each DrBot message. In the Architecture view it names the C4 level, the scope and the selected box with the dotted ids of the model elements behind it.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                     | Predicate    | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `ux.view.dr-bot-chat-drawer`                                                                                                        | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.dr-bot-question-step`                                                                                          | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.build-chat-context-describes-a-schema-node-type-and-a-relationship`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-chat-context-describes-the-selected-changeset-in-the-changesets-view`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-chat-context-in-the-architecture-view-names-the-changeset-laid-over-the-diagram-how-it-is-0bfed332`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-chat-context-in-the-architecture-view-names-the-diagram-and-the-selected-box-with-the-model-bb8d387b` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-chat-context-in-the-architecture-view-returns-null-before-the-c4-model-is-known`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-chat-context-in-the-architecture-view-says-when-nothing-is-selected-and-that-a-stand-in-box-c4e9cc39` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-chat-context-names-the-selected-element-by-display-name-dotted-id-type-and-uuid`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-chat-context-returns-null-when-nothing-is-open-beyond-the-view`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-chat-context-says-when-only-a-layer-is-open`                                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.with-chat-context-puts-the-context-block-before-the-question-or-leaves-the-question-alone`                  | `tests`      | inbound   |
| intra-layer | `application.applicationservice.c4-view-scoping`                                                                                    | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.model-graph-transform`                                                                              | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-model`                                                                                          | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.chat-service`                                                                                       | `depends-on` | inbound   |

### Chat Panel Layout {#chat-panel-layout}

**ID**: `application.applicationservice.chat-panel-layout`

**Type**: `applicationservice`

ui/chatPanelLayout.ts: the pure placement rule for the floating DrBot panel. Given the anchor area, whether the Inspector drawer is open and its width, and the panel size, it places the panel beside the drawer (top-right, left of it), over the drawer (when panel + drawer + 240px of graph don't fit, setting chatCoversDrawer) or filling the area (under 720px). Also clamps the persisted panel size (340-820px wide, at least 360px tall) and dock width (320-760px), and maps resize keys (arrows, Shift, Home/End) to a new width.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `business.businessservice.ai-assisted-architecture-chat`                                                                              | `realizes` | outbound  |
| inter-layer | `ux.view.dr-bot-chat-drawer`                                                                                                          | `serves`   | outbound  |
| inter-layer | `navigation.flowstep.dr-bot-open-step`                                                                                                | `uses`     | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-layout-597-fills-an-area-under-720px-and-hides-an-open-drawer`                                     | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-layout-597-leaves-240px-of-graph-and-fits-the-area-height`                                         | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-layout-597-sits-at-the-top-right-with-no-drawer`                                                   | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-layout-597-steps-left-of-an-open-drawer-when-panel-drawer-240px-fit`                               | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.chat-panel-layout-597-takes-the-drawers-place-when-they-dont-fit`                                             | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.clamp-panel-size-resize-by-key-clamps-and-fills-in-a-malformed-size`                                          | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.clamp-panel-size-resize-by-key-grows-on-arrow-left-shrinks-on-arrow-right-jumps-on-home-end-ignores-f944b243` | `tests`    | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                     | `covers`   | inbound   |
| intra-layer | `application.applicationfunction.ui-store`                                                                                            | `serves`   | outbound  |

### Chat Service {#chat-service}

**ID**: `application.applicationservice.chat-service`

**Type**: `applicationservice`

DrBot chat over the central process's websocket: sends chat.send / chat.cancel / chat.status with the current project and checkout, streams the reply (text, tool calls, thinking, usage), matches every frame by conversation id and checkout, and shows a turn queued behind the process's cap (chat.turn.queued / chat.turn.started)

#### Attributes

| Name        | Value        |
| ----------- | ------------ |
| serviceType | asynchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.chat-message`                                                                                                | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.checkout-ref`                                                                                                | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.tool-invocation-content`                                                                                     | `accesses`   | outbound  |
| inter-layer | `product.softwarecapability.model-chat`                                                                                               | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.keep-checkouts-apart-in-one-browser`                                                                          | `satisfies`  | outbound  |
| inter-layer | `ux.view.dr-bot-chat-drawer`                                                                                                          | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.dr-bot-question-step`                                                                                            | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-error-sets-the-store-error-stops-streaming-and-appends-an-error-part`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-response-chunk-appends-streamed-text-to-the-current-streaming-assistant-message`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-response-chunk-does-not-throw-when-no-streaming-message-exists-logs-a-warning-f9e38281`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-response-chunk-targets-the-streaming-assistant-message-not-an-earlier-non-c683d47f`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-send-timeout-allows-long-tool-heavy-answers-well-over-the-old-60s-cap`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-thinking-chat-usage-appends-a-thinking-part-with-the-provided-content`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-thinking-chat-usage-appends-a-usage-part-mapping-snake-case-token-counts-to-camel-45865e0b` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-tool-invoke-adds-a-tool-invocation-keyed-by-tool-use-id-mapping-executingexecuting`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-tool-invoke-completes-a-tool-sent-with-a-tool-use-id-but-no-status-once-the-reply-51e37d9b` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-tool-invoke-in-the-dr-visualize-wire-shape-adds-each-call-as-its-own-tool-part-8142d265`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-tool-invoke-in-the-dr-visualize-wire-shape-marks-a-call-completed-once-the-reply-c09c276a`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-tool-invoke-maps-failed-state-failed-error`                                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-chat-tool-invoke-updates-an-existing-tool-by-tool-use-id-in-place-completedresult`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-conversation-id-cancels-the-current-conversation-by-id`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-conversation-id-sends-the-same-conversation-id-with-every-message-so-dr-bot-resumes-cf426d4d`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-conversation-id-starts-a-new-conversation-with-a-new-id-after-reset`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-notification-handler-registration-registers-exactly-7-notification-handlers-one-per-85bd8171`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-ends-the-conversation-when-the-tab-switches-bcb63c05`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-keeps-the-conversation-when-the-checkout-shown-d9fa6eeb`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-sends-chat-status-with-the-checkout-shown`                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-shows-a-turn-queued-behind-the-server-cap-until-ee129cc8` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-one-checkout-per-conversation-dr-serve-takes-the-reply-frames-of-its-own-conversation-b803e5ae`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-send-message-32001-sdk-unavailable-path-surfaces-gracefully-sets-store-error-stops-6aada0d7`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-send-message-success-path-clears-the-assistant-is-streaming-flag-and-store-is-dd0f6815`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.chat-service-viewer-context-sends-the-context-with-the-question-but-shows-only-the-question-in-the-ae72b4ff`  | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                                | `covers`     | inbound   |
| intra-layer | `application.applicationfunction.chat-frame-routing`                                                                                  | `realizes`   | inbound   |
| intra-layer | `application.applicationfunction.checkout-store`                                                                                      | `realizes`   | inbound   |
| intra-layer | `application.applicationservice.chat-context-builder`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.error-tracker`                                                                                        | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.json-rpc-handler`                                                                                     | `depends-on` | outbound  |

### Chat Validation {#chat-validation}

**ID**: `application.applicationservice.chat-validation`

**Type**: `applicationservice`

Validates chat message content and enforces conversation constraints before submission

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                          | Predicate  | Direction |
| ----------- | -------------------------------------------------------- | ---------- | --------- |
| inter-layer | `data-model.objectschema.chat-message`                   | `accesses` | outbound  |
| inter-layer | `data-model.objectschema.tool-invocation-content`        | `accesses` | outbound  |
| inter-layer | `business.businessservice.ai-assisted-architecture-chat` | `realizes` | outbound  |
| intra-layer | `application.applicationfunction.chat-store`             | `serves`   | outbound  |

### Checkout Scope {#checkout-scope}

**ID**: `application.applicationservice.checkout-scope`

**Type**: `applicationservice`

data/checkoutScope.ts: the current CheckoutRef (\{project, checkout\}) from checkoutStore as a hook (useCheckoutRef), the scoped query keys the data hooks share (the generated client's scoped operation ids, then project and checkout), invalidation for one checkout, and whether an API error means the checkout is unavailable (404 on a scoped route). Every project-data hook (model, layers, tier1, changesets with commit/discard/review/verification, annotations) calls the generated client's /api/projects/\{project\}/checkouts/\{checkout\}/... operations through it.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                              | Predicate    | Direction |
| ----------- | ------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `data-model.objectschema.checkout-ref`                       | `accesses`   | outbound  |
| inter-layer | `motivation.requirement.keep-checkouts-apart-in-one-browser` | `satisfies`  | outbound  |
| inter-layer | `business.businessprocess.changeset-review-flow`             | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.checkout-choice-step`                   | `uses`       | inbound   |
| inter-layer | `navigation.flowstep.checkout-link-step`                     | `uses`       | inbound   |
| inter-layer | `navigation.flowstep.checkout-switch-step`                   | `uses`       | inbound   |
| inter-layer | `navigation.route.checkout-shell-route`                      | `uses`       | inbound   |
| intra-layer | `application.applicationfunction.checkout-store`             | `realizes`   | inbound   |
| intra-layer | `application.applicationservice.commit-progress`             | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.generated-api-client`        | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.plan-verification`           | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-changesets`              | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-model`                   | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-tier1`                   | `depends-on` | inbound   |

### Commit Progress {#commit-progress}

**ID**: `application.applicationservice.commit-progress`

**Type**: `applicationservice`

data/commitProgress.ts: toCommitProgress validates a changeset.commit.progress frame; commitProgressReducer keeps the latest progress per changeset (never moving applied backwards within a phase); useCommitProgress(changesetId) listens on the websocket for the route's checkout and returns that changeset's progress, or null when none has arrived (an older dr CLI); useAnyCommitProgress returns the progress of any commit in the checkout for the status bar. progressAnnouncement picks when the polite live region speaks (start, each quarter, phase change, finish).

#### Attributes

| Name        | Value        |
| ----------- | ------------ |
| serviceType | event-driven |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.commit-progress`                                                                                             | `accesses`   | outbound  |
| inter-layer | `product.feature.per-change-review`                                                                                                   | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.apply-shows-commit-progress`                                                                                  | `satisfies`  | outbound  |
| inter-layer | `navigation.flowstep.changeset-apply-step`                                                                                            | `uses`       | inbound   |
| inter-layer | `technology.technologyservice.web-socket-model-service`                                                                               | `serves`     | inbound   |
| inter-layer | `testing.testcasesketch.merge-commit-progress-ignores-another-changeset-when-following-one`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.merge-commit-progress-never-moves-applied-backwards-within-a-phase-but-follows-a-new-phase-or-a-new-2f8c4e80` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-commit-progress-clamps-applied-to-total-and-keeps-phase-and-layer-only-as-text`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-commit-progress-drops-anything-else-and-anything-malformed`                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-commit-progress-reads-a-plain-frame-and-a-json-rpc-notification-alike`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-commit-progress-follows-one-changesets-frames-while-listening-plain-or-json-rpc-for-this-9f6c5240`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-outside-commit-progress-shows-a-commit-this-tab-didnt-start-until-it-ends-through-silent-phases`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.wording-announces-the-start-each-phase-and-each-quarter-not-every-frame`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.wording-labels-determinate-and-indeterminate-progress-with-grouped-counts`                                    | `tests`      | inbound   |
| intra-layer | `application.applicationservice.checkout-scope`                                                                                       | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.web-socket-client`                                                                                    | `depends-on` | outbound  |

### Deployment View {#deployment-view}

**ID**: `application.applicationservice.deployment-view`

**Type**: `applicationservice`

data/c4/deploymentModel.ts and deploymentViews.ts: adapt the c4-deployment mapped graph into environments, nodes, instances and arrows, and build one view per environment root (default the first, Unassigned last). Containers with no instance are listed as not deployed, never drawn.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                               | Predicate  | Direction |
| ----------- | --------------------------------------------- | ---------- | --------- |
| inter-layer | `product.feature.c4-deployment-diagram`       | `realizes` | outbound  |
| inter-layer | `ux.view.architecture-view`                   | `serves`   | outbound  |
| inter-layer | `navigation.flowstep.deployment-reading-step` | `uses`     | inbound   |

### Error Tracker {#error-tracker}

**ID**: `application.applicationservice.error-tracker`

**Type**: `applicationservice`

Captures and categorizes runtime errors with context for display in the UI and structured logging

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                       | Predicate    | Direction |
| ----------- | ----------------------------------------------------- | ------------ | --------- |
| intra-layer | `application.applicationservice.chat-service`         | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.exception-classifier` | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.json-rpc-handler`     | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.web-socket-client`    | `depends-on` | inbound   |

### Exception Classifier {#exception-classifier}

**ID**: `application.applicationservice.exception-classifier`

**Type**: `applicationservice`

Classifies a runtime error by its message and type into a category, severity, expected-failure-or-bug flag, transience and recovery strategy (retry or not), for the error tracker's structured error log

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                | Predicate    | Direction |
| ----------- | ---------------------------------------------- | ------------ | --------- |
| intra-layer | `application.applicationservice.error-tracker` | `depends-on` | inbound   |

### Generated API Client {#generated-api-client}

**ID**: `application.applicationservice.generated-api-client`

**Type**: `applicationservice`

Auto-generated TypeScript HTTP client from the OpenAPI spec; provides typed methods for all DR CLI REST endpoints. Project data is called only through its /api/projects/\{project\}/checkouts/\{checkout\}/... operations, with the current checkout from Checkout Scope.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                              | Predicate     | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------ | ------------- | --------- |
| inter-layer | `api.operation.get-api-projects-project-checkouts-checkout-annotations-annotation-id`                        | `references`  | inbound   |
| inter-layer | `api.operation.get-api-projects-project-checkouts-checkout-annotations-annotation-id-replies`                | `references`  | inbound   |
| inter-layer | `api.operation.get-api-projects-project-checkouts-checkout-layers-layer-name`                                | `references`  | inbound   |
| inter-layer | `api.operation.post-api-projects-project-checkouts-checkout-annotations-annotation-id-replies`               | `references`  | inbound   |
| inter-layer | `api.operation.post-api-projects-project-checkouts-checkout-changesets-changeset-id-commit`                  | `references`  | inbound   |
| inter-layer | `api.operation.post-api-projects-project-checkouts-checkout-changesets-changeset-id-discard`                 | `references`  | inbound   |
| inter-layer | `api.operation.put-api-projects-project-checkouts-checkout-annotations-annotation-id`                        | `references`  | inbound   |
| inter-layer | `business.businessprocess.changeset-review-flow`                                                             | `serves`      | outbound  |
| inter-layer | `testing.testcasesketch.changeset-action-error-message-falls-back-to-the-raw-body-then-the-error-message`    | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.changeset-action-error-message-returns-the-servers-error-message`                    | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.generated-api-client-auth-token-still-prefers-a-token-set-explicitly-with-set-token` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.generated-api-client-auth-token-uses-a-token-stored-after-the-module-was-imported`   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.is-tier1unavailable-treats-a-missing-route-or-a-non-json-body-as-an-older-server`    | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.is-tier1unavailable-treats-anything-else-as-an-error-worth-showing`                  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.to-projects-reads-a-server-without-the-project-routes-as-unsupported`                | `tests`       | inbound   |
| intra-layer | `application.applicationfunction.auth-store`                                                                 | `realizes`    | inbound   |
| intra-layer | `application.applicationinterface.dr-cli-rest-interface`                                                     | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.changeset-drift`                                                             | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.changeset-purpose`                                                           | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.checkout-scope`                                                              | `depends-on`  | outbound  |
| intra-layer | `application.applicationservice.model-graph-transform`                                                       | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-annotations`                                                             | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-changeset-review`                                                        | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-changesets`                                                              | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-cli-version`                                                             | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-model`                                                                   | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-projects`                                                                | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-spec`                                                                    | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-tier1`                                                                   | `depends-on`  | inbound   |

### Graph Viewport Key {#graph-viewport-key}

**ID**: `application.applicationservice.graph-viewport-key`

**Type**: `applicationservice`

The GraphCanvas key and its scope tag, the ?vp= format and parsing, and liveCanvasKey: the key of whichever canvas the view shows (Model/Schema graph, the Impact lanes, the C4 diagram), so ?vp= applies only to the canvas it was recorded on.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                     | Predicate    | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `ux.view.architecture-view`                                                                                                         | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.graph-canvas-key-changes-with-every-input-that-remounts-the-canvas`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.graph-canvas-key-gives-each-model-by-type-view-its-own-key-and-keeps-the-old-key-for-the-graph`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.live-canvas-key-changes-with-the-impact-focus-so-a-viewport-never-crosses-foci`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.live-canvas-key-is-the-c4-diagram-in-architecture-ignoring-a-scope-the-level-ignores`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.live-canvas-key-is-the-graph-key-in-model-and-schema`                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.live-canvas-key-is-the-impact-lanes-on-the-impact-tab-none-on-review-or-the-inbox`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.live-canvas-key-leaves-the-impact-labels-out-of-the-scope-not-in-the-url-but-not-out-of-the-lanes-df757fcd` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.same-viewport-compares-values-and-treats-two-nulls-as-equal`                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.viewport-vp-param-formats-center-to-0-1-zoom-to-4-significant-digits-then-the-scope-tag`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.viewport-vp-param-gives-different-layouts-of-the-same-layer-different-tags`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.viewport-vp-param-only-fits-the-canvas-it-was-recorded-on-a-tagless-older-link-fits-any`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.viewport-vp-param-rejects-j`                                                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.viewport-vp-param-round-trips-a-parsed-param-equals-the-rounded-viewport-it-came-from`                      | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                   | `covers`     | inbound   |
| intra-layer | `application.applicationservice.use-viewport-history`                                                                               | `depends-on` | inbound   |

### History Policy {#history-policy}

**ID**: `application.applicationservice.history-policy`

**Type**: `applicationservice`

routes/historyPolicy.ts: pure decideHistoryStep(\{ destination, move, entrySelection, lastPush \}) → push \| replace \| coalesce. Destination changes and deliberate graph moves (select, focus, expand, a recentre onto something the entry doesn't select) push; dwells and fits replace; a recentre onto the entry's own selection, or a repeat of the last pushed move on the same target within COALESCE_MS (a double-click), coalesces into the current entry.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `data-model.objectschema.graph-move`                                                                                                 | `accesses`   | outbound  |
| inter-layer | `product.feature.c4-architecture-diagrams`                                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.changeset-impact-tab`                                                                                               | `realizes`   | outbound  |
| inter-layer | `product.feature.model-graph-view`                                                                                                   | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.back-and-forward-replay-graph-moves`                                                                         | `satisfies`  | outbound  |
| inter-layer | `navigation.route.checkout-shell-route`                                                                                              | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.architecture-view-c4-diagrams-selecting-a-box-pushes-a-history-entry-619-a-source-link-opens-the-9912d25c`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-architecture-each-box-selected-is-a-step-a-settled-zoom-b78fac95`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-changesets-review-each-change-opened-is-a-step-seq`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-impact-each-focus-is-a-step-and-a-copied-url-reopens-it`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-model-a-nav-tree-selection-and-the-recentre-it-causes-make-2e269812` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-model-by-type-lanes-opening-a-folded-lane-is-a-step`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.back-and-forward-replay-graph-moves-619-section-model-model-schema-each-node-clicked-is-a-step-f71a3612`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-coalesces-a-recentre-after-a-pushed-recentre-onto-the-same-node-within-the-cba6e260`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-coalesces-a-recentre-onto-the-node-the-entry-already-selects`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-coalesces-a-recentre-that-follows-the-push-of-its-own-selection`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-coalesces-a-repeat-of-the-last-push-within-a-double-click`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-does-not-coalesce-a-different-kind-of-move-on-the-same-target`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-never-coalesces-two-clears-nor-a-recentre-with-no-target`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-pushes-a-clear-right-after-its-select-the-double-click-a-toggle-undoes-is-two-97beac51`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-pushes-a-destination-change-whatever-the-move`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-pushes-a-recentre-onto-a-node-the-entry-does-not-select`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-pushes-a-s`                                                                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-pushes-each-of-several-selections-on-different-targets-however-quick`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-pushes-the-same-move-again-once-the-double-click-window-has-passed`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-replaces-a-change-with-no-move-a-restore-a-stale-selection-dropped`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.decide-history-step-replaces-a-s-panning-alone-adds-no-entry`                                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.history-policy-pushes-moves-replaces-dwells-and-coalesces-a-selection-with-its-recentre`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.shell-params-reads-seq-as-a-whole-number-only-as-the-router-hands-it-over-number-or-quoted-string`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.shell-params-round-trips-open-sorted-and-de-duplicated-empty-as-absent`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.url-routing-browser-history-for-navigation-a-plain-graph-node-click-pushes-its-own-entry-619`                | `tests`      | inbound   |
| intra-layer | `application.applicationservice.shell-params`                                                                                        | `depends-on` | outbound  |

### JSON-RPC Handler {#json-rpc-handler}

**ID**: `application.applicationservice.json-rpc-handler`

**Type**: `applicationservice`

Processes incoming JSON-RPC 2.0 messages from the WebSocket connection; routes model/changeset/annotation update events to the appropriate stores

#### Attributes

| Name        | Value        |
| ----------- | ------------ |
| serviceType | event-driven |

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate     | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------- | --------- |
| inter-layer | `data-model.objectschema.json-rpc-request`                                                                                           | `accesses`    | outbound  |
| inter-layer | `business.businessprocess.real-time-model-synchronization`                                                                           | `serves`      | outbound  |
| inter-layer | `testing.testcasesketch.json-rpc-handler-connection-close-rejects-pending-requests-as-soon-as-the-socket-closes-not-at-6e371d2b`     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.json-rpc-handler-on-notification-dispatch-dispatches-a-notification-to-handlers-registered-for-its-797b1838` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.json-rpc-handler-on-notification-dispatch-does-not-invoke-handlers-for-a-different-method-and-47d6ebb5`      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.json-rpc-handler-send-request-correlation-ignores-a-late-duplicate-response-after-the-request-7cb4f53b`      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.json-rpc-handler-send-request-correlation-ignores-a-response-whose-id-matches-no-pending-request`            | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.json-rpc-handler-send-request-correlation-rejects-with-a-json-rpc-error-result-when-an-error-fe592f8d`       | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.json-rpc-handler-send-request-correlation-resolves-when-a-response-with-the-matching-id-arrives`             | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.json-rpc-handler-timeout-rejects-after-the-request-timeout-elapses-with-no-response`                         | `tests`       | inbound   |
| intra-layer | `application.applicationinterface.dr-cli-web-socket-interface`                                                                       | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.chat-service`                                                                                        | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.error-tracker`                                                                                       | `depends-on`  | outbound  |
| intra-layer | `application.applicationservice.web-socket-client`                                                                                   | `depends-on`  | outbound  |

### Layer Domain Palette {#layer-domain-palette}

**ID**: `application.applicationservice.layer-domain-palette`

**Type**: `applicationservice`

The layer slug → colour, label and order map every view draws layers with, covering all 13 spec layers (Product, layer 3, gets its own colour); the left rail's layer count comes from the spec, not a constant.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                        | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `business.businessservice.architecture-model-visualization`                                            | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.viewer-covers-every-spec-layer`                                                | `satisfies`  | outbound  |
| inter-layer | `ux.view.apply-review`                                                                                 | `serves`     | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                            | `serves`     | outbound  |
| inter-layer | `ux.view.inspector-drawer`                                                                             | `serves`     | outbound  |
| inter-layer | `ux.view.model-view`                                                                                   | `serves`     | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                  | `serves`     | outbound  |
| inter-layer | `ux.view.topbar-search`                                                                                | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.is-layer-slug-narrows-valid-slugs-and-rejects-unknown-ones`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-color-falls-back-to-gray-for-unknown-empty-null-slugs`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-color-layer-colors-domain-colorss`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-color-returns-a-distinct-hex-color-for-every-one-of-the-13-slugs`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-label-layer-labels-domain-labelss`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-label-renders-the-known-special-case-labels`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-label-returns-empty-string-for-null-undefined`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-label-title-cases-an-unknown-hyphenated-slug-as-a-fallback`              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-order-has-no-duplicates`                                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-order-has-the-13-spec-layers-product-third`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-order-matches-the-spec-manifest-order-derived-from-the-api-spec-fixture` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-standard-resolves-the-inspiring-standard-for-a-known-slug`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-standard-returns-empty-string-for-unknown-slugs`                         | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                      | `covers`     | inbound   |
| intra-layer | `application.applicationservice.changeset-impact-analysis`                                             | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.node-type-label`                                                       | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.page-data-builder`                                                     | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.search-index`                                                          | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-spec`                                                              | `depends-on` | inbound   |

### Layered Reach {#layered-reach}

**ID**: `application.applicationservice.layered-reach`

**Type**: `applicationservice`

Whole-model heimdall-ui layered index and the inspector's followed-across-layers reach (computeReach at the chosen follow depth).

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `product.feature.cross-layer-follow`                                                                                                  | `realizes`   | outbound  |
| inter-layer | `ux.view.inspector-drawer`                                                                                                            | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.inspector-reading-step`                                                                                          | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.build-model-layered-index-indexes-every-element-in-the-dr-layers-in-spec-order`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-model-layered-index-resolves-every-link-endpoint-uuid-or-dotted-id-no-dangling-edges`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-by-layer-counts-every-reached-element-once-per-layer-in-layer-order`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-every-single-predicate-followed-row-names-a-real-link-in-its-direction-with-the-type-06a4ec8c`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-follow-0-lists-no-followed-rows-the-reach-is-exactly-the-direct-neighbours`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-follow-1-rows-are-hop-2-outside-the-origin-layer-reached-over-a-real-cross-layer-link-2b4032cc` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-follow-2-extends-follow-1-with-hop-3-rows-reached-from-hop-2-elements`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-link-direction-and-bundling-synthetic-models-joins-a-bundled-links-predicates-and-a57cc350`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-link-direction-and-bundling-synthetic-models-reads-an-incoming-link-from-the-via-ff8cabf9`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-returns-nothing-for-an-unknown-element-id`                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-sorts-rows-nearest-hop-first-then-by-layer-order`                                               | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                     | `covers`     | inbound   |
| intra-layer | `application.applicationservice.model-graph-transform`                                                                                | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-model`                                                                                            | `depends-on` | outbound  |

### Load State {#load-state}

**ID**: `application.applicationservice.load-state`

**Type**: `applicationservice`

`data/loadState.ts`: one read's first-load state as loading / error / ready, from a React Query result (`loadStateOf`), and several reads combined (`combineLoadStates`: error wins, then loading). Data in hand always reads as ready, so a background refetch (model.updated, window focus) or a failed refetch never takes a view back to Loading or to an error over data it still shows.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `ux.view.model-view`                                                                                                                 | `serves`     | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                                                | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.canvas-first-load-in-the-schema-view-waits-on-the-spec-loading-and-no-node-type-count-until-it-a506272e`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-keeps-its-graph-and-count-through-a-background-refetch-no-flash-back-to-loading`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-says-the-model-could-not-be-loaded-when-its-first-read-fails`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-says-the-spec-could-not-be-loaded-when-the-schema-views-first-read-fails`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-shows-loading-and-no-element-count-until-the-model-answers`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.canvas-first-load-shows-loading-in-page-mode-instead-of-a-page-built-from-nothing`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-keep-their-versions-and-counts-through-a-background-refetch-no-bb756a30` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-keeps-for-a-health-that-sends-no-cli-version-once-it-has-bff08bac`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-say-until-api-spec-api-model-and-health-answer-then-the-real-9b7042f4`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.left-rail-and-status-bar-first-load-show-and-model-unavailable-when-their-first-reads-fail-never-0`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.load-state-combines-reads-an-error-wins-then-loading`                                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.load-state-reads-data-in-hand-as-ready-even-while-refetching-or-after-a-failed-refetch`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-keeps-its-counts-through-a-background-refetch-no-flash-back-to-loading`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-says-a-failed-model-read-once-per-section-as-plain-text-never-as-an-alert`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-says-loading-once-per-section-however-many-of-its-layers-are-open`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-says-loading-with-no-counts-until-the-reads-answer-then-shows-the-real-counts`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-shows-a-failed-first-changesets-read-as-an-error-never-no-changesets`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-first-load-shows-no-architecture-or-containers-count-until-the-model-and-spec-answer`               | `tests`      | inbound   |
| intra-layer | `application.applicationservice.use-cli-version`                                                                                     | `depends-on` | inbound   |

### Mapped Graph Client {#mapped-graph-client}

**ID**: `application.applicationservice.mapped-graph-client`

**Type**: `applicationservice`

`data/mapping/mappedGraph.ts` + `useMappedGraph`: reads a model through a spec mapping on the DR CLI, whatever the mapping (C4 is the first). `GET .../mappings/\{id\}` for the checkout's model (React Query, refetched when the model changes); `POST .../mappings/\{id\}` for a model the viewer builds itself, a changeset laid over the model or a plan beside what was built, cached per model payload. The wire types are declared here, from the CLI's `MappedGraph`. The rules and the engine are the CLI's: the viewer never applies a mapping.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                            | Predicate    | Direction |
| ----------- | ---------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.mapped-graph`                     | `accesses`   | outbound  |
| inter-layer | `product.feature.c4-architecture-diagrams`                 | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.architecture-reads-as-c4-diagrams` | `satisfies`  | outbound  |
| inter-layer | `ux.view.architecture-view`                                | `serves`     | outbound  |
| inter-layer | `technology.technologyservice.dr-cli-rest-server`          | `serves`     | inbound   |
| intra-layer | `application.applicationservice.use-c4model`               | `depends-on` | inbound   |

### Markdown Excerpt {#markdown-excerpt}

**ID**: `application.applicationservice.markdown-excerpt`

**Type**: `applicationservice`

ui/markdownExcerpt.ts: descriptionExcerpt takes the first paragraph of a markdown description and drops list and heading markup (plain text unchanged, single newlines folded); inlineTokens splits that line into text, code-span and emphasis tokens, links as plain text. Used by MarkdownExcerpt for the one-paragraph inline description on a changeset inbox card, with no raw HTML.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                               | Predicate  | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `business.businessservice.changeset-review`                                                                   | `realizes` | outbound  |
| inter-layer | `testing.testcasesketch.description-excerpt-reads-plain-text-unchanged-single-newlines-folded`                | `tests`    | inbound   |
| inter-layer | `testing.testcasesketch.description-excerpt-takes-only-the-first-paragraph-and-drops-list-and-heading-markup` | `tests`    | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                             | `covers`   | inbound   |

### Model Graph Transform {#model-graph-transform}

**ID**: `application.applicationservice.model-graph-transform`

**Type**: `applicationservice`

Pure transforms of the /api/model payload into per-layer Heimdall GraphCanvas view models (nodes + edges); builds the dual-index (UUID + derived dotted id) used to resolve every link endpoint, since links reference nodes by either form. /api/model doesn't send the dotted id, so it is derived from the element's name with a verbatim port of the dr CLI's toKebabCase (punctuation dropped, dotted chains joined as the CLI does); any other rule leaves links unresolved. Replaced the old dataLoader.ts/crossLayerReferenceExtractor.ts/nodeTransformer.ts/yamlParser.ts client-side YAML-parsing pipeline — the app now consumes pre-parsed JSON from the DR CLI REST API via React Query.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                          | `realizes`   | outbound  |
| inter-layer | `product.softwarecapability.model-visualization`                                                                                     | `realizes`   | outbound  |
| inter-layer | `business.businessprocess.changeset-review-flow`                                                                                     | `serves`     | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                          | `serves`     | outbound  |
| inter-layer | `ux.view.inspector-drawer`                                                                                                           | `serves`     | outbound  |
| inter-layer | `ux.view.model-view`                                                                                                                 | `serves`     | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                                                | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.model-entry-step`                                                                                               | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.build-model-index-445-link-resolution-regression-exercises-both-endpoint-forms-links-reference-a4b0d394`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-model-index-445-link-resolution-regression-has-zero-dotted-id-collisions-across-the-model`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-model-index-445-link-resolution-regression-indexes-every-node-under-both-its-uuid-and-its-cb640c5b`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-model-index-445-link-resolution-regression-resolve-endpoint-returns-undefined-for-an-unknown-ab483634` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-model-index-445-link-resolution-regression-resolves-all-445-link-endpoints-zero-unresolved`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.build-model-index-445-link-resolution-regression-the-fixture-really-has-285-nodes-and-445-links`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.dotted-id-composes-layer-id-type-slugname`                                                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.dotted-id-drops-dots-in-the-name-segment-2-1-21`                                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.dotted-id-matches-slugify-name-for-the-name-segment-on-every-fixture-node`                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-metadata-leaves-spec-relationship-undefined-when-no-spec-relationship-schema-matches`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-metadata-resolves-a-cross-layer-edge-whose-spec-relationship-is-declared-in-the-source-layer-847b57ae`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-metadata-resolves-a-real-edge-to-source-target-identity-type-predicate`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-metadata-resolves-the-matching-spec-relationship-schema-when-one-is-declared`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-metadata-returns-undefined-for-an-unknown-edge-id`                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-metadata-returns-undefined-when-an-endpoint-fails-to-resolve`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edge-metadata-works-with-an-undefined-spec-payload-spec-relationship-stays-undefined`                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edges-for-layer-excludes-cross-layer-links-from-the-layer-graph`                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edges-for-layer-includes-an-edge-only-when-both-endpoints-resolve-into-the-layer`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edges-for-layer-maps-endpoints-to-node-uuids-and-label-to-link-type`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edges-for-layer-produces-zero-edges-for-a-layer-with-no-nodes`                                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-link-direction-and-bundling-synthetic-models-joins-a-bundled-links-predicates-and-a57cc350`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.element-reach-link-direction-and-bundling-synthetic-models-reads-an-incoming-link-from-the-via-ff8cabf9`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.filter-structural-inter-layer-filters-out-edges-whose-nodes-were-removed`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.filter-structural-inter-layer-filters-out-foreign-nodes-without-structural-predicates`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.filter-structural-inter-layer-handles-reverse-direction-foreign-native-with-structural-predicate`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.filter-structural-inter-layer-keeps-all-nodes-when-all-have-structural-predicates`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.filter-structural-inter-layer-maintains-invariant-foreign-node-ids-matches-filtered-foreign-nodes`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.filter-structural-inter-layer-returns-early-when-foreign-nodes-is-empty`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.grid-layout-clamps-columns-to-24`                                                                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.grid-layout-is-deterministic-same-ids-produce-identical-positions`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.grid-layout-positions-every-id-and-is-recentered-on-the-origin-mean-ish-0`                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-assigns-each-foreign-node-its-own-layers-domain-color-not-the-active-ee72e1e3`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-covers-both-incoming-and-outgoing-cross-layer-links`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-cross-layer-edges-carry-opacity-0-4-and-stroke-dash-6-4`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-cross-layer-edges-carry-the-link-predicate-as-label`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-cross-layer-edges-map-source-id-target-id-to-node-uuids`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-deduplicates-foreign-nodes-by-uuid-a-node-linked-via-multiple-00f445bc`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-includes-foreign-nodes-for-every-cross-layer-link-where-the-layer-has-5a137101`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-leaves-foreign-nodes-unpositioned-for-the-layout-engine-grouped-by-layer`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-manually-counts-cross-layer-links-for-a-layer-and-matches-the-result`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-maps-foreign-node-properties-id-uuid-label-name-kind-type`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-returns-empty-arrays-for-a-layer-with-no-cross-layer-links`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.inter-layer-nodes-and-edges-returns-the-expected-data-structure-with-foreign-nodes-cross-edges-and-d2b1801f` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-center-element-appears-exactly-once-even-with-self-referential-8e12388b`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-excludes-self-referential-relationships-from-neighbors`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-marks-element-with-no-connections-as-empty`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-overlay-apply-adds-and-deletes-relationships-resolving-ends-by-dotted-id-and-by-the-ids-the-4435102b`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-overlay-apply-keeps-a-link-that-names-a-renamed-element-by-its-dotted-id`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-overlay-revert-brings-a-deleted-element-back-from-its-before-with-its-uuid`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-overlay-revert-is-the-inverse-of-apply-applying-then-reverting-gives-the-model-back`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-for-layer-ids-are-the-node-uuids-selectable-by-graph-canvas`                                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-for-layer-returns-an-empty-array-for-a-layer-with-no-elements`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-for-layer-returns-exactly-the-layer-resident-nodes-mapped-to-graph-node-data`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-with-card-data-a-node-with-no-cross-layer-links-gets-an-empty-cross-links-array-and-zero-28cb7eb0`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-with-card-data-counts-intra-layer-connections-per-node-developer-4-security-model-5`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-with-card-data-enumerates-inter-layer-connections-with-predicate-target-name-and-target-layer`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-with-card-data-has-intra-count-matching-edges-for-layer-degree-for-every-node-cross-check-be4095a1`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-with-card-data-returns-empty-nodes-card-data-for-a-layer-with-no-elements`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-with-card-data-returns-the-same-nodes-as-nodes-for-layer-plus-one-card-data-entry-per-node`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nodes-with-card-data-sums-to-the-manually-counted-intra-cross-link-totals-for-a-layer-api-19-intra-811b6b34` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.slugify-name-is-idempotent-slug-of-a-slug-is-itself-for-clean-inputs`                                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.slugify-name-only-hyphenates-at-lowerupper-boundaries-never-digitupper`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.slugify-name-slugify-namej-j-s`                                                                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.slugify-name-trims-both-leading-and-trailing-hyphen-runs`                                                    | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                    | `covers`     | inbound   |
| intra-layer | `application.applicationservice.c4-model-transform`                                                                                  | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.c4-plan-comparison`                                                                                  | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.changeset-impact-analysis`                                                                           | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.changeset-model-overlay`                                                                             | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.chat-context-builder`                                                                                | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.layered-reach`                                                                                       | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.generated-api-client`                                                                                | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.page-data-builder`                                                                                   | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-model`                                                                                           | `depends-on` | inbound   |

### Nav Tree Changeset Groups {#nav-tree-changeset-groups}

**ID**: `application.applicationservice.nav-tree-changeset-groups`

**Type**: `applicationservice`

Pure transform for the nav tree: the changeset list split into Open (status staged) and Closed (every other status: applied, discarded or unknown, as the inbox's History reads it), each keeping the list's order (newest first), plus the group key holding a given changeset, so the tree can open it.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                           | Predicate    | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `product.feature.nav-tree-changeset-groups`                                                               | `realizes`   | outbound  |
| inter-layer | `testing.testcasesketch.changeset-groups-puts-staged-changesets-in-open-and-every-other-status-in-closed` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-groups-returns-both-groups-empty-for-an-empty-list`                     | `tests`      | inbound   |
| intra-layer | `application.applicationservice.nav-tree-groups`                                                          | `depends-on` | outbound  |

### Nav Tree Groups {#nav-tree-groups}

**ID**: `application.applicationservice.nav-tree-groups`

**Type**: `applicationservice`

Pure transform for the nav tree: a layer's model elements grouped by node type, each group with its type key, label (the node type label's short plural, e.g. "Components" in Application, the same name the by-type lanes use) and count, groups sorted A–Z by that label and elements A–Z; plus the group key holding a given element, so the tree can open it.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                    | Predicate    | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `product.feature.nav-tree-type-groups`                                                                                             | `realizes`   | outbound  |
| inter-layer | `navigation.flowstep.element-selection-step`                                                                                       | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.changeset-groups-puts-staged-changesets-in-open-and-every-other-status-in-closed`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-groups-groups-a-layers-elements-by-type-with-counts-sorted`                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-groups-keys-a-group-by-the-spec-node-id-of-its-type`                                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.nav-tree-groups-labels-every-group-by-its-type-id-without-a-spec-and-groups-nothing-for-an-empty-5e53dde6` | `tests`      | inbound   |
| intra-layer | `application.applicationservice.nav-tree-changeset-groups`                                                                         | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.node-type-label`                                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-spec`                                                                                          | `depends-on` | outbound  |

### Neighborhood Graph {#neighborhood-graph}

**ID**: `application.applicationservice.neighborhood-graph`

**Type**: `applicationservice`

The one-hop neighborhood graph of a model element or spec node type shown on its page; node types are named with the node type label's full singular.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                   | Predicate    | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `navigation.flowstep.element-page-step`                                                                                           | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-center-element-appears-exactly-once-even-with-self-referential-8e12388b` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-creates-edges-for-each-incoming-relationship`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-creates-edges-for-each-outgoing-relationship`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-deduplicates-neighbors-reachable-via-multiple-edges`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-edge-count-matches-the-number-of-relationships`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-excludes-self-referential-relationships-from-neighbors`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-includes-all-directly-connected-neighbors-with-is-centerfalse`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-includes-cross-layer-neighbors-from-different-layers`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-includes-the-center-element-with-is-centertrue`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-marks-element-with-no-connections-as-empty`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-preserves-node-type-and-layer-information-per-neighbor`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-element-neighborhood-graph-returns-empty-result-for-unknown-element-id`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.neighborhood-graph-integration-with-page-data-model-element-page-data-includes-neighborhood-graph`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.neighborhood-graph-integration-with-page-data-spec-node-page-data-includes-neighborhood-graph`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-center-spec-node-appears-exactly-once-even-with-self-referential-278126ce`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-creates-edges-for-incoming-relationships`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-creates-edges-for-outgoing-relationships`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-deduplicates-node-types-reachable-via-multiple-predicates`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-edge-predicates-are-actual-relationship-predicates`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-excludes-self-referential-relationships-from-neighbors`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-includes-all-related-node-types-with-is-centerfalse`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-includes-cross-layer-related-node-types`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-includes-the-center-spec-node-with-is-centertrue`                            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-marks-node-type-with-no-relationships-as-empty`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-preserves-node-title-and-layer-information-per-neighbor`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-returns-empty-result-for-unknown-spec-node-id`                               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-neighborhood-graph-self-referential-relationships-do-not-create-edges-in-the-result`            | `tests`      | inbound   |
| intra-layer | `application.applicationservice.node-type-label`                                                                                  | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.spec-graph-transform`                                                                             | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-model`                                                                                        | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.page-data-builder`                                                                                | `depends-on` | inbound   |

### Node Type Label {#node-type-label}

**ID**: `application.applicationservice.node-type-label`

**Type**: `applicationservice`

data/typeLabel.ts: one display name for a node type, from the spec's title (else the type id) and its layer: singular and plural, split into words ("Application Component"), and a short plural that drops the layer's own leading word ("Components"). The short form is only used where the view is scoped to one layer (by-type lanes and hive, and the nav tree type groups, whose count stays in the NavItem badge); views that mix layers use the full form. withCount gives "Components · 37" for lane and hive titles. data/useTypeName.ts gives the full singular from the live spec for one element's type beside its layer ("application · Application Service"): review rows, link ends, the change inspector and its neighbourhood, the Impact matches and focus line. Type ids stay ids wherever they are ids.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `business.businessservice.schema-exploration`                                                                                         | `realizes`   | outbound  |
| inter-layer | `product.feature.model-view-by-type`                                                                                                  | `realizes`   | outbound  |
| inter-layer | `product.feature.nav-tree-type-groups`                                                                                                | `realizes`   | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                           | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.impact-filters-search-and-grouped-lanes-folds-a-large-lane-by-type-keeping-what-it-is-told-to-and-e41db012`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-exposes-the-word-split-and-plural-rules`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-falls-back-to-the-type-id-when-the-spec-4702a09a`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-keeps-a-title-that-is-only-the-layer-word`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-keeps-acronyms-and-known-compounds-whole`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-keeps-every-word-of-a-type-whose-title-bbc1f185`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-pluralizes-y-s-x-and-irregular-nouns-and-2f35bc06` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-puts-the-count-after-the-label`                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-reads-a-title-from-the-layer-spec-info-80053bec`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word-splits-a-multi-word-title-makes-it-772b8a24`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-label-splits-pluralizes-and-drops-the-layer-word`                                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-id-is-slug-shortname-label-is-b935f9f8`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix-keeps-a-title-that-is-only-the-layer-word-and-splits-ab2b6c94` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix`                                                               | `tests`      | inbound   |
| intra-layer | `application.applicationservice.changeset-impact-analysis`                                                                            | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.changeset-review-model`                                                                               | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.nav-tree-groups`                                                                                      | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.neighborhood-graph`                                                                                   | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.layer-domain-palette`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-spec`                                                                                             | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.page-data-builder`                                                                                    | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.search-index`                                                                                         | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.spec-graph-transform`                                                                                 | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.type-bands`                                                                                           | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-changeset-review`                                                                                 | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-type-name`                                                                                        | `depends-on` | inbound   |

### Page Data Builder {#page-data-builder}

**ID**: `application.applicationservice.page-data-builder`

**Type**: `applicationservice`

Builds the page view's records (header, breadcrumb, summary, markdown description, stats, facts, tables) for a layer, spec node type or model element; the description is its own field, never a fact. A node type is named with the node type label's full singular in headers and tables; the spec's raw title stays a fact.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `product.feature.page-view`                                                                                                           | `realizes`   | outbound  |
| inter-layer | `navigation.flowstep.element-page-step`                                                                                               | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-builds-the-header-crumbs-summary-description-from-real-spec-model-data`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-carries-the-4-stats-in-node-types-relationships-elements-layer-order`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-cross-layer-references-predicate-cells-carry-no-edge-info-every-row-here-is-cross-2930a453`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-cross-layer-references-row-carries-predicate-node-type-tooltips`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-cross-layer-references-table-lists-meta-model-business-twice-navigating-to-the-e5a7a199`      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-elements-in-model-row-carries-a-node-type-tooltip-on-the-type-cell`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-elements-in-model-table-has-one-row-per-element-in-the-layer-navigating-to-it`                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-layer-spec-facts-read-the-real-inspired-by-fields-and-leave-the-description-out-593`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-returns-null-for-a-layer-slug-that-is-not-one-of-the-12-domains`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-spec-node-types-row-carries-a-node-type-tooltip-on-the-type-cell`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.layer-page-data-spec-node-types-table-has-one-row-per-node-schemas-entry-navigating-to-the-spec-node`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-node-page-data-an-intra-layer-outgoing-predicate-cell-carries-edge-info-pointing-at-the-real-a6465e0b`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-node-page-data-builds-header-stats-facts-for-meta-model-from-real-links-metadata`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-node-page-data-conforms-to-outgoing-incoming-rows-carry-node-type-predicate-tooltips`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-node-page-data-conforms-to-table-points-at-the-owning-spec-node-type`                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-node-page-data-outgoing-relationships-table-lists-all-3-real-links-intra-cross-layer-by-name`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-node-page-data-returns-null-when-the-element-does-not-exist-or-lives-in-another-layer`                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.model-node-page-data-the-intra-layer-incoming-predicate-cell-carries-edge-info-pointing-at-the-real-b753a6c1` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-page-data-attributes-table-flags-only-the-schema-required-attribute`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-page-data-builds-header-stats-from-the-real-object-schema-node-schema`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-page-data-returns-null-when-the-node-type-is-not-published-for-the-layer`                           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-page-data-spec-node-facts-read-all-of-id-from-the-real-payload-and-required-is-honest-2b967e94`     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-page-data-valid-incoming-relationships-scans-every-layer-schema-not-just-the-owning-layer`          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-page-data-valid-outgoing-incoming-predicate-cells-carry-no-edge-info-these-are-2ff6b195`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-node-page-data-valid-outgoing-incoming-rows-carry-predicate-node-type-tooltips`                          | `tests`      | inbound   |
| intra-layer | `application.applicationservice.layer-domain-palette`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.model-graph-transform`                                                                                | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.neighborhood-graph`                                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.node-type-label`                                                                                      | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.relationship-derivation`                                                                              | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.spec-graph-transform`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-model`                                                                                            | `depends-on` | outbound  |

### Plan Verification {#plan-verification}

**ID**: `application.applicationservice.plan-verification`

**Type**: `applicationservice`

`data/planVerification.ts` + `usePlanVerification(planId, asBuiltId)`: fetches Get Changeset Verification through React Query, validates it into a Plan Verification (malformed items dropped and counted), and pairs a plan with its verification records first, then any other as-built changeset (`asBuiltChoices`). A 405/501 or a non-JSON 404 reads as "this dr CLI can't compare", not an error; refetched on `changesets.updated` and `model.updated`.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                      | Predicate    | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-projects-project-checkouts-checkout-changesets-changeset-id-verification`     | `references` | inbound   |
| inter-layer | `data-model.objectschema.plan-verification`                                                          | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                          | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-plan-vs-as-built`                                                                | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.plan-outcome-reads-as-architecture`                                          | `satisfies`  | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                          | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.plan-verification-pairs-a-verification-record-with-its-plan`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.plan-verification-validates-the-wire-result-and-reads-a-404-as-an-older-cli` | `tests`      | inbound   |
| intra-layer | `application.applicationservice.c4-plan-comparison`                                                  | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.changeset-purpose`                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.checkout-scope`                                                      | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-c4model`                                                         | `depends-on` | inbound   |

### Predicate Definitions {#predicate-definitions}

**ID**: `application.applicationservice.predicate-definitions`

**Type**: `applicationservice`

Plain-language definitions of DR relationship predicates, shown by the predicate tooltip.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `testing.testcasesketch.predicate-definitions-predicate-definition-defines-every-predicate-used-in-the-live-fixture-model`            | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-definitions-predicate-definition-every-catalog-entry-has-a-non-empty-description-and-a-af566223`    | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-definitions-predicate-definition-every-predicates-ts-structural-predicates-entry-resolves-5732ed6f` | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-definitions-predicate-definition-predicate-definition-returns-the-same-entry-as-the-raw-a817d5b6`   | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-definitions-predicate-definition-predicate-definition-returns-undefined-for-an-unknown-aa3a7492`    | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-definitions-predicate-definition-predicate-definition-returns-undefined-for-undefined-32705097`     | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-definitions-predicate-definition-spot-checks-a-few-well-known-predicates`                           | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.predicate-definitions-predicate-definition-the-fixture-model-really-uses-66-distinct-predicates`              | `tests`   | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                                     | `covers`  | inbound   |

### Relationship Derivation {#relationship-derivation}

**ID**: `application.applicationservice.relationship-derivation`

**Type**: `applicationservice`

Derives a selected element's inbound/outbound relationship links (including cross-layer links, with targetDomain set to the other endpoint's layer for swatch coloring and cross-layer navigation) from the /api/model payload for the GraphInspector/Inspector click-to-navigate feature.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                               | Predicate    | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `ux.view.inspector-drawer`                                                                                                    | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.inspector-reading-step`                                                                                  | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.metadata-for-element-curates-a-fixed-properties-set-layer-type-provenance-source-no-attribute-spread` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.metadata-for-element-defaults-provenance-to-authored-and-omits-source-when-no-reference`              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.metadata-for-element-falls-back-to-the-file-path-when-a-location-has-only-a-file`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.metadata-for-element-works-on-a-real-fixture-node-provenance-source-resolve`                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.relationships-for-element-counts-reconcile-with-the-raw-links-touching-the-element`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.relationships-for-element-derives-out-in-links-with-correct-target-title-domain-predicate-direction`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.relationships-for-element-every-relationship-link-has-a-unique-id-no-react-key-clashes`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.relationships-for-element-includes-tooltip-metadata-source-type-label-destination-type-label`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.relationships-for-element-returns-for-an-unknown-element-id`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.relationships-for-element-target-domain-is-the-other-endpoint-layer-cross-layer-rels-carry-it`        | `tests`      | inbound   |
| intra-layer | `application.applicationservice.page-data-builder`                                                                            | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-model`                                                                                    | `depends-on` | outbound  |

### Search Index {#search-index}

**ID**: `application.applicationservice.search-index`

**Type**: `applicationservice`

Pure, React-free search over the loaded /api/model elements and /api/spec node types (data/search.ts): builds a lower-cased index once per payload (node types named with the node type label's full singular, matched by that name or the spec title), ranks exact &gt; prefix &gt; word-prefix &gt; substring &gt; in-order fuzzy (subsequence) matches, caps the results, groups them by layer in LAYER_ORDER and returns the matched character ranges for highlighting. Stays fast on a large model: one pass over the index per keystroke, no allocation for a candidate that fails.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                    | `realizes`   | outbound  |
| inter-layer | `business.businessservice.schema-exploration`                                                                                  | `realizes`   | outbound  |
| inter-layer | `product.feature.topbar-search`                                                                                                | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.find-anything-by-name`                                                                                 | `satisfies`  | outbound  |
| inter-layer | `ux.view.topbar-search`                                                                                                        | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.element-selection-step`                                                                                   | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.search-index-groups-results-by-layer-in-spec-order-and-caps-them`                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.search-index-ignores-case-and-extra-spaces-and-returns-nothing-for-a-blank-query`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.search-index-offers-fuzzy-matches-only-when-few-names-match-better`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.search-index-ranks-exact-prefix-word-prefix-substring-then-fuzzy-matches-and-returns-highlight-ranges` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.search-index-stays-fast-on-a-large-model`                                                              | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                              | `covers`     | inbound   |
| intra-layer | `application.applicationservice.layer-domain-palette`                                                                          | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.node-type-label`                                                                               | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-model`                                                                                     | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-spec`                                                                                      | `depends-on` | outbound  |

### Shell Params {#shell-params}

**ID**: `application.applicationservice.shell-params`

**Type**: `applicationservice`

routes/shellParams.ts: pure parsing of the shell route's ?open= (the opened lanes and groups, sorted, comma-separated) and ?seq= (a changeset change sequence), and openGroups' normal form, each read only in its own view.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                            | Predicate    | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                | `realizes`   | outbound  |
| inter-layer | `product.feature.changeset-impact-tab`                                                                                     | `realizes`   | outbound  |
| inter-layer | `product.feature.model-graph-view`                                                                                         | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.back-and-forward-replay-graph-moves`                                                               | `satisfies`  | outbound  |
| inter-layer | `testing.testcasesketch.shell-params-reads-seq-as-a-whole-number-only-as-the-router-hands-it-over-number-or-quoted-string` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.shell-params-round-trips-open-sorted-and-de-duplicated-empty-as-absent`                            | `tests`      | inbound   |
| intra-layer | `application.applicationservice.history-policy`                                                                            | `depends-on` | inbound   |
| intra-layer | `application.applicationfunction.ui-store`                                                                                 | `serves`     | outbound  |

### Spec Graph Transform {#spec-graph-transform}

**ID**: `application.applicationservice.spec-graph-transform`

**Type**: `applicationservice`

Turns /api/spec into per-layer node-type graphs, attribute rows and relationship-schema counts for the Schema view; node types are named with the node type label's full singular ("Application Component"), never the raw title.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `business.businessservice.schema-exploration`                                                                                         | `realizes`   | outbound  |
| inter-layer | `product.softwarecapability.schema-exploration`                                                                                       | `realizes`   | outbound  |
| inter-layer | `ux.view.inspector-drawer`                                                                                                            | `serves`     | outbound  |
| inter-layer | `ux.view.model-view`                                                                                                                  | `serves`     | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                                                 | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.schema-lookup-step`                                                                                              | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.card-short-card-shortj-j`                                                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edges-for-layer-edge-count-intra-rel-count-minus-self-loops`                                                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edges-for-layer-includes-only-intra-layer-relationships-source-layer-dest-layer-slug`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.edges-for-layer-label-is-the-predicate`                                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.first-node-type-id-returns-the-first-slug-shortname-for-a-populated-layer`                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.first-node-type-id-returns-undefined-for-a-layer-with-no-schema`                                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-connections-inbound-entries-carry-the-source-type`                                                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-connections-outbound-entries-carry-the-raw-predicate-no-cardinality-suffix-the-7e4da5c7`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-connections-returns-empty-lists-for-a-node-type-with-no-relationship-schemas`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-tooltip-data-resolves-specifier-title-description-connections-for-a-known-node-type`                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-tooltip-data-returns-null-for-an-undefined-spec`                                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-type-tooltip-data-returns-null-for-an-unpublished-node-type`                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-data-model-has-an-empty-layer-f8e2471c`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-id-is-slug-shortname-label-is-b935f9f8`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-returns-for-a-layer-with-no-b6df00e5`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.node-types-for-layer-uses-node-schemas-even-when-layer-node-types-is-returns-one-node-type-per-node-2011b8a5` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.schema-for-layer-resolves-the-slug-json-schema-entry`                                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.schema-for-layer-returns-undefined-for-an-undefined-spec`                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.schema-for-layer-returns-undefined-for-an-unknown-layer`                                                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.short-name-falls-back-to-the-segment-after-the-last-dot-when-prefix-differs`                                  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.short-name-returns-the-id-unchanged-when-there-is-no-dot`                                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.short-name-strips-the-owning-layer-prefix`                                                                    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-metadata-for-node-returns-null-when-the-node-type-has-no-schema`                                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-metadata-for-node-surfaces-the-node-type-attributes-as-the-metadata-grid`                                | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-relationships-for-node-a-cross-layer-outgoing-rel-carries-the-other-layer-slug-as-target-domain`         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-relationships-for-node-every-relationship-link-has-a-unique-id`                                          | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-relationships-for-node-incoming-rels-are-surfaced-with-direction-in-and-the-source-as-target`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.spec-relationships-for-node-outgoing-rels-point-at-the-destination-predicate-carries-cardinality`             | `tests`      | inbound   |
| intra-layer | `application.applicationservice.neighborhood-graph`                                                                                   | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.page-data-builder`                                                                                    | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.node-type-label`                                                                                      | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-spec`                                                                                             | `depends-on` | inbound   |

### Structural Predicate Classifier {#structural-predicate-classifier}

**ID**: `application.applicationservice.structural-predicate-classifier`

**Type**: `applicationservice`

Hardcoded DR predicate category classification (isStructuralEdge) behind the Relations control's structural-only filter; not exposed by /api/model or /api/spec.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                               | Predicate    | Direction |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `ux.view.model-view`                                                                                                          | `serves`     | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                                         | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.is-structural-edge-reads-the-edge-label-as-the-predicate`                                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.is-structural-predicate-classifies-behavioral-dependency-other-category-predicates-as-non-structural` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.is-structural-predicate-classifies-dr-structural-category-predicates-as-structural`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.is-structural-predicate-exports-exactly-the-12-predicate-structural-category`                         | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.is-structural-predicate-treats-undefined-unknown-predicates-as-non-structural`                        | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.service-and-store-unit-test-coverage`                                                             | `covers`     | inbound   |
| intra-layer | `application.applicationservice.changeset-impact-analysis`                                                                    | `depends-on` | inbound   |

### Type Bands {#type-bands}

**ID**: `application.applicationservice.type-bands`

**Type**: `applicationservice`

data/typeBands.ts: TYPE_BANDS (BuildLayeredIndexOptions, layerBy 'kind') for one DR layer's elements; band order with the least lane-skipping between linked types; each band named with the node type label's short plural ("Components · 37"); the row cap for large lanes. Where it meets Heimdall, Heimdall's 'layer' is our node type; layerId only ever means a DR layer.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `data-model.objectschema.plan-verification`                                                                                          | `accesses`   | outbound  |
| inter-layer | `product.feature.model-view-by-type`                                                                                                 | `realizes`   | outbound  |
| inter-layer | `testing.testcasesketch.cap-bands-always-keeps-the-selection-and-shows-a-whole-lane-once-it-is-expanded`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.cap-bands-folds-a-lane-over-the-cap-into-a-n-more-node-keeping-the-most-linked`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix-carries-the-full-count-in-the-band-title`                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix-names-bands-from-the-spec-title-else-the-raw-type-814adacb`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-name-types-without-the-layer-prefix`                                                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other-keeps-busiest-first-order-when-the-types-share-no-e1bfb361` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other-orders-more-than-seven-types-greedily-still-with-bbaffe74`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other-places-a-chain-of-linked-types-in-chain-order`              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other-puts-every-motivation-type-in-exactly-one-band`             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.type-bands-order-linked-types-next-to-each-other`                                                            | `tests`      | inbound   |
| intra-layer | `application.applicationservice.node-type-label`                                                                                     | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-spec`                                                                                            | `depends-on` | outbound  |

### useAnnotations {#useannotations}

**ID**: `application.applicationservice.use-annotations`

**Type**: `applicationservice`

React Query hooks for annotation CRUD and replies, scoped to the checkout and, for annotations staged in a changeset, to that changeset (?changeset=): useChangesetAnnotations lists what a changeset stages; useLiveAnnotationUpdates invalidates on the server's annotation broadcasts so comments written elsewhere show without a reload.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `api.operation.get-api-projects-project-checkouts-checkout-annotations-annotation-id-replies`                                        | `references` | inbound   |
| inter-layer | `api.operation.get-api-projects-project-checkouts-checkout-annotations`                                                              | `references` | inbound   |
| inter-layer | `api.operation.post-api-projects-project-checkouts-checkout-annotations-annotation-id-replies`                                       | `references` | inbound   |
| inter-layer | `api.operation.post-api-projects-project-checkouts-checkout-annotations`                                                             | `references` | inbound   |
| inter-layer | `business.businessservice.model-annotation`                                                                                          | `realizes`   | outbound  |
| inter-layer | `product.softwarecapability.model-annotation`                                                                                        | `realizes`   | outbound  |
| inter-layer | `navigation.flowstep.inspector-reading-step`                                                                                         | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.annotations-mutations-invalidate-refetch-create-adds-an-annotation-and-the-element-list-refetches-2bad9889`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.annotations-mutations-invalidate-refetch-delete-removes-an-annotation-and-the-list-refetches-cdc2828e`       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.annotations-mutations-invalidate-refetch-patch-updates-content-resolved-and-the-list-reflects-it-accf90b4`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-annotations-get-filtered-by-element-id-is-disabled-no-request-when-element-id-is-null`                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-annotations-get-filtered-by-element-id-returns-only-annotations-for-the-requested-element`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-annotation-updates-ignores-an-annotation-event-stamped-for-another-checkout`                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-annotation-updates-ignores-unrelated-messages-and-stops-listening-on-unmount`                       | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-annotation-updates-keeps-a-deleted-comments-replies-while-a-thread-still-observes-them-no-870becd7` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-annotation-updates-refetches-every-element-list-when-a-comment-is-updated-no-element-id`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-annotation-updates-refetches-every-list-then-drops-the-unobserved-replies-when-a-comment-28fe9e50`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-annotation-updates-refetches-the-element-list-when-a-comment-is-added`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-annotation-updates-refetches-the-replies-when-a-reply-is-added`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-annotation-updates-the-checkouts-annotations-project-checkout-prefix-matches-its-element-1e6ca0e7`  | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                               | `covers`     | inbound   |
| intra-layer | `application.applicationservice.generated-api-client`                                                                                | `depends-on` | outbound  |

### useC4Model {#usec4model}

**ID**: `application.applicationservice.use-c4model`

**Type**: `applicationservice`

data/c4/useC4Model.ts: the loaded model as a C4 model, built once per /api/model payload and spec catalog and shared by the Architecture canvas, the nav tree and DrBot's context; useC4Overlay, a changeset's C4 Diff (the model with the changeset applied or reverted, rebuilt as a C4 model and diffed against the base), cached per payload and changeset revision; and useC4Layout, one view laid out through a React Query keyed on the view's content and overlay.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                      | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `business.businessobject.changeset`                                                                                                  | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-diff`                                                                                                    | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-model`                                                                                                   | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-plan-comparison`                                                                                         | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.c4-view`                                                                                                    | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.changeset-detail`                                                                                           | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                          | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-architecture-diagrams`                                                                                           | `realizes`   | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                          | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.architecture-entry-step`                                                                                        | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.architecture-canvas-opens-on-the-system-context-the-system-as-one-box-with-who-and-what-is-around-it`        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.c4-changeset-overlay-applied-changeset-shown-reverted-opens-no-model-view-link-from-a-box-whose-c399f26f`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.comparison-model-the-model-a-comparison-is-drawn-on-applies-a-staged-plan-then-lays-a-staged-as-c4277a89`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.comparison-model-the-model-a-comparison-is-drawn-on-leaves-an-applied-plan-and-an-applied-as-built-886c406f` | `tests`      | inbound   |
| intra-layer | `application.applicationservice.c4-changeset-diff`                                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.c4-diagram-layout`                                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.c4-model-transform`                                                                                  | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.c4-plan-comparison`                                                                                  | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.c4-view-scoping`                                                                                     | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.changeset-model-overlay`                                                                             | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.mapped-graph-client`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.plan-verification`                                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-model`                                                                                           | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-spec`                                                                                            | `depends-on` | outbound  |

### useChangesetReview {#usechangesetreview}

**ID**: `application.applicationservice.use-changeset-review`

**Type**: `applicationservice`

Per-change verdicts (keep, drop, ask) through PUT /api/changesets/:id/review, optimistic and queued per changeset; falls back to the local review store on an older dr CLI.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                            | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------ | ------------ | --------- |
| inter-layer | `api.operation.put-api-projects-project-checkouts-checkout-changesets-changeset-id-review` | `references` | inbound   |
| inter-layer | `business.businessobject.changeset`                                                        | `accesses`   | outbound  |
| inter-layer | `business.businessservice.changeset-review`                                                | `realizes`   | outbound  |
| inter-layer | `product.feature.per-change-review`                                                        | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.each-review-change-reads-on-its-own`                               | `satisfies`  | outbound  |
| inter-layer | `navigation.flowstep.change-review-step`                                                   | `uses`       | inbound   |
| intra-layer | `application.applicationfunction.local-review-store`                                       | `realizes`   | inbound   |
| intra-layer | `application.applicationservice.changeset-review-model`                                    | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.generated-api-client`                                      | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.node-type-label`                                           | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-model`                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-type-name`                                             | `depends-on` | outbound  |

### useChangesets {#usechangesets}

**ID**: `application.applicationservice.use-changesets`

**Type**: `applicationservice`

React Query hooks over GET /api/changesets and /api/changesets/:id (with each changeset's purpose, allowed actions and base drift, validated; the plan a verification record verifies and, in the detail, what its extraction read; for a staged changeset, the stillWriting string with the time it was read), Apply (commit) and Discard with their refusal messages, including the 409 for a verification record; toActionResult validates the commit result's drift; useDriftBasePages reads the pages of base changes after the first on request (driftOffset, driftLimit); useRefreshChangeset reads one changeset's detail again (Check again, and as Apply opens); useLiveChangesetUpdates refetches on changesets.updated, which the server also sends after a model reload, so drift stays current.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                           | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-projects-project-checkouts-checkout-changesets`                                                    | `references` | inbound   |
| inter-layer | `api.operation.post-api-projects-project-checkouts-checkout-changesets-changeset-id-commit`                               | `references` | inbound   |
| inter-layer | `api.operation.post-api-projects-project-checkouts-checkout-changesets-changeset-id-discard`                              | `references` | inbound   |
| inter-layer | `data-model.objectschema.changeset-action-result`                                                                         | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.changeset-summary`                                                                               | `accesses`   | outbound  |
| inter-layer | `data-model.objectschema.plan-verification`                                                                               | `accesses`   | outbound  |
| inter-layer | `business.businessservice.changeset-review`                                                                               | `realizes`   | outbound  |
| inter-layer | `motivation.requirement.writing-in-progress-shows-before-apply`                                                           | `satisfies`  | outbound  |
| inter-layer | `business.businessprocess.changeset-review-flow`                                                                          | `serves`     | outbound  |
| inter-layer | `ux.view.changesets-view`                                                                                                 | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.changeset-inbox-step`                                                                                | `uses`       | inbound   |
| inter-layer | `navigation.flowstep.cli-link-step`                                                                                       | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.a-page-load-asks-for-projects-checkouts-and-changesets-once-however-many-components-read-them`    | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-action-error-message-falls-back-to-the-raw-body-then-the-error-message`                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.changeset-action-error-message-returns-the-servers-error-message`                                 | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-changesets-maps-the-api-changesets-fixture-lists-changeset-summaries-newest-first`            | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-changeset-updates-refetches-the-changesets-when-the-server-announces-a-changeset-change` | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                    | `covers`     | inbound   |
| intra-layer | `application.applicationservice.changeset-drift`                                                                          | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.changeset-purpose`                                                                        | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.changeset-review-model`                                                                   | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.checkout-scope`                                                                           | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.generated-api-client`                                                                     | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.web-socket-client`                                                                        | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-tier1`                                                                                | `depends-on` | inbound   |

### useCliVersion {#usecliversion}

**ID**: `application.applicationservice.use-cli-version`

**Type**: `applicationservice`

React Query hook over GET /health: `\{ version, state \}`, the dr CLI version serving the viewer when /health sends one as cliVersion (else undefined, so the status bar shows —) and the read's load state, so the status bar says `cli …` until /health answers (#636). Never /health's version, which is the API's own (0.1.0). Pure helpers specVersionOf (spec manifest) and cliVersionOf live beside it in data/serverVersions.ts.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `testing.testcasesketch.server-versions-never-takes-healths-api-version-for-the-clis` | `tests`      | inbound   |
| intra-layer | `application.applicationservice.generated-api-client`                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.load-state`                                           | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-spec`                                             | `depends-on` | inbound   |

### useEdgeInteraction {#useedgeinteraction}

**ID**: `application.applicationservice.use-edge-interaction`

**Type**: `applicationservice`

Edge hover and selection state local to the canvas, kept out of the store and the edges memo so hovering never re-runs the layout.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                            | Predicate  | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| inter-layer | `ux.view.model-view`                                                                                                       | `serves`   | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                                      | `serves`   | outbound  |
| inter-layer | `testing.testcasesketch.use-edge-interaction-edge-selection-props-mirrors-ui-store-selected-edge-id-and-wraps-select-edge` | `tests`    | inbound   |
| intra-layer | `application.applicationfunction.ui-store`                                                                                 | `realizes` | inbound   |

### useHoverDwell {#usehoverdwell}

**ID**: `application.applicationservice.use-hover-dwell`

**Type**: `applicationservice`

Fires after the pointer dwells on a target (3s for edge predicate tooltips).

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                          | Predicate | Direction |
| ----------- | -------------------------------------------------------------------------------------------------------- | --------- | --------- |
| inter-layer | `ux.view.model-view`                                                                                     | `serves`  | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                    | `serves`  | outbound  |
| inter-layer | `testing.testcasesketch.use-hover-dwell-clears-on-leave-and-moving-to-another-id-restarts-the-wait`      | `tests`   | inbound   |
| inter-layer | `testing.testcasesketch.use-hover-dwell-reports-an-id-only-after-it-has-been-hovered-for-the-full-delay` | `tests`   | inbound   |

### useModel {#usemodel}

**ID**: `application.applicationservice.use-model`

**Type**: `applicationservice`

React Query hook over GET /api/model, deriving the model graph index; useLiveModelUpdates refetches model and changesets on the server's model.updated broadcast.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                              | Predicate    | Direction |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-projects-project-checkouts-checkout-model`                                                            | `references` | inbound   |
| inter-layer | `data-model.objectschema.plan-verification`                                                                                  | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                  | `realizes`   | outbound  |
| inter-layer | `business.businessprocess.changeset-review-flow`                                                                             | `serves`     | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                  | `serves`     | outbound  |
| inter-layer | `ux.view.inspector-drawer`                                                                                                   | `serves`     | outbound  |
| inter-layer | `ux.view.topbar-search`                                                                                                      | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.cli-link-step`                                                                                          | `uses`       | inbound   |
| inter-layer | `navigation.flowstep.model-entry-step`                                                                                       | `uses`       | inbound   |
| inter-layer | `navigation.flowstep.post-auth-model-entry-step`                                                                             | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.use-changeset-detail-hook-is-disabled-no-fetch-until-an-id-is-provided`                              | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-changeset-detail-hook-maps-stats-change-rows-when-an-id-is-provided`                             | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-live-model-updates-refetches-the-model-and-changesets-when-the-server-announces-a-model-change`  | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-model-maps-the-api-model-fixture-exposes-raw-nodes-links-and-derives-per-layer-counts-rel-count` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-replies-lazy-does-not-fetch-on-initial-render-when-disabled`                                     | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-replies-lazy-fetches-replies-when-enabled`                                                       | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                       | `covers`     | inbound   |
| intra-layer | `application.applicationservice.changeset-impact-analysis`                                                                   | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.changeset-model-overlay`                                                                     | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.chat-context-builder`                                                                        | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.layered-reach`                                                                               | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.neighborhood-graph`                                                                          | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.page-data-builder`                                                                           | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.relationship-derivation`                                                                     | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.search-index`                                                                                | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-c4model`                                                                                 | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-changeset-review`                                                                        | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.checkout-scope`                                                                              | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.generated-api-client`                                                                        | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.model-graph-transform`                                                                       | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.web-socket-client`                                                                           | `depends-on` | outbound  |

### Use Projects {#use-projects}

**ID**: `application.applicationservice.use-projects`

**Type**: `applicationservice`

data/useProjects.ts: React Query hooks over GET /api/projects and GET /api/projects/\{project\}/checkouts (validated, unknown fields dropped) for the checkout picker and switcher.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                   | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-projects-project-checkouts`                                                | `references` | inbound   |
| inter-layer | `api.operation.get-api-projects`                                                                  | `references` | inbound   |
| inter-layer | `ux.view.checkout-picker-view`                                                                    | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.checkout-switch-step`                                                        | `uses`       | inbound   |
| inter-layer | `navigation.flowstep.picker-entry-step`                                                           | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.to-projects-finds-the-farms-only-present-checkout`                        | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-projects-keeps-well-formed-projects-and-checkouts-main-checkout-first` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.to-projects-reads-a-server-without-the-project-routes-as-unsupported`     | `tests`      | inbound   |
| intra-layer | `application.applicationservice.generated-api-client`                                             | `depends-on` | outbound  |

### useSpec {#usespec}

**ID**: `application.applicationservice.use-spec`

**Type**: `applicationservice`

React Query hook over GET /api/spec: per-layer node schemas and relationship schemas, with the layer order derived from them. Its version is the spec version from the manifest schema's specVersion (a layer schema's as fallback), not the response's own version field (the API's 0.1.0); empty when the server sends none.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `business.businessservice.schema-exploration`                                                                                         | `realizes`   | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                           | `serves`     | outbound  |
| inter-layer | `ux.view.inspector-drawer`                                                                                                            | `serves`     | outbound  |
| inter-layer | `ux.view.model-view`                                                                                                                  | `serves`     | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                                                 | `serves`     | outbound  |
| inter-layer | `ux.view.topbar-search`                                                                                                               | `serves`     | outbound  |
| inter-layer | `navigation.flowstep.model-entry-step`                                                                                                | `uses`       | inbound   |
| inter-layer | `navigation.flowstep.post-auth-model-entry-step`                                                                                      | `uses`       | inbound   |
| inter-layer | `navigation.flowstep.schema-lookup-step`                                                                                              | `uses`       | inbound   |
| inter-layer | `testing.testcasesketch.server-versions-reads-the-spec-version-from-the-spec-manifest-not-the-responses-version`                      | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-spec-maps-the-api-spec-fixture-derives-per-layer-node-type-info-from-node-schemas-keys-plus-the-f2c5a9ff` | `tests`      | inbound   |
| inter-layer | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                                | `covers`     | inbound   |
| intra-layer | `application.applicationservice.nav-tree-groups`                                                                                      | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.node-type-label`                                                                                      | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.search-index`                                                                                         | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.type-bands`                                                                                           | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.use-c4model`                                                                                          | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.generated-api-client`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.layer-domain-palette`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.spec-graph-transform`                                                                                 | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-cli-version`                                                                                      | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-type-name`                                                                                        | `depends-on` | inbound   |

### useTier1 {#usetier1}

**ID**: `application.applicationservice.use-tier1`

**Type**: `applicationservice`

React Query hook over GET /api/tier1; treats 404/405/501 or a non-Tier1Status body as unavailable and asks again on inbox mount, changesets.updated and window focus, and every few seconds while Tier 1 is warming so the fill's progress moves without a reload.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                           | Predicate    | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `api.operation.get-api-projects-project-checkouts-checkout-tier1`                                         | `references` | inbound   |
| inter-layer | `product.feature.tier1-mode-and-routing`                                                                  | `realizes`   | outbound  |
| inter-layer | `product.feature.tier1-spend-panel`                                                                       | `realizes`   | outbound  |
| inter-layer | `product.feature.tier1-warming-progress`                                                                  | `realizes`   | outbound  |
| inter-layer | `testing.testcasesketch.is-tier1unavailable-treats-a-missing-route-or-a-non-json-body-as-an-older-server` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.is-tier1unavailable-treats-anything-else-as-an-error-worth-showing`               | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.tier1panel-warming-refetches-while-warming-and-stops-once-tier-1-is-on`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.warming-polls-only-while-warming`                                                 | `tests`      | inbound   |
| intra-layer | `application.applicationservice.change-origin-helpers`                                                    | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.checkout-scope`                                                           | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.generated-api-client`                                                     | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-changesets`                                                           | `depends-on` | outbound  |

### useTypeName {#usetypename}

**ID**: `application.applicationservice.use-type-name`

**Type**: `applicationservice`

data/useTypeName.ts: a node type's full singular display name from the live spec ("Application Service"), for views that name one element's type beside its layer: review rows and link ends (through the review model's typeNameOf), the change inspector's band, related rows and neighbourhood, and the Impact matches and focus line. Before the spec loads, the type id split into words stands in.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                       | Predicate    | Direction |
| ----------- | ----------------------------------------------------- | ------------ | --------- |
| inter-layer | `business.businessprocess.changeset-review-flow`      | `serves`     | outbound  |
| intra-layer | `application.applicationservice.use-changeset-review` | `depends-on` | inbound   |
| intra-layer | `application.applicationservice.node-type-label`      | `depends-on` | outbound  |
| intra-layer | `application.applicationservice.use-spec`             | `depends-on` | outbound  |

### useViewportHistory {#useviewporthistory}

**ID**: `application.applicationservice.use-viewport-history`

**Type**: `applicationservice`

Records the graph viewport on dwell and navigate, and restores it from ?vp= (reload, deep link) or silently on back/forward.

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                   | Predicate    | Direction |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.graph-move`                                                                                              | `accesses`   | outbound  |
| inter-layer | `motivation.requirement.back-and-forward-replay-graph-moves`                                                                      | `satisfies`  | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                       | `serves`     | outbound  |
| inter-layer | `ux.view.model-view`                                                                                                              | `serves`     | outbound  |
| inter-layer | `ux.view.schema-view`                                                                                                             | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.url-routing-graph-viewport-history-changing-the-layout-replaces-vp-with-the-new-layouts-own-the-c9bc92b5` | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-viewport-history-applies-a-viewport-set-from-outside-silently-once`                                   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-viewport-history-ignores-a-viewport-scoped-to-another-canvas-and-offers-a-matching-one-as-e3fb6443`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-viewport-history-records-a-dwell-rounded-and-scoped-to-the-canvas-without-applying-it-back`           | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.use-viewport-history-records-every-canvas-move-the-mount-fit-included-with-its-cause`                     | `tests`      | inbound   |
| intra-layer | `application.applicationfunction.ui-store`                                                                                        | `realizes`   | inbound   |
| intra-layer | `application.applicationservice.graph-viewport-key`                                                                               | `depends-on` | outbound  |

### Verdict Styles {#verdict-styles}

**ID**: `application.applicationservice.verdict-styles`

**Type**: `applicationservice`

ui/verdictStyles.ts: the plan-vs-as-built verdict marks (glyph, colour token, outline and arrow dash per verdict: built, probable, divergent, missing, unverifiable, unplanned).

#### Attributes

| Name        | Value       |
| ----------- | ----------- |
| serviceType | synchronous |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate    | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- |
| inter-layer | `data-model.objectschema.plan-verification`                                                                                           | `accesses`   | outbound  |
| inter-layer | `business.businessservice.architecture-model-visualization`                                                                           | `realizes`   | outbound  |
| inter-layer | `product.feature.c4-plan-vs-as-built`                                                                                                 | `realizes`   | outbound  |
| inter-layer | `ux.view.architecture-view`                                                                                                           | `serves`     | outbound  |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-folds-an-element-onto-the-box-it-is-folded-onto-and-says-so-when-b4d91774`   | `tests`      | inbound   |
| inter-layer | `testing.testcasesketch.compare-c4-plan-verdicts-per-box-gives-each-box-the-worst-verdict-behind-it-and-rolls-it-up-to-each-314607f2` | `tests`      | inbound   |
| intra-layer | `application.applicationservice.c4-diagram-marks`                                                                                     | `depends-on` | inbound   |

### WebSocket Client {#websocket-client}

**ID**: `application.applicationservice.web-socket-client`

**Type**: `applicationservice`

Manages the persistent WebSocket connection to the DR CLI's central process (/ws); handles reconnection, the per-checkout feed subscription (subscribe / unsubscribe frames, resent after a reconnect), filtering of events stamped for another checkout, and JSON-RPC message dispatch

#### Attributes

| Name        | Value        |
| ----------- | ------------ |
| serviceType | event-driven |

#### Relationships

| Type        | Related Element                                                                                                                       | Predicate     | Direction |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------- | --------- |
| inter-layer | `api.operation.get-ws`                                                                                                                | `references`  | inbound   |
| inter-layer | `apm.metricinstrument.web-socket-reconnection-attempt-counter`                                                                        | `monitors`    | inbound   |
| inter-layer | `data-model.objectschema.web-socket-event-map`                                                                                        | `accesses`    | outbound  |
| inter-layer | `data-model.objectschema.web-socket-message`                                                                                          | `accesses`    | outbound  |
| inter-layer | `motivation.requirement.keep-checkouts-apart-in-one-browser`                                                                          | `satisfies`   | outbound  |
| inter-layer | `business.businessprocess.real-time-model-synchronization`                                                                            | `serves`      | outbound  |
| inter-layer | `testing.testcasesketch.status-bar-a-commit-started-elsewhere-628-shows-the-progress-the-cli-or-dr-bot-reports-for-a-commit-cfa0a99f` | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-live-changeset-updates-refetches-the-changesets-when-the-server-announces-a-changeset-change`             | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.use-live-model-updates-refetches-the-model-and-changesets-when-the-server-announces-a-model-change`           | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-a-new-token-after-a-rest-fallback-tries-the-websocket-again-with-the-new-token`              | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-a-server-error-frame-is-not-a-transport-error-emits-the-servers-type-error-as-389c934a`      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-auth-via-sec-web-socket-protocol-passes-no-subprotocol-when-no-token-is-set`                 | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-auth-via-sec-web-socket-protocol-passes-token-actual-token-as-the-web-socket-08da44fa`       | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-disconnect-clears-a-pending-reconnect-timer-so-no-socket-is-created-later`                   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-disconnect-detaches-all-handlers-and-closes-the-socket`                                      | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-json-rpc-double-emit-guard-the-regression-dispatches-a-json-rpc-frame-no-type-to-d0e7c24f`   | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-json-rpc-double-emit-guard-the-regression-dispatches-a-json-rpc-notification-no-2d3d6032`    | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-orphan-guard-strict-mode-double-invoke-returns-early-without-a-new-socket-when-fea4196d`     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-orphan-guard-strict-mode-double-invoke-tears-down-a-prior-non-open-socket-when-f01e6a58`     | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-reconnect-backoff-does-not-reconnect-after-an-intentional-disconnect`                        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-reconnect-backoff-schedules-a-reconnect-with-exponential-backoff-on-an-unexpected-f3243b34`  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-the-checkout-feed-dr-serve-drops-an-event-stamped-for-another-checkout-and-passes-614bcd3e`  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-the-checkout-feed-dr-serve-subscribes-again-after-a-reconnect`                               | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-the-checkout-feed-dr-serve-subscribes-to-the-checkout-shown-on-open-and-moves-the-b82de064`  | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-typed-app-frames-does-not-fire-a-model-listener-for-a-json-rpc-frame`                        | `tests`       | inbound   |
| inter-layer | `testing.testcasesketch.websocket-client-typed-app-frames-fires-both-the-typed-listener-and-the-generic-message-listener-39526ac2`    | `tests`       | inbound   |
| inter-layer | `testing.testcoveragetarget.cross-component-integration-test-coverage`                                                                | `covers`      | inbound   |
| intra-layer | `application.applicationfunction.checkout-feed-subscription`                                                                          | `realizes`    | inbound   |
| intra-layer | `application.applicationfunction.connection-store`                                                                                    | `realizes`    | inbound   |
| intra-layer | `application.applicationinterface.dr-cli-web-socket-interface`                                                                        | `assigned-to` | inbound   |
| intra-layer | `application.applicationservice.commit-progress`                                                                                      | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.json-rpc-handler`                                                                                     | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-changesets`                                                                                       | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.use-model`                                                                                            | `depends-on`  | inbound   |
| intra-layer | `application.applicationservice.error-tracker`                                                                                        | `depends-on`  | outbound  |

### Feed Subscription {#feed-subscription}

**ID**: `application.message.feed-subscription`

**Type**: `message`

\{action: subscribe \| unsubscribe, project, checkout\}: the websocket frame that adds or removes the socket's subscription to one checkout's feed on the central process. The client sends subscribe for the shown checkout on connect and on every switch (unsubscribe for the one left) and again after a reconnect.

#### Attributes

| Name        | Value   |
| ----------- | ------- |
| messageType | command |

#### Relationships

| Type        | Related Element                                              | Predicate  | Direction |
| ----------- | ------------------------------------------------------------ | ---------- | --------- |
| intra-layer | `application.applicationfunction.checkout-feed-subscription` | `triggers` | inbound   |

---

Generated: 2026-12-07T20:34:23.676Z | Model Version: 0.1.0
