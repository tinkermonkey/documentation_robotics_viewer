/**
 * DeploymentCanvas — the Architecture view's Deployment level: the model as a
 * C4 Deployment diagram, one environment at a time.
 *
 * The reading is the dr CLI's `c4-deployment` spec mapping (`useDeploymentModel`);
 * the viewer holds no deployment rule. This component picks the environment (an
 * environment selector in the header; `uiStore.c4Scope`, the URL's `?scope=`,
 * the first by default, Unassigned last), draws it (`DeploymentDiagram`) and
 * says what the diagram leaves out: the containers deployed nowhere, and what
 * the mapping left open (`issues`). A details drawer shows the selected box:
 * what it is, the model elements behind it, what runs in it or what it is an
 * instance of, and its arrows.
 *
 * A CLI released before the mapping answers 404: the page says so, plainly, and
 * names the other diagrams. It is never an error state.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Button,
  DetailDrawer,
  PageHeader,
  Select,
} from "@tinkermonkey/heimdall-ui";

const SelectItem = Select.Item;
import { useUiStore } from "./uiStore";
import { layerLabel } from "./domain";
import { useChatAnchor } from "./chatAnchor";
import { MarkdownText } from "./MarkdownText";
import { ArchitectureLevelControl } from "./ArchitectureLevelControl";
import { ExportMenu, FORMATS, imageFile, textFile } from "./C4ExportMenu";
import { DeploymentDiagram } from "./DeploymentDiagram";
import { useViewportHistory } from "./useViewportHistory";
import { c4CanvasKey } from "./graphViewport";
import { useModel } from "../data/useModel";
import { useSpec } from "../data/useSpec";
import { specTypeLabel, withCount } from "../data/typeLabel";
import { LIGHT_PALETTE, svgSize } from "../data/c4/c4Export";
import {
  useDeploymentLayout,
  useDeploymentModel,
} from "../data/c4/useDeploymentModel";
import {
  DEPLOYMENT_KIND_LABELS,
  buildDeploymentView,
  environmentOf,
  isUnassignedEnvironment,
  type DeploymentView,
  type DeploymentViewItem,
} from "../data/c4/deploymentViews";
import {
  isEmptyDeployment,
  type DeploymentElement,
  type DeploymentModel,
} from "../data/c4/deploymentModel";
import {
  deploymentFileName,
  toDeploymentPlantUml,
  toDeploymentStructurizr,
  toDeploymentSvg,
} from "../data/c4/deploymentExport";
import type { ArchitectureLevel } from "../data/c4/c4Level";

const DRAWER_WIDTH = 340;
/** Names listed in the "not deployed" line before the rest are counted. */
const NOT_DEPLOYED_NAMES = 6;

function Message({
  children,
  testId,
}: {
  children: React.ReactNode;
  testId?: string;
}) {
  return (
    <div className="c4-message" role="status" data-testid={testId}>
      {children}
    </div>
  );
}

/** A source element's attribute as text (a node's type, its replicas), or undefined. */
const attr = (
  attributes: Record<string, unknown> | undefined,
  key: string,
): string | undefined => {
  const value = attributes?.[key];
  return typeof value === "string" || typeof value === "number"
    ? String(value).replace(/-/g, " ")
    : undefined;
};

function DeploymentDetails({
  item,
  environment,
  view,
  model,
  onSelect,
  onClose,
}: {
  /** The box, or null for the environment itself. */
  item: DeploymentViewItem | null;
  environment: DeploymentElement;
  view: DeploymentView;
  model: DeploymentModel;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  const navigateToElement = useUiStore((s) => s.navigateToElement);
  const { derived: spec } = useSpec();
  const { derived: live } = useModel();
  const inModel = useMemo(
    () => new Map(live.nodes.map((n) => [n.id, n])),
    [live.nodes],
  );
  const element = item?.element ?? environment;
  const id = element.id;
  const typeName = (layerId: string, typeId: string) =>
    specTypeLabel(spec.byLayer[layerId], layerId, typeId);

  const drawn = new Map(view.items.map((i) => [i.id, i]));
  const nameOf = (x: string) => model.byId.get(x)?.name ?? x;
  const children = (model.childrenOf.get(id) ?? [])
    .map((c) => drawn.get(c))
    .filter((c): c is DeploymentViewItem => !!c);
  const instances = children.filter(
    (c) => c.element.kind === "container-instance",
  );
  const nested = children.filter(
    (c) => c.element.kind !== "container-instance",
  );
  const outgoing = view.arrows.filter((a) => a.sourceId === id);
  const incoming = view.arrows.filter((a) => a.targetId === id);
  const container = element.instanceOf
    ? model.byId.get(element.instanceOf)
    : undefined;
  const siblings = container
    ? model.elements
        .filter((e) => e.instanceOf === container.id && e.id !== id)
        .sort((a, b) =>
          nameOf(a.parentId ?? "").localeCompare(nameOf(b.parentId ?? "")),
        )
    : [];
  const folded = Object.entries(element.folded)
    .map(([type, count]) => {
      const dot = type.indexOf(".");
      const layerId = type.slice(0, dot);
      return {
        type,
        count,
        label: typeName(layerId, type.slice(dot + 1)).plural,
        layer: layerLabel(layerId),
      };
    })
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  // A node's type and replicas stay on its source element, not in the mapped graph.
  const source = element.sources[0]
    ? inModel.get(element.sources[0].id)
    : undefined;
  const facts: [string, string][] = [];
  if (
    element.kind === "deployment-node" ||
    element.kind === "infrastructure-node"
  ) {
    const type =
      attr(source?.attributes, "nodeType") ??
      attr(source?.attributes, "deviceType") ??
      attr(source?.attributes, "softwareType");
    const replicas = attr(source?.attributes, "instanceCount");
    if (type) facts.push(["Type", type]);
    if (replicas) facts.push(["Replicas", replicas]);
  }

  return (
    <div className="c4-details" data-testid="deployment-details">
      <div className="c4-details__head">
        <div>
          <div className="c4-details__eyebrow">
            {DEPLOYMENT_KIND_LABELS[element.kind]}
          </div>
          <h2 className="c4-details__name">{element.name}</h2>
          {element.technology && (
            <div className="c4-details__tech">{element.technology}</div>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          aria-label="Close details"
          data-testid="deployment-details-close"
        >
          Close
        </Button>
      </div>

      {element.description && (
        <MarkdownText
          text={element.description}
          className="drv-markdown--compact"
        />
      )}

      {facts.length > 0 && (
        <dl
          className="c4-details__facts"
          data-testid="deployment-details-facts"
        >
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="c4-details__muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {container && (
        <section aria-label="Instance of">
          <h3 className="c4-details__section">Instance of</h3>
          <p
            className="c4-details__muted"
            data-testid="deployment-details-container"
          >
            {container.name} · {container.instanceCount}{" "}
            {container.instanceCount === 1 ? "instance" : "instances"}
          </p>
          {siblings.length > 0 && (
            <ul className="c4-details__list">
              {siblings.map((s) => {
                const here = drawn.has(s.id);
                return (
                  <li key={s.id} data-testid="deployment-details-sibling">
                    {here ? (
                      <button
                        type="button"
                        className="drv-linkbtn"
                        onClick={() => onSelect(s.id)}
                      >
                        {nameOf(s.parentId ?? "")}
                      </button>
                    ) : (
                      <span>{nameOf(s.parentId ?? "")}</span>
                    )}
                    {!here && (
                      <span className="c4-details__muted">
                        another environment
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}

      {instances.length > 0 && (
        <section aria-label="Running here">
          <h3 className="c4-details__section">Running here</h3>
          <ul className="c4-details__list">
            {instances.map((c) => (
              <li key={c.id} data-testid="deployment-details-instance">
                <button
                  type="button"
                  className="drv-linkbtn"
                  onClick={() => onSelect(c.id)}
                >
                  {c.element.name}
                </button>
                {c.element.technology && (
                  <span className="c4-details__muted">
                    {c.element.technology}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {nested.length > 0 && (
        <section aria-label="Inside it">
          <h3 className="c4-details__section">Inside it</h3>
          <ul className="c4-details__list">
            {nested.map((c) => (
              <li key={c.id} data-testid="deployment-details-nested">
                <button
                  type="button"
                  className="drv-linkbtn"
                  onClick={() => onSelect(c.id)}
                >
                  {c.element.name}
                </button>
                <span className="c4-details__muted">
                  {DEPLOYMENT_KIND_LABELS[c.element.kind]}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-label="Model elements">
        <h3 className="c4-details__section">Model elements</h3>
        {element.sources.length === 0 ? (
          <p className="c4-details__muted">
            {element.kind === "deployment-environment"
              ? isUnassignedEnvironment(element)
                ? "A stand-in for the nodes that name no environment: the model has no element for it."
                : "Not a model element: it stands for an environment value that the nodes below it name."
              : "A stand-in: the model has no element for it."}
          </p>
        ) : (
          <ul className="c4-details__list">
            {element.sources.map((s) => (
              <li key={s.id}>
                {!inModel.has(s.id) ? (
                  <span>{s.name}</span>
                ) : (
                  <button
                    type="button"
                    className="drv-linkbtn"
                    onClick={() => navigateToElement(s.id, s.layerId)}
                    title={`Open ${s.ref} in the Model view`}
                    data-testid="deployment-source-link"
                  >
                    {s.name}
                  </button>
                )}
                <span className="c4-details__muted">
                  {layerLabel(s.layerId)} ·{" "}
                  {typeName(s.layerId, s.type).singular}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {(outgoing.length > 0 || incoming.length > 0) && (
        <section aria-label="Arrows on this diagram">
          <h3 className="c4-details__section">On this diagram</h3>
          <ul className="c4-details__list">
            {outgoing.map((a) => (
              <li key={a.id}>
                <span className="c4-details__muted">
                  {a.relation === "connects"
                    ? "connects with"
                    : `${a.labels.join(", ")} →`}
                </span>
                <button
                  type="button"
                  className="drv-linkbtn"
                  onClick={() => onSelect(a.targetId)}
                >
                  {nameOf(a.targetId)}
                  {a.relation === "uses" && model.byId.get(a.targetId)?.parentId
                    ? ` on ${nameOf(model.byId.get(a.targetId)!.parentId!)}`
                    : ""}
                </button>
              </li>
            ))}
            {incoming.map((a) => (
              <li key={a.id}>
                <span className="c4-details__muted">
                  {a.relation === "connects" ? "connects with" : "←"}
                </span>
                <button
                  type="button"
                  className="drv-linkbtn"
                  onClick={() => onSelect(a.sourceId)}
                >
                  {nameOf(a.sourceId)}
                  {a.relation === "uses" && model.byId.get(a.sourceId)?.parentId
                    ? ` on ${nameOf(model.byId.get(a.sourceId)!.parentId!)}`
                    : ""}
                </button>
                {a.relation === "uses" && (
                  <span className="c4-details__muted">
                    {a.labels.join(", ")}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {folded.length > 0 && (
        <section aria-label="Attached model elements">
          <h3 className="c4-details__section">Attached to it</h3>
          <ul className="c4-details__list">
            {folded.map((f) => (
              <li key={f.type}>
                <span>{withCount(f.label, f.count)}</span>
                <span className="c4-details__muted">{f.layer}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export function DeploymentCanvas() {
  const c4Scope = useUiStore((s) => s.c4Scope);
  const c4SelectedId = useUiStore((s) => s.c4SelectedId);
  const showC4 = useUiStore((s) => s.showC4);
  const selectC4 = useUiStore((s) => s.selectC4);
  const restoreC4 = useUiStore((s) => s.restoreC4);
  const clearC4Selection = useUiStore((s) => s.clearC4Selection);

  const { model, state } = useDeploymentModel();
  const view = useMemo(
    () => buildDeploymentView(model, c4Scope),
    [model, c4Scope],
  );
  const layout = useDeploymentLayout(view);
  // The viewport is in `?vp=`, scoped to this environment's diagram (#619).
  const diagramKey = c4CanvasKey({
    c4Level: "deployment",
    c4Scope: view?.environment.id ?? null,
    c4ChangesetId: null,
    c4BuiltId: null,
  });
  const viewportProps = useViewportHistory(diagramKey);

  const bodyRef = useRef<HTMLDivElement>(null);
  useChatAnchor(bodyRef);
  const [focusDiagram, setFocusDiagram] = useState(false);
  const diagramFocused = useCallback(() => setFocusDiagram(false), []);

  const ready =
    state === "ready" && !isEmptyDeployment(model) && !!view && !!layout;
  const selectedItem =
    view && c4SelectedId
      ? (view.items.find((i) => i.id === c4SelectedId) ?? null)
      : null;
  const selectedEnvironment = !!view && c4SelectedId === view.environment.id;

  // A link names a box (`?node=`): open the environment that holds it. A box this environment doesn't draw is let go.
  useEffect(() => {
    if (state !== "ready" || !view || !c4SelectedId) return;
    if (c4SelectedId === view.environment.id || selectedItem) return;
    // A link may name a model element by its UUID: read it as the mapped id it became.
    const env = environmentOf(model, model.elementOf.get(c4SelectedId) ?? c4SelectedId);
    if (env && env !== view.environment.id)
      restoreC4("deployment", env, c4SelectedId, undefined, undefined);
    else clearC4Selection();
  }, [
    state,
    view,
    model,
    c4SelectedId,
    selectedItem,
    restoreC4,
    clearC4Selection,
  ]);

  // A scope that names no environment (a stale link) reads as the first one: say so in the URL.
  useEffect(() => {
    if (ready && view && c4Scope !== view.environment.id)
      restoreC4("deployment", view.environment.id, c4SelectedId, undefined, undefined);
  }, [ready, view, c4Scope, c4SelectedId, restoreC4]);

  const setLevel = (level: ArchitectureLevel) => {
    if (level !== "deployment") showC4(level);
  };
  const setEnvironment = (id: string) => {
    if (view && id !== view.environment.id) showC4("deployment", id);
  };
  const select = (id: string | null) => selectC4(id);
  const selectInDetails = (id: string) => {
    setFocusDiagram(false);
    selectC4(id);
  };

  const { derived: raw } = useModel();
  const placed = raw.nodes.length - model.unplaced.total;
  const boxCount = view?.items.length ?? 0;
  const envOptions = model.environments;

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        background: "rgb(var(--canvas-bg))",
        borderTopLeftRadius: 8,
        overflow: "hidden",
      }}
      data-testid="canvas"
    >
      <PageHeader
        className="canvas-header"
        style={{ flex: "none", padding: "12px 22px 14px" }}
        eyebrow={<span>ARCHITECTURE · C4</span>}
        title="Deployment"
        idChip={view ? view.environment.name : undefined}
        actions={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {ready && (
              <span className="c4-count" data-testid="deployment-count">
                {boxCount} {boxCount === 1 ? "box" : "boxes"}
              </span>
            )}
            {envOptions.length > 1 && view && (
              <div style={{ width: 168 }}>
                <Select
                  value={view.environment.id}
                  onChange={setEnvironment}
                  ariaLabel="Deployment environment"
                  data-testid="deployment-environment"
                >
                  {envOptions.map((e) => (
                    <SelectItem
                      key={e.id}
                      value={e.id}
                      description={
                        isUnassignedEnvironment(e)
                          ? "nodes with no environment"
                          : undefined
                      }
                    >
                      {e.name}
                    </SelectItem>
                  ))}
                </Select>
              </div>
            )}
            <ArchitectureLevelControl level="deployment" onChange={setLevel} />
            <ExportMenu
              ready={ready}
              fileName={(format) => deploymentFileName(view!, format)}
              make={async (format, palette) => {
                const type = FORMATS.find((f) => f.id === format)!.type;
                if (format === "svg" || format === "png") {
                  const svg = toDeploymentSvg(view!, layout!, {
                    ...LIGHT_PALETTE,
                    ...palette,
                  });
                  return imageFile(format, svg, svgSize(layout!));
                }
                return textFile(
                  format === "plantuml"
                    ? toDeploymentPlantUml(view!)
                    : toDeploymentStructurizr(view!, model),
                  type,
                );
              }}
            />
          </div>
        }
      />

      <div
        ref={bodyRef}
        style={{ flex: 1, position: "relative", minHeight: 0 }}
        data-testid="c4-body"
      >
        {state === "unavailable" ? (
          <Message testId="deployment-unavailable">
            <span>
              This dr CLI can’t draw the Deployment diagram yet: it has no{" "}
              <code>c4-deployment</code> mapping (it is in the dr CLI releases
              after 0.12). The Context, Containers and Components diagrams are
              unaffected. Update the dr CLI to see this one.
            </span>
          </Message>
        ) : state === "error" ? (
          <Message testId="deployment-error">
            The model could not be loaded.
          </Message>
        ) : state === "loading" ? (
          <Message>Loading the model…</Message>
        ) : isEmptyDeployment(model) || !view || !layout ? (
          <Message testId="deployment-empty">
            Nothing in this model reads as a deployment yet. The diagram is
            built from technology nodes, devices and system software, and the
            application components they serve. Set a node’s{" "}
            <code>environment</code> to draw one diagram per environment.
          </Message>
        ) : (
          <DeploymentDiagram
            key={diagramKey}
            {...viewportProps}
            view={view}
            layout={layout}
            selectedId={
              selectedItem || selectedEnvironment ? c4SelectedId : null
            }
            onSelect={select}
            takeFocus={focusDiagram}
            onFocused={diagramFocused}
            fullscreenContainerRef={bodyRef}
          />
        )}
        <DetailDrawer
          open={ready && (!!selectedItem || selectedEnvironment)}
          width={DRAWER_WIDTH}
        >
          {ready && view && (selectedItem || selectedEnvironment) && (
            <DeploymentDetails
              item={selectedItem}
              environment={view.environment}
              view={view}
              model={model}
              onSelect={selectInDetails}
              onClose={() => select(null)}
            />
          )}
        </DetailDrawer>
      </div>

      {ready && view && (
        <div className="c4-footnote" data-testid="deployment-footnote">
          <span>
            {
              model.elements.filter(
                (e) =>
                  e.kind !== "deployment-environment" && e.kind !== "container",
              ).length
            }{" "}
            deployment boxes from {placed} of {raw.nodes.length} model elements
          </span>
          {model.unplaced.total > 0 && (
            <span>{model.unplaced.total} not on any diagram</span>
          )}
          {view.notDeployed.length > 0 && (
            <span data-testid="deployment-not-deployed">
              Not deployed anywhere ({view.notDeployed.length}):{" "}
              {view.notDeployed
                .slice(0, NOT_DEPLOYED_NAMES)
                .map((e) => e.name)
                .join(", ")}
              {view.notDeployed.length > NOT_DEPLOYED_NAMES
                ? `, and ${view.notDeployed.length - NOT_DEPLOYED_NAMES} more`
                : ""}
            </span>
          )}
          {model.issues.map((issue) => (
            <span key={issue} className="c4-footnote__issue">
              {issue}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default DeploymentCanvas;
