/**
 * CoverageHeatMap — the Coverage view's heat map (#718): the layers by the layers, each cell the layer pair
 * source (row) → target (column).
 *
 * Link types (the default): the viewer's own grid, because it has to say what Heimdall's heat map can't: how many of
 * the link types the spec allows in a pair the model uses (`3/12`), and which pairs the spec allows but the model
 * leaves empty (dashed). Links: Heimdall's `AdjacencyMatrix aggregate="layer"`, the model's link counts per pair.
 * Either way a click opens the pair (`uiStore.showCoverage`).
 *
 * Above both: three StatTiles for the cross-layer totals (the diagonal, links within a layer, is context and not
 * counted).
 */

import { useMemo } from 'react';
import { AdjacencyMatrix, SegmentedControl, StatTile } from '@tinkermonkey/heimdall-ui';
import { layerLabel } from './domain';
import { useUiStore, type CoverageMetric } from './uiStore';
import { useModel } from '../data/useModel';
import { buildModelIndex } from '../data/modelGraph';
import { MODEL_LAYERING, modelLayeredGraph } from '../data/reach';
import { pairKey, pairState, usedShare, type Coverage, type PairCoverage } from '../data/coverage';

const METRICS: { value: CoverageMetric; label: string }[] = [
  { value: 'types', label: 'Link types' },
  { value: 'links', label: 'Links' },
];

const SHORT: Record<string, string> = {
  motivation: 'Mot',
  business: 'Bus',
  product: 'Prod',
  security: 'Sec',
  application: 'App',
  technology: 'Tech',
  api: 'API',
  'data-model': 'Data',
  'data-store': 'Store',
  ux: 'UX',
  navigation: 'Nav',
  apm: 'APM',
  testing: 'Test',
};
const shortOf = (slug: string) => SHORT[slug] ?? slug.slice(0, 4);

const n = (value: number) => value.toLocaleString('en-US');

function cellText(pair: PairCoverage | undefined, source: string, target: string): string {
  if (!pair) return '';
  if (source === target) return `${pair.used}/${pair.allowed}`;
  return pair.allowed > 0 ? `${pair.used}/${pair.allowed}` : n(pair.links.length);
}

/** What a cell says, for a screen reader and the tooltip. */
function cellName(pair: PairCoverage | undefined, source: string, target: string): string {
  const head = `${layerLabel(source)} to ${layerLabel(target)}`;
  if (!pair) return `${head}: the spec allows no link type, the model has no link`;
  const links = `${n(pair.links.length)} ${pair.links.length === 1 ? 'link' : 'links'}`;
  const allowed =
    pair.allowed === 0
      ? 'the spec allows no link type here'
      : `${pair.used} of ${pair.allowed} allowed link ${pair.allowed === 1 ? 'type' : 'types'} used`;
  return `${head}: ${allowed}, ${links}${pair.offSpec > 0 ? `, ${pair.offSpec} the spec has no link type for` : ''}`;
}

function TypesGrid({ coverage, selected, onOpen }: { coverage: Coverage; selected: string | null; onOpen: (key: string) => void }) {
  const { layers } = coverage;
  return (
    <div className="cov-grid" style={{ ['--cov-cols' as string]: layers.length }} role="grid" aria-label="Link types used of allowed, by layer pair" data-testid="coverage-grid">
      <div role="row" style={{ display: 'contents' }}>
        <div role="columnheader" aria-label="Source layer, down; target layer, across" />
        {layers.map((l) => (
          <div key={l} role="columnheader" className="cov-grid__head" title={layerLabel(l)}>
            {shortOf(l)}
          </div>
        ))}
      </div>
      {layers.map((source) => (
        <div key={source} role="row" style={{ display: 'contents' }}>
          <div role="rowheader" className="cov-grid__row">
            {layerLabel(source)}
          </div>
          {layers.map((target) => {
            const key = pairKey(source, target);
            const pair = coverage.pairs.get(key);
            const state = pairState(pair);
            const diagonal = source === target;
            const cls = ['cov-cell', diagonal && state !== 'none' ? 'cov-cell--diagonal' : `cov-cell--${state}`, selected === key ? 'cov-cell--selected' : '']
              .filter(Boolean)
              .join(' ');
            const name = cellName(pair, source, target);
            if (state === 'none') {
              return <div key={target} role="gridcell" className={cls} aria-label={name} title={name} data-testid={`coverage-cell-${key}`} data-state="none" />;
            }
            return (
              <div key={target} role="gridcell" style={{ display: 'contents' }}>
                <button
                  type="button"
                  className={cls}
                  style={{ ['--cov-share' as string]: pair ? usedShare(pair) : 0 }}
                  aria-label={name}
                  aria-pressed={selected === key}
                  title={name}
                  data-testid={`coverage-cell-${key}`}
                  data-state={diagonal ? 'diagonal' : state}
                  onClick={() => onOpen(key)}
                >
                  {cellText(pair, source, target)}
                </button>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Legend() {
  return (
    <div className="cov-legend" data-testid="coverage-legend">
      <div className="eyebrow cov-note">Reading</div>
      <div className="cov-legend__item">
        <span className="cov-legend__swatch" style={{ background: 'rgb(var(--accent-primary) / 0.6)' }} />
        link types used / allowed
      </div>
      <div className="cov-legend__item">
        <span className="cov-legend__swatch" style={{ border: '1px dashed rgb(var(--status-rose))' }} />
        allowed, none modelled
      </div>
      <div className="cov-legend__item">
        <span className="cov-legend__swatch" style={{ border: '2px solid rgb(var(--status-violet))' }} />
        modelled, spec has no link type
      </div>
      <div className="cov-legend__item">
        <span className="cov-legend__swatch" style={{ background: 'rgb(var(--canvas-surface))' }} />
        within one layer (context)
      </div>
      <div className="cov-legend__item">
        <span className="cov-legend__swatch" style={{ border: '1px solid rgb(var(--canvas-border) / 0.4)' }} />
        not allowed by the spec
      </div>
      <div className="cov-note">Rows are the source layer, columns the target.</div>
    </div>
  );
}

/** Heimdall's layer heat map: the model's link counts per layer pair. */
function LinksMap({ onOpen }: { onOpen: (key: string) => void }) {
  const { derived } = useModel();
  const graph = useMemo(() => modelLayeredGraph(derived, buildModelIndex(derived)), [derived]);
  return (
    <div data-testid="coverage-links-map">
      <AdjacencyMatrix
        nodes={graph.nodes}
        edges={graph.edges}
        layering={MODEL_LAYERING}
        aggregate="layer"
        onLayerCellSelect={(cell) => onOpen(pairKey(cell.rowLayerId, cell.colLayerId))}
      />
    </div>
  );
}

export function CoverageHeatMap({ coverage, selected, onOpen }: { coverage: Coverage; selected: string | null; onOpen: (key: string) => void }) {
  const metric = useUiStore((s) => s.coverageMetric);
  const setMetric = useUiStore((s) => s.setCoverageMetric);
  const t = coverage.totals;
  return (
    <>
      <div className="cov-kpis" data-testid="coverage-kpis">
        <StatTile label="Cross-layer link types used" value={`${n(t.typesUsed)} / ${n(t.typesAllowed)}`} color="amber" data-testid="coverage-kpi-types" />
        <StatTile label="Layer pairs with a link" value={`${n(t.pairsUsed)} / ${n(t.pairsAllowed)}`} color="emerald" data-testid="coverage-kpi-pairs" />
        <StatTile label="Cross-layer links" value={n(t.links)} color="violet" data-testid="coverage-kpi-links" />
      </div>
      <div className="cov-toolbar">
        <SegmentedControl value={metric} onChange={(v) => setMetric(v as CoverageMetric)} options={METRICS} aria-label="Heat map counts" data-testid="coverage-metric" />
        <span>
          {metric === 'types'
            ? 'Link types the spec allows between layers, and how many this model uses.'
            : "The model's links between layers, as Heimdall counts them."}
        </span>
      </div>
      <div className="cov-map">
        {metric === 'types' ? (
          <>
            <TypesGrid coverage={coverage} selected={selected} onOpen={onOpen} />
            <Legend />
          </>
        ) : (
          <LinksMap onOpen={onOpen} />
        )}
      </div>
      {(t.offSpec > 0 || coverage.unresolved > 0) && (
        <div className="cov-note" data-testid="coverage-footnote">
          {t.offSpec > 0 && <span>{n(t.offSpec)} cross-layer links have no link type in the spec. </span>}
          {coverage.unresolved > 0 && <span>{n(coverage.unresolved)} links name an element the model doesn&apos;t have and are not counted.</span>}
        </div>
      )}
    </>
  );
}
