/**
 * CoverageCanvas — the Architecture view's Coverage level (#647, #718): the link types the spec allows between
 * layers, against the links the model has.
 *
 * The view shell: a page header (the Architecture level control, and a Heat map / Rules tab control), and one of
 *  - the heat map (`CoverageHeatMap`) with the open layer pair's panel beside it (`CoveragePairPanel`),
 *  - that pair's element matrix (`tab=matrix`; the same panel, with the links of the selected cell),
 *  - the Rules tab (`tab=rules`): `RulesTab`, below, the slot the Rules work (#719) fills.
 *
 * State is `uiStore`'s: `c4Level` 'coverage', the open pair in `c4Scope` (`pairKey`, URL `?scope=`), `coverageTab`
 * (`?tab=matrix|rules`) and `coverageMetric` (`?metric=links`). The numbers are `data/coverage.ts`'s
 * (`useCoverage`): the baseline is computed in the viewer from `/api/spec`.
 *
 * To add the Rules tab: replace `RulesTab`'s body with the Rules component, given the whole `Coverage` (its `pairs`
 * hold every link type, `LinkType.linkIds` says whether the model has it) and the open pair (null: every pair).
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Button, PageHeader, SegmentedControl } from '@tinkermonkey/heimdall-ui';
import { ArchitectureLevelControl } from './ArchitectureLevelControl';
import { CoverageHeatMap } from './CoverageHeatMap';
import { CoveragePairMatrix, CoveragePairPanel, pairTitle } from './CoveragePair';
import { LoadStatus } from './LoadStatus';
import { useChatAnchor } from './chatAnchor';
import { useUiStore } from './uiStore';
import { useModel } from '../data/useModel';
import { useCoverage } from '../data/useCoverage';
import { parsePairKey, type Coverage, type PairCoverage, type PairLink } from '../data/coverage';
import type { ArchitectureLevel } from '../data/c4/c4Level';

const TABS = [
  { value: 'map', label: 'Heat map' },
  { value: 'rules', label: 'Rules' },
];

/** The Rules tab's slot (#719): what the spec's relationship rules say against what the model has. */
function RulesTab({ coverage, pair }: { coverage: Coverage; pair: PairCoverage | null }) {
  return (
    <div className="cov-slot" data-testid="coverage-rules-slot" data-pair={pair?.key ?? ''} data-types={coverage.totals.typesAllowed}>
      The Rules tab is not built yet.
    </div>
  );
}

export function CoverageCanvas() {
  const tab = useUiStore((s) => s.coverageTab);
  const scope = useUiStore((s) => s.c4Scope);
  const showC4 = useUiStore((s) => s.showC4);
  const showCoverage = useUiStore((s) => s.showCoverage);
  const restoreC4 = useUiStore((s) => s.restoreC4);
  const { derived: model } = useModel();
  const { coverage, state, baseline } = useCoverage();

  const bodyRef = useRef<HTMLDivElement>(null);
  useChatAnchor(bodyRef);

  const parsed = parsePairKey(scope);
  const pair = coverage && parsed ? (coverage.pairs.get(scope!) ?? null) : null;
  const [selectedLinks, setSelectedLinks] = useState<readonly PairLink[]>([]);
  useEffect(() => setSelectedLinks([]), [scope]);

  // A pair the model and spec don't have (a stale link) reads as none: say so in the URL, once the data is in.
  useEffect(() => {
    if (coverage && scope && !pair) restoreC4('coverage', null, null);
  }, [coverage, scope, pair, restoreC4]);

  const setLevel = (level: ArchitectureLevel) => {
    if (level !== 'coverage') showC4(level);
  };
  const open = useCallback((key: string) => showCoverage(key, 'map'), [showCoverage]);

  const matrix = tab === 'matrix' && !!pair;
  const title = matrix ? pairTitle(pair.sourceLayer, pair.targetLayer) : 'Coverage';

  return (
    <div
      style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, background: 'rgb(var(--canvas-bg))', borderTopLeftRadius: 8, overflow: 'hidden' }}
      data-testid="canvas"
    >
      <PageHeader
        className="canvas-header"
        style={{ flex: 'none', padding: '12px 22px 14px' }}
        eyebrow={<span>ARCHITECTURE · COVERAGE</span>}
        title={title}
        subtitle={matrix ? 'Elements of the two layers, and the links between them.' : 'Link types the spec allows between layers, and how many this model uses.'}
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <SegmentedControl
              value={tab === 'rules' ? 'rules' : 'map'}
              onChange={(v) => showCoverage(pair?.key ?? null, v === 'rules' ? 'rules' : 'map')}
              options={TABS}
              aria-label="Coverage tab"
              data-testid="coverage-tabs"
            />
            <ArchitectureLevelControl level="coverage" onChange={setLevel} />
          </div>
        }
      />

      <div ref={bodyRef} className="cov-body" data-testid="coverage-body">
        {state === 'error' ? (
          <div className="cov-slot" role="alert" data-testid="coverage-error">
            The model or the spec could not be loaded.
          </div>
        ) : !coverage ? (
          <div className="cov-slot">
            <LoadStatus state={state} error="" data-testid="coverage-loading" />
          </div>
        ) : !baseline ? (
          <div className="cov-slot" data-testid="coverage-no-baseline">
            The spec sent no relationship rules, so there is nothing to measure the model against.
          </div>
        ) : tab === 'rules' ? (
          <RulesTab coverage={coverage} pair={pair} />
        ) : (
          <>
            <div className="cov-main">
              {matrix ? (
                <>
                  <div className="cov-crumbs">
                    <Button variant="ghost" size="sm" onClick={() => showCoverage(pair.key, 'map')} data-testid="coverage-back">
                      ← Heat map
                    </Button>
                  </div>
                  <CoveragePairMatrix pair={pair} model={model} selectedLinkId={selectedLinks[0]?.id ?? null} onSelect={setSelectedLinks} />
                </>
              ) : (
                <CoverageHeatMap coverage={coverage} selected={pair?.key ?? null} onOpen={open} />
              )}
            </div>
            {pair && (
              <CoveragePairPanel
                pair={pair}
                model={model}
                tab={matrix ? 'matrix' : 'map'}
                selectedLinks={selectedLinks}
                onOpenMatrix={() => showCoverage(pair.key, 'matrix')}
                onOpenRules={() => showCoverage(pair.key, 'rules')}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CoverageCanvas;
