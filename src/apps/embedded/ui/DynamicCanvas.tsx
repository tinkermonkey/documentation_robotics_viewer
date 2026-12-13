/**
 * DynamicCanvas — the Architecture view's Dynamic level: the model as C4
 * Dynamic diagrams, one scenario (a navigation flow) at a time.
 *
 * The reading is the dr CLI's `c4-dynamic` spec mapping (`useDynamicModel`); the
 * viewer holds no Dynamic rule. This component picks the scenario (a selector in
 * the header; `uiStore.c4Scope`, the URL's `?scope=`, the first by default),
 * draws it (`DynamicDiagram`) and says what the mapping left open (`issues`, as
 * a notice above the diagram). A details drawer shows the selected participant
 * (what it is, the model elements behind it, its steps) or the selected step
 * (its whole text, the flow step behind it). A Steps list under the diagram is
 * the keyboard's way to every step.
 *
 * A CLI released before the mapping answers 404, a model with no navigation flow
 * has no scenario and a flow with no steps has nothing to draw: each says so in
 * the page, plainly. None is an error state.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, DetailDrawer, PageHeader, Select } from '@tinkermonkey/heimdall-ui';
import { useUiStore } from './uiStore';
import { layerLabel } from './domain';
import { useChatAnchor } from './chatAnchor';
import { MarkdownText } from './MarkdownText';
import { ArchitectureLevelControl } from './ArchitectureLevelControl';
import { DynamicDiagram } from './DynamicDiagram';
import { ExportMenu, FORMATS, imageFile, textFile } from './C4ExportMenu';
import { useViewportHistory } from './useViewportHistory';
import { c4CanvasKey } from './graphViewport';
import { useModel } from '../data/useModel';
import { useSpec } from '../data/useSpec';
import { specTypeLabel, withCount } from '../data/typeLabel';
import { buildModelIndex, dottedId } from '../data/modelGraph';
import { resolveC4Ref } from '../data/c4/c4Link';
import { useDynamicLayout, useDynamicModel } from '../data/c4/useDynamicModel';
import { buildDynamicView, stepCountLabel, type DynamicView } from '../data/c4/dynamicViews';
import { isEmptyDynamic, type DynamicModel, type DynamicStep } from '../data/c4/dynamicModel';
import { C4_KIND_LABELS } from '../data/c4/c4Layout';
import { svgSize } from '../data/c4/c4Export';
import { dynamicFileName, toDynamicPlantUml, toDynamicStructurizr, toDynamicSvg } from '../data/c4/dynamicExport';
import type { ArchitectureLevel } from '../data/c4/c4Level';

const SelectItem = Select.Item;

const DRAWER_WIDTH = 340;

function Message({ children, testId }: { children: React.ReactNode; testId?: string }) {
  return (
    <div className="c4-message" role="status" data-testid={testId}>
      {children}
    </div>
  );
}

/** What an interaction rule means, in words. An unknown rule is shown as the CLI names it. */
const RULE_WORDS: Record<string, string> = {
  'interaction.opens-view': 'A person opens a view',
  'interaction.calls-service': 'A call to a service',
};
const ruleWords = (rule: string | undefined): string | undefined => (rule ? (RULE_WORDS[rule] ?? rule) : undefined);

function DynamicDetails({
  selectedId,
  view,
  model,
  onSelect,
  onClose,
}: {
  selectedId: string;
  view: DynamicView;
  model: DynamicModel;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  const navigateToElement = useUiStore((s) => s.navigateToElement);
  const { derived: spec } = useSpec();
  const { derived: live } = useModel();
  const inModel = useMemo(() => new Map(live.nodes.map((n) => [n.id, n])), [live.nodes]);
  const byRef = useMemo(() => new Map(live.nodes.map((n) => [dottedId(n), n])), [live.nodes]);
  const typeName = (layerId: string, typeId: string) => specTypeLabel(spec.byLayer[layerId], layerId, typeId);
  const nameOf = (id: string) => model.c4.byId.get(id)?.name ?? id;

  const step = view.arrows.find((a) => a.id === selectedId);
  const participant = view.participants.find((p) => p.id === selectedId);

  if (step) {
    const behind = step.stepId ? byRef.get(step.stepId) : undefined;
    const how = ruleWords(step.rule);
    return (
      <div className="c4-details" data-testid="dynamic-details" data-kind="step">
        <div className="c4-details__head">
          <div>
            <div className="c4-details__eyebrow">
              Step {step.sequence} of {view.arrows.length}
            </div>
            <h2 className="c4-details__name">
              {nameOf(step.sourceId)} → {nameOf(step.targetId)}
            </h2>
            {how && <div className="c4-details__tech">{how}</div>}
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close details" data-testid="dynamic-details-close">
            Close
          </Button>
        </div>
        {step.label && <MarkdownText text={step.label} className="drv-markdown--compact" data-testid="dynamic-step-text" />}
        <section aria-label="Between">
          <h3 className="c4-details__section">Between</h3>
          <ul className="c4-details__list">
            {[step.sourceId, step.targetId].map((id, i) => (
              <li key={`${id}:${i}`}>
                <button type="button" className="drv-linkbtn" onClick={() => onSelect(id)} data-testid="dynamic-step-end">
                  {nameOf(id)}
                </button>
                <span className="c4-details__muted">{i === 0 ? 'from' : 'to'}</span>
              </li>
            ))}
          </ul>
        </section>
        {behind && (
          <section aria-label="Model element">
            <h3 className="c4-details__section">Model element</h3>
            <ul className="c4-details__list">
              <li>
                <button
                  type="button"
                  className="drv-linkbtn"
                  onClick={() => navigateToElement(behind.id, behind.layer_id)}
                  title={`Open ${step.stepId} in the Model view`}
                  data-testid="dynamic-step-source-link"
                >
                  {behind.name}
                </button>
                <span className="c4-details__muted">
                  {layerLabel(behind.layer_id)} · {typeName(behind.layer_id, behind.type).singular}
                </span>
              </li>
            </ul>
          </section>
        )}
      </div>
    );
  }
  if (!participant) return null;
  const { element } = participant;
  const mine = (a: DynamicStep) => a.sourceId === element.id || a.targetId === element.id;
  const steps = view.arrows.filter(mine);
  const folded = Object.entries(element.folded)
    .map(([type, count]) => {
      const dot = type.indexOf('.');
      const layerId = type.slice(0, dot);
      return { type, count, label: typeName(layerId, type.slice(dot + 1)).plural, layer: layerLabel(layerId) };
    })
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  return (
    <div className="c4-details" data-testid="dynamic-details" data-kind="participant">
      <div className="c4-details__head">
        <div>
          <div className="c4-details__eyebrow">{C4_KIND_LABELS[element.kind]}</div>
          <h2 className="c4-details__name">{element.name}</h2>
          {element.technology && <div className="c4-details__tech">{element.technology}</div>}
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close details" data-testid="dynamic-details-close">
          Close
        </Button>
      </div>
      {element.description && <MarkdownText text={element.description} className="drv-markdown--compact" />}

      <section aria-label="Steps here">
        <h3 className="c4-details__section">In this scenario</h3>
        {steps.length === 0 ? (
          <p className="c4-details__muted">No step starts or ends here.</p>
        ) : (
          <ul className="c4-details__list">
            {steps.map((a) => {
              const outgoing = a.sourceId === element.id;
              return (
                <li key={a.id} data-testid="dynamic-details-step">
                  <button type="button" className="drv-linkbtn" onClick={() => onSelect(a.id)} data-testid="dynamic-details-step-button">
                    {a.sequence}. {a.shortLabel || (outgoing ? 'to' : 'from')}
                  </button>
                  <span className="c4-details__muted">{outgoing ? `to ${nameOf(a.targetId)}` : `from ${nameOf(a.sourceId)}`}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-label="Model elements">
        <h3 className="c4-details__section">Model elements</h3>
        {element.sources.length === 0 ? (
          <p className="c4-details__muted">A stand-in: the model has no element for it.</p>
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
                    data-testid="dynamic-source-link"
                  >
                    {s.name}
                  </button>
                )}
                <span className="c4-details__muted">
                  {layerLabel(s.layerId)} · {typeName(s.layerId, s.type).singular}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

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

export function DynamicCanvas() {
  const c4Scope = useUiStore((s) => s.c4Scope);
  const c4SelectedId = useUiStore((s) => s.c4SelectedId);
  const showC4 = useUiStore((s) => s.showC4);
  const selectC4 = useUiStore((s) => s.selectC4);
  const restoreC4 = useUiStore((s) => s.restoreC4);
  const clearC4Selection = useUiStore((s) => s.clearC4Selection);
  const navigateToElement = useUiStore((s) => s.navigateToElement);

  const { model, state } = useDynamicModel();
  const { derived: raw } = useModel();
  const rawIndex = useMemo(() => buildModelIndex(raw), [raw]);
  const uuidOf = useCallback((id: string) => rawIndex.byEndpoint.get(id)?.id, [rawIndex]);
  const view = useMemo(() => buildDynamicView(model, c4Scope), [model, c4Scope]);
  const layout = useDynamicLayout(view);
  // The viewport is in `?vp=`, scoped to this scenario's diagram (#619).
  const diagramKey = c4CanvasKey({ c4Level: 'dynamic', c4Scope: view?.scenario.id ?? null, c4ChangesetId: null, c4BuiltId: null });
  const viewportProps = useViewportHistory(diagramKey);

  const bodyRef = useRef<HTMLDivElement>(null);
  useChatAnchor(bodyRef);
  const [focusDiagram, setFocusDiagram] = useState(false);
  const diagramFocused = useCallback(() => setFocusDiagram(false), []);

  const ready = state === 'ready' && !isEmptyDynamic(model) && !!view;
  const drawn = ready && !!layout && view.participants.length > 0;
  const selectedParticipant = view && c4SelectedId ? (view.participants.find((p) => p.id === c4SelectedId) ?? null) : null;
  const selectedStep = view && c4SelectedId ? (view.arrows.find((a) => a.id === c4SelectedId) ?? null) : null;
  const selected = selectedParticipant?.id ?? selectedStep?.id ?? null;

  // A link names a box (`?node=`, a model element's id or UUID): select the participant it is. Another is let go.
  useEffect(() => {
    if (state !== 'ready' || !view || !c4SelectedId || selected) return;
    // A flow step (its dotted id or UUID) is the arrow it draws; any other model element is the participant it is, or is folded onto.
    const node = rawIndex.byEndpoint.get(c4SelectedId);
    const stepRef = node ? dottedId(node) : c4SelectedId;
    const arrow = view.arrows.find((a) => a.stepId === stepRef);
    const id = arrow?.id ?? resolveC4Ref(model.c4, c4SelectedId, uuidOf);
    if (id && (arrow || view.participants.some((p) => p.id === id))) restoreC4('dynamic', view.scenario.id, id, undefined, undefined);
    else clearC4Selection();
  }, [state, view, model, c4SelectedId, selected, rawIndex, uuidOf, restoreC4, clearC4Selection]);

  // A scope that names no scenario (a stale link) reads as the first one: say so in the URL.
  useEffect(() => {
    if (ready && view && c4Scope !== view.scenario.id) restoreC4('dynamic', view.scenario.id, c4SelectedId, undefined, undefined);
  }, [ready, view, c4Scope, c4SelectedId, restoreC4]);

  const setLevel = (level: ArchitectureLevel) => {
    if (level !== 'dynamic') showC4(level);
  };
  const setScenario = (id: string) => {
    if (view && id !== view.scenario.id) showC4('dynamic', id);
  };
  const select = (id: string | null) => selectC4(id);
  const selectInDetails = (id: string) => {
    setFocusDiagram(false);
    selectC4(id);
  };

  const scenarios = model.scenarios;
  const notices = useMemo(
    () => [
      ...(view?.scenario.issues ?? []),
      ...(model.unreadable.steps + model.unreadable.scenarios > 0
        ? [
            `${model.unreadable.steps + model.unreadable.scenarios} ${
              model.unreadable.steps + model.unreadable.scenarios === 1 ? 'entry' : 'entries'
            } in the dr CLI's answer could not be read and ${model.unreadable.steps + model.unreadable.scenarios === 1 ? 'is' : 'are'} left out.`,
          ]
        : []),
    ],
    [view, model.unreadable],
  );
  const flow = view?.scenario.sources[0];
  const stepCount = view?.arrows.length ?? 0;

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
        background: 'rgb(var(--canvas-bg))',
        borderTopLeftRadius: 8,
        overflow: 'hidden',
      }}
      data-testid="canvas"
    >
      <PageHeader
        className="canvas-header"
        style={{ flex: 'none', padding: '12px 22px 14px' }}
        eyebrow={<span>ARCHITECTURE · C4</span>}
        title="Dynamic"
        idChip={view ? view.scenario.name : undefined}
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            {ready && (
              <span className="c4-count" data-testid="dynamic-count">
                {stepCountLabel(stepCount)}
              </span>
            )}
            {scenarios.length > 1 && view && (
              <div style={{ width: 220 }}>
                <Select value={view.scenario.id} onChange={setScenario} ariaLabel="Dynamic scenario" data-testid="dynamic-scenario">
                  {scenarios.map((s) => (
                    <SelectItem key={s.id} value={s.id} description={stepCountLabel(s.steps.length)}>
                      {s.name}
                    </SelectItem>
                  ))}
                </Select>
              </div>
            )}
            <ArchitectureLevelControl level="dynamic" onChange={setLevel} />
            <ExportMenu
              ready={drawn && !!layout}
              fileName={(format) => dynamicFileName(view!, format)}
              make={async (format, palette) => {
                const type = FORMATS.find((f) => f.id === format)!.type;
                if (format === 'svg' || format === 'png') return imageFile(format, toDynamicSvg(view!, layout!, palette), svgSize(layout!));
                return textFile(format === 'plantuml' ? toDynamicPlantUml(view!, model) : toDynamicStructurizr(view!, model), type);
              }}
            />
          </div>
        }
      />

      {ready && view && (view.scenario.description || notices.length > 0 || flow) && (
        <section className="c4-bar dynamic-about" aria-label="About this scenario" data-testid="dynamic-about">
          {view.scenario.description && (
            <div style={{ flexBasis: '100%', minWidth: 0 }} title={view.scenario.description}>
              <MarkdownText text={view.scenario.description} className="drv-markdown--compact" data-testid="dynamic-description" />
            </div>
          )}
          {notices.length > 0 && (
            <ul className="dynamic-notice" data-testid="dynamic-notice" aria-label="What the mapping left open">
              {notices.map((issue, i) => (
                <li key={`${i}:${issue}`} data-testid="dynamic-issue">
                  {issue}
                </li>
              ))}
            </ul>
          )}
          {flow && (
            <div className="c4-bar__actions">
              <button
                type="button"
                className="drv-linkbtn"
                onClick={() => navigateToElement(flow.id, flow.layerId)}
                title={`Open ${flow.ref} in the Model view`}
                data-testid="dynamic-open-flow"
              >
                Open the flow in Model
              </button>
            </div>
          )}
        </section>
      )}

      <div ref={bodyRef} style={{ flex: 1, position: 'relative', minHeight: 0 }} data-testid="c4-body">
        {state === 'unavailable' ? (
          <Message testId="dynamic-unavailable">
            <span>
              This dr CLI can’t draw the Dynamic diagram yet: it has no <code>c4-dynamic</code> mapping (it is in the dr CLI releases from 0.17.0). The
              Context, Containers and Components diagrams are unaffected. Update the dr CLI to see this one.
            </span>
          </Message>
        ) : state === 'error' ? (
          <Message testId="dynamic-error">The Dynamic diagram could not be loaded: the model or the dr CLI’s c4-dynamic reading of it failed to load.</Message>
        ) : state === 'loading' ? (
          <Message>Loading the model…</Message>
        ) : isEmptyDynamic(model) || !view ? (
          <Message testId="dynamic-empty">
            <span>
              Nothing in this model reads as a scenario yet. The diagram is built from the navigation flows of the Navigation layer: a flow’s steps, the
              views they open and the services they call. Add a navigation flow with steps to draw one.
            </span>
          </Message>
        ) : !drawn || !layout ? (
          <Message testId="dynamic-no-steps">
            <span>
              {view.scenario.name} has no steps, so there is nothing to draw. Add flow steps to the flow in the Navigation layer, each with the view it opens.
            </span>
          </Message>
        ) : (
          <DynamicDiagram
            key={diagramKey}
            {...viewportProps}
            view={view}
            layout={layout}
            selectedId={selected}
            onSelect={select}
            takeFocus={focusDiagram}
            onFocused={diagramFocused}
            fullscreenContainerRef={bodyRef}
          />
        )}
        <DetailDrawer open={drawn && !!selected} width={DRAWER_WIDTH}>
          {drawn && view && selected && (
            <DynamicDetails selectedId={selected} view={view} model={model} onSelect={selectInDetails} onClose={() => select(null)} />
          )}
        </DetailDrawer>
      </div>

      {drawn && view && (
        <details className="dynamic-steps" data-testid="dynamic-steps">
          <summary data-testid="dynamic-steps-toggle">Steps ({view.arrows.length})</summary>
          <ol>
            {view.arrows.map((a) => (
              <li key={a.id} value={a.sequence}>
                <button
                  type="button"
                  className="drv-linkbtn"
                  aria-pressed={selected === a.id}
                  onClick={() => select(selected === a.id ? null : a.id)}
                  data-testid="dynamic-step"
                >
                  {model.c4.byId.get(a.sourceId)?.name ?? a.sourceId} → {model.c4.byId.get(a.targetId)?.name ?? a.targetId}
                </button>
                <span className="c4-details__muted"> {a.shortLabel}</span>
              </li>
            ))}
          </ol>
        </details>
      )}

      {ready && view && (
        <div className="c4-footnote" data-testid="dynamic-footnote">
          <span>
            {scenarios.length} {scenarios.length === 1 ? 'scenario' : 'scenarios'} · {view.participants.length}{' '}
            {view.participants.length === 1 ? 'participant' : 'participants'} · {stepCountLabel(stepCount)}
          </span>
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

export default DynamicCanvas;
