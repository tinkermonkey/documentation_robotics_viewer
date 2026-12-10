/**
 * CoveragePair — one layer pair of the Coverage view (#718): the panel beside the heat map (what the spec allows
 * here, which link types the model uses) and the pair's element matrix (Heimdall's `AdjacencyMatrix`, restricted to
 * the elements the pair's links touch; a click on a cell shows its links in the panel, each a way into the Model
 * view).
 */

import { useMemo } from 'react';
import { AdjacencyMatrix, Button, Chip } from '@tinkermonkey/heimdall-ui';
import { layerLabel } from './domain';
import { useUiStore } from './uiStore';
import { buildModelIndex } from '../data/modelGraph';
import type { ModelDerived } from '../data/useModel';
import { shortName } from '../data/specGraph';
import { pairState, usedShare, type LinkType, type PairCoverage, type PairLink } from '../data/coverage';

const n = (value: number) => value.toLocaleString('en-US');
const plural = (count: number, one: string, many = `${one}s`) => `${n(count)} ${count === 1 ? one : many}`;

/** "Testing → Application". */
export const pairTitle = (source: string, target: string) => `${layerLabel(source)} → ${layerLabel(target)}`;

function reading(pair: PairCoverage): string {
  if (pair.allowed === 0)
    return pair.links.length > 0
      ? `The spec has no link type between these layers, and the model has ${plural(pair.links.length, 'link')}.`
      : 'Neither the spec nor the model has a link here.';
  const unused = pair.allowed - pair.used;
  if (pair.used === 0) return `${plural(unused, 'allowed link type')} and none modelled.`;
  if (unused === 0) return 'Every link type the spec allows here is used.';
  return `${plural(unused, 'allowed link type')} ${unused === 1 ? 'has' : 'have'} no link in this model.`;
}

function TypeRow({ type }: { type: LinkType }) {
  const unused = type.linkIds.length === 0;
  return (
    <li className={`cov-type${unused ? ' cov-type--unused' : ''}`} data-testid="coverage-type" data-used={unused ? 'false' : 'true'}>
      <span>
        <span className="cov-type__shape">{shortName(type.sourceLayer, type.sourceType)}</span> {type.predicate}{' '}
        <span className="cov-type__shape">{shortName(type.targetLayer, type.targetType)}</span>
      </span>
      <span className="cov-type__count">{unused ? 'none' : plural(type.linkIds.length, 'link')}</span>
    </li>
  );
}

export function CoveragePairPanel({
  pair,
  model,
  tab,
  selectedLinks,
  onOpenMatrix,
  onOpenRules,
}: {
  pair: PairCoverage;
  model: ModelDerived;
  tab: 'map' | 'matrix';
  selectedLinks: readonly PairLink[];
  onOpenMatrix: () => void;
  onOpenRules: () => void;
}) {
  const navigateToElement = useUiStore((s) => s.navigateToElement);
  const index = useMemo(() => buildModelIndex(model), [model]);
  const state = pairState(pair);
  return (
    <aside className="cov-panel" aria-label="Layer pair" data-testid="coverage-panel" data-pair={pair.key}>
      <div className="eyebrow cov-note">Layer pair</div>
      <h2 className="cov-panel__title">{pairTitle(pair.sourceLayer, pair.targetLayer)}</h2>
      <div className="cov-chips">
        <Chip variant="amber" dot={false} data-testid="coverage-panel-types">
          {pair.used} of {plural(pair.allowed, 'link type')}
        </Chip>
        <Chip variant="cyan" dot={false} data-testid="coverage-panel-links">
          {plural(pair.links.length, 'link')}
        </Chip>
        {pair.offSpec > 0 && (
          <Chip variant="violet" dot={false}>
            {n(pair.offSpec)} off the spec
          </Chip>
        )}
      </div>
      {pair.allowed > 0 && (
        <div className="cov-bar" role="img" aria-label={`${Math.round(usedShare(pair) * 100)} percent of the allowed link types used`}>
          <div style={{ width: `${Math.round(usedShare(pair) * 100)}%` }} />
        </div>
      )}
      <div style={{ fontSize: 13, color: 'rgb(var(--canvas-fg-2))' }} data-testid="coverage-reading" data-state={state}>
        {reading(pair)}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {tab === 'map' && pair.links.length > 0 && (
          <Button variant="primary" onClick={onOpenMatrix} data-testid="coverage-open-matrix">
            Open element matrix
          </Button>
        )}
        <Button variant="secondary" onClick={onOpenRules} data-testid="coverage-open-rules">
          Open rules for this pair
        </Button>
      </div>

      {selectedLinks.length > 0 && (
        <section aria-label="Selected links" data-testid="coverage-selected-links">
          <div className="eyebrow cov-note">{plural(selectedLinks.length, 'link')} in this cell</div>
          <ul className="cov-types">
            {selectedLinks.slice(0, 20).map((link) => {
              const source = index.byUuid.get(link.sourceId);
              const target = index.byUuid.get(link.targetId);
              return (
                <li key={link.id} className="cov-type" style={{ flexDirection: 'column' }} data-testid="coverage-link" data-allowed={link.typeId ? 'true' : 'false'}>
                  <span>
                    <Button variant="ghost" size="sm" disabled={!source} onClick={() => source && navigateToElement(source.id, source.layer_id)}>
                      {source?.name ?? 'unknown'}
                    </Button>{' '}
                    {link.predicate}{' '}
                    <Button variant="ghost" size="sm" disabled={!target} onClick={() => target && navigateToElement(target.id, target.layer_id)}>
                      {target?.name ?? 'unknown'}
                    </Button>
                  </span>
                  <span className="cov-type__shape">{link.typeId ? 'allowed by the spec' : 'the spec has no link type like it'}</span>
                </li>
              );
            })}
          </ul>
          {selectedLinks.length > 20 && <div className="cov-note">and {n(selectedLinks.length - 20)} more</div>}
        </section>
      )}

      <section aria-label="Link types">
        <div className="eyebrow cov-note">Link types the spec allows</div>
        {pair.types.length === 0 ? (
          <div className="cov-note">None.</div>
        ) : (
          <ul className="cov-types" data-testid="coverage-types">
            {[...pair.types]
              .sort((a, b) => b.linkIds.length - a.linkIds.length || a.id.localeCompare(b.id))
              .map((t) => (
                <TypeRow key={t.id} type={t} />
              ))}
          </ul>
        )}
      </section>
    </aside>
  );
}

/** The pair's element matrix: the elements its links touch, rows the source layer's, columns the target's. */
export function CoveragePairMatrix({
  pair,
  model,
  selectedLinkId,
  onSelect,
}: {
  pair: PairCoverage;
  model: ModelDerived;
  selectedLinkId: string | null;
  onSelect: (links: readonly PairLink[]) => void;
}) {
  const data = useMemo(() => {
    const index = buildModelIndex(model);
    const ids = new Set<string>();
    for (const l of pair.links) {
      ids.add(l.sourceId);
      ids.add(l.targetId);
    }
    const nodes = [...ids].flatMap((id) => {
      const node = index.byUuid.get(id);
      return node ? [{ id, label: node.name, kind: node.type, domainColor: node.layer_id }] : [];
    });
    const edges = pair.links.map((l) => ({ id: l.id, sourceId: l.sourceId, targetId: l.targetId, label: l.predicate }));
    const layers = [pair.sourceLayer, ...(pair.targetLayer === pair.sourceLayer ? [] : [pair.targetLayer])].map((id) => ({ id, label: layerLabel(id) }));
    return { nodes, edges, layering: { layerBy: 'domainColor', layers } };
  }, [pair, model]);
  const byId = useMemo(() => new Map(pair.links.map((l) => [l.id, l])), [pair]);
  return (
    <div className="cov-matrix" data-testid="coverage-matrix">
      <AdjacencyMatrix
        nodes={data.nodes}
        edges={data.edges}
        layering={data.layering}
        selectedLinkId={selectedLinkId}
        onCellSelect={(_link, links) => onSelect(links.flatMap((l) => (byId.has(l.id) ? [byId.get(l.id)!] : [])))}
      />
    </div>
  );
}
