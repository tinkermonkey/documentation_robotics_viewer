/**
 * ChangesetAnnotations — the annotations staged in one changeset (#649), on any
 * element, the ones the plan does not change too. A dr CLI writes an
 * annotation made while a changeset is active into that changeset's own
 * `annotations/` folder; it lands in the base annotations when the plan lands
 * and goes with the plan if it is discarded. Changesets made before that, and
 * an older dr CLI, have none, so nothing shows.
 *
 * Each row names its element (the change that touches it opens in the review
 * when there is one), the author, the first line and the reply count. Replies
 * and edits are made from the element's own annotations in the change
 * inspector or the Model inspector, where the full thread is.
 */

import { Chip } from '@tinkermonkey/heimdall-ui';
import { useChangesetAnnotations, type Annotation } from '../data/useAnnotations';
import type { ReviewModel } from '../data/changesetReview';
import { useUiStore } from './uiStore';
import { plural } from './reviewParts';

/** The first line of an annotation, cut for a row. */
export function annotationExcerpt(content: string, max = 120): string {
  const line = content.split('\n').find((l) => l.trim()) ?? '';
  const text = line.trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

/** What the section's heading says about where the annotations stand. */
export function annotationsLead(count: number, status: string): string {
  if (status === 'committed') return `${plural(count, 'annotation')} landed with the plan`;
  if (status === 'staged') return `${plural(count, 'annotation')} will land with the plan`;
  return `${plural(count, 'annotation')} staged`;
}

export function ChangesetAnnotations({
  changesetId,
  status,
  model,
}: {
  changesetId: string;
  status: string;
  /** To find the change that touches an annotation's element. */
  model: ReviewModel | null;
}) {
  const { data: annotations = [] } = useChangesetAnnotations(changesetId);
  const selectChange = useUiStore((s) => s.selectChange);
  if (annotations.length === 0) return null;
  const changeFor = (a: Annotation) =>
    model?.items.find((i) => (i.link ? i.link.source : i.elementId) === a.elementId);
  return (
    <section
      aria-label="Annotations staged in this changeset"
      style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
      data-testid="changeset-annotations"
    >
      <span
        style={{
          fontFamily: "'JetBrains Mono',monospace",
          fontSize: 10,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'rgb(var(--canvas-fg-3))',
        }}
      >
        Annotations
      </span>
      <span style={{ fontSize: 13, fontWeight: 600, color: 'rgb(var(--canvas-fg-1))' }} data-testid="changeset-annotations-lead">
        {annotationsLead(annotations.length, status)}
      </span>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
        {annotations.map((a) => {
          const change = changeFor(a);
          return (
            <li
              key={a.id}
              style={{ padding: '6px 0', borderBottom: '1px dashed rgb(var(--canvas-border))' }}
              data-testid="changeset-annotation"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', fontSize: 12 }}>
                {change ? (
                  <button
                    type="button"
                    className="drv-linkbtn"
                    onClick={() => selectChange(change.seq)}
                    title={`Open change ${change.seq} on this element`}
                    style={{ overflowWrap: 'anywhere', textAlign: 'left' }}
                  >
                    {a.elementId}
                  </button>
                ) : (
                  <span
                    className="drv-mono"
                    style={{ overflowWrap: 'anywhere', color: 'rgb(var(--canvas-fg-1))' }}
                    title="The plan does not change this element"
                  >
                    {a.elementId}
                  </span>
                )}
                {a.resolved && <Chip variant="emerald">resolved</Chip>}
              </div>
              <div style={{ fontSize: 12, color: 'rgb(var(--canvas-fg-2))', marginTop: 2, overflowWrap: 'anywhere' }}>
                {annotationExcerpt(a.content)}
              </div>
              <div className="drv-mono drv-muted" style={{ fontSize: 11, marginTop: 2 }}>
                {a.author}
                {a.replies && a.replies.length > 0 ? ` · ${a.replies.length} ${a.replies.length === 1 ? 'reply' : 'replies'}` : ''}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ChangesetAnnotations;
