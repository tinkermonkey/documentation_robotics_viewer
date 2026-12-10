/**
 * CoverageRules — the Coverage view's Rules tab (#647, #719): the spec's relationship rules (`/api/spec`) against what
 * the model has. Each rule is a link type — a source node type, a predicate and a destination node type — listed
 * under its layer pair with whether the model uses it and, opened, the model links that do. The links the spec has
 * no rule for close the list.
 *
 * With a pair open (`uiStore.c4Scope`) only that pair's rules show; "All pairs" clears it. The status filter and
 * search are local to the tab. The numbers are `data/coverage.ts`'s: nothing here recounts.
 */

import { useMemo, useState } from 'react';
import { Button, Chip, SegmentedControl } from '@tinkermonkey/heimdall-ui';
import { layerLabel } from './domain';
import { pairTitle } from './CoveragePair';
import { useUiStore } from './uiStore';
import { buildModelIndex } from '../data/modelGraph';
import type { ModelDerived } from '../data/useModel';
import { cardShort, shortName } from '../data/specGraph';
import type { Coverage, LinkType, PairCoverage, PairLink } from '../data/coverage';

const n = (value: number) => value.toLocaleString('en-US');
const plural = (count: number, one: string, many = `${one}s`) => `${n(count)} ${count === 1 ? one : many}`;
const SHOWN_LINKS = 20;

type Status = 'all' | 'used' | 'unused';
const STATUS = [
  { value: 'all', label: 'All' },
  { value: 'used', label: 'Modelled' },
  { value: 'unused', label: 'Not modelled' },
];

/** The rules of a pair that pass the filter, most-used first. */
function visibleTypes(pair: PairCoverage, status: Status, query: string): LinkType[] {
  const q = query.trim().toLowerCase();
  return pair.types
    .filter((t) => status === 'all' || (status === 'used') === t.linkIds.length > 0)
    .filter((t) => !q || `${t.sourceType} ${t.predicate} ${t.targetType}`.toLowerCase().includes(q))
    .sort((a, b) => b.linkIds.length - a.linkIds.length || a.id.localeCompare(b.id));
}

function LinkList({ ids, links, model }: { ids: readonly string[]; links: ReadonlyMap<string, PairLink>; model: ModelDerived }) {
  const navigateToElement = useUiStore((s) => s.navigateToElement);
  const index = useMemo(() => buildModelIndex(model), [model]);
  return (
    <>
      <ul className="cov-types" data-testid="coverage-rule-links">
        {ids.slice(0, SHOWN_LINKS).map((id) => {
          const link = links.get(id);
          const source = link && index.byUuid.get(link.sourceId);
          const target = link && index.byUuid.get(link.targetId);
          return (
            <li key={id} className="cov-type" data-testid="coverage-rule-link">
              <span>
                <Button variant="ghost" size="sm" disabled={!source} onClick={() => source && navigateToElement(source.id, source.layer_id)}>
                  {source?.name ?? 'unknown'}
                </Button>{' '}
                {link?.predicate}{' '}
                <Button variant="ghost" size="sm" disabled={!target} onClick={() => target && navigateToElement(target.id, target.layer_id)}>
                  {target?.name ?? 'unknown'}
                </Button>
              </span>
            </li>
          );
        })}
      </ul>
      {ids.length > SHOWN_LINKS && <div className="cov-note">and {n(ids.length - SHOWN_LINKS)} more</div>}
    </>
  );
}

function RuleRow({ type, links, model }: { type: LinkType; links: ReadonlyMap<string, PairLink>; model: ModelDerived }) {
  const [open, setOpen] = useState(false);
  const used = type.linkIds.length > 0;
  const card = cardShort(type.cardinality);
  return (
    <li className={`cov-rule${used ? '' : ' cov-rule--unused'}`} data-testid="coverage-rule" data-rule={type.id} data-used={used ? 'true' : 'false'}>
      <div className="cov-rule__head">
        <span>
          <span className="cov-type__shape">{shortName(type.sourceLayer, type.sourceType)}</span> {type.predicate}{' '}
          <span className="cov-type__shape">{shortName(type.targetLayer, type.targetType)}</span>
          {(card || type.required) && (
            <span className="cov-note">
              {' '}
              {[card, type.required ? 'required' : ''].filter(Boolean).join(' · ')}
            </span>
          )}
        </span>
        {used ? (
          <Button variant="ghost" size="sm" aria-expanded={open} onClick={() => setOpen(!open)} data-testid="coverage-rule-toggle">
            {plural(type.linkIds.length, 'link')} {open ? '▴' : '▾'}
          </Button>
        ) : (
          <span className="cov-type__count">none</span>
        )}
      </div>
      {used && open && <LinkList ids={type.linkIds} links={links} model={model} />}
    </li>
  );
}

export function CoverageRules({ coverage, pair, model }: { coverage: Coverage; pair: PairCoverage | null; model: ModelDerived }) {
  const showCoverage = useUiStore((s) => s.showCoverage);
  const [status, setStatus] = useState<Status>('all');
  const [query, setQuery] = useState('');

  // Pairs in layer order, rows then columns; only the open pair when there is one.
  const pairs = useMemo(() => {
    const order = new Map(coverage.layers.map((l, i) => [l, i]));
    const rank = (p: PairCoverage) => (order.get(p.sourceLayer) ?? 0) * 1000 + (order.get(p.targetLayer) ?? 0);
    const all = pair ? [pair] : [...coverage.pairs.values()].filter((p) => p.allowed > 0 || p.offSpec > 0);
    return all.sort((a, b) => rank(a) - rank(b));
  }, [coverage, pair]);

  const linksById = useMemo(() => new Map(pairs.flatMap((p) => p.links.map((l) => [l.id, l] as const))), [pairs]);
  const groups = pairs.map((p) => ({ pair: p, types: visibleTypes(p, status, query) })).filter((g) => g.types.length > 0);
  const offSpec = pairs.flatMap((p) => p.links.filter((l) => l.typeId === null));
  const allowed = pairs.reduce((sum, p) => sum + p.allowed, 0);
  const used = pairs.reduce((sum, p) => sum + p.used, 0);
  const index = useMemo(() => buildModelIndex(model), [model]);

  return (
    <div className="cov-rules" data-testid="coverage-rules" data-pair={pair?.key ?? ''}>
      <div className="cov-toolbar">
        <div className="cov-chips">
          <Chip variant="amber" dot={false} data-testid="coverage-rules-types">
            {used} of {plural(allowed, 'rule')} modelled
          </Chip>
          {offSpec.length > 0 && (
            <Chip variant="violet" dot={false} data-testid="coverage-rules-offspec-count">
              {n(offSpec.length)} off the spec
            </Chip>
          )}
          {pair && (
            <Button variant="secondary" size="sm" onClick={() => showCoverage(null, 'rules')} data-testid="coverage-rules-all">
              {pairTitle(pair.sourceLayer, pair.targetLayer)} · All pairs
            </Button>
          )}
        </div>
        <SegmentedControl value={status} onChange={(v) => setStatus(v as Status)} options={STATUS} aria-label="Rule status" data-testid="coverage-rules-status" />
        <input
          type="search"
          className="cov-rules__search"
          placeholder="Filter rules"
          aria-label="Filter rules"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          data-testid="coverage-rules-search"
        />
      </div>

      {groups.length === 0 ? (
        <div className="cov-note" data-testid="coverage-rules-empty">
          {allowed === 0 ? 'The spec has no rules for this pair.' : `No rule matches (${plural(allowed, 'rule')} in all).`}
        </div>
      ) : (
        groups.map(({ pair: p, types }) => (
          <section key={p.key} className="cov-rules__group" aria-label={pairTitle(p.sourceLayer, p.targetLayer)} data-testid="coverage-rules-group" data-pair={p.key}>
            <h3 className="cov-rules__title">
              {pair ? (
                pairTitle(p.sourceLayer, p.targetLayer)
              ) : (
                <Button variant="ghost" size="sm" onClick={() => showCoverage(p.key, 'rules')}>
                  {pairTitle(p.sourceLayer, p.targetLayer)}
                </Button>
              )}
              <span className="cov-note">
                {' '}
                {p.used} of {p.allowed} modelled{status !== 'all' || query ? ` · ${types.length} shown` : ''}
              </span>
            </h3>
            <ul className="cov-types">
              {types.map((t) => (
                <RuleRow key={t.id} type={t} links={linksById} model={model} />
              ))}
            </ul>
          </section>
        ))
      )}

      {offSpec.length > 0 && (
        <section className="cov-rules__group" aria-label="Links the spec has no rule for" data-testid="coverage-rules-offspec">
          <h3 className="cov-rules__title">Links the spec has no rule for</h3>
          <ul className="cov-types">
            {offSpec.slice(0, SHOWN_LINKS).map((l) => {
              const source = index.byUuid.get(l.sourceId);
              const target = index.byUuid.get(l.targetId);
              return (
                <li key={l.id} className="cov-type" data-testid="coverage-rules-offspec-link">
                  <span>
                    {source?.name ?? 'unknown'} {l.predicate} {target?.name ?? 'unknown'}
                  </span>
                  <span className="cov-type__shape">
                    {source ? layerLabel(source.layer_id) : '?'} → {target ? layerLabel(target.layer_id) : '?'}
                  </span>
                </li>
              );
            })}
          </ul>
          {offSpec.length > SHOWN_LINKS && <div className="cov-note">and {n(offSpec.length - SHOWN_LINKS)} more</div>}
        </section>
      )}
    </div>
  );
}
