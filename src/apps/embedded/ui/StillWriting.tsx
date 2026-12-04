/**
 * StillWriting — how the dr CLI's `stillWriting` evidence reads (#667): a
 * staged changeset something may still be staging into (a lock held by a
 * write, or another writer staged into it in the last 30 s).
 *
 * - `StillWritingChip`: "being written to", beside the status in the header.
 * - `StillWritingNote`: on the summary card and in Apply's confirm dialog: a
 *   heading in the viewer's words, then the server's sentence as sent (it
 *   names the writer and says what happens), when it was read, and "Check
 *   again" (the evidence ages out, so it is re-read on demand).
 *
 * A warning, never a gate: Apply stays enabled and keeps its label (the dialog's
 * button reads "Apply anyway"). Nothing renders when there is no evidence.
 */

import { Chip } from '@tinkermonkey/heimdall-ui';

export const STILL_WRITING_HEADING = 'Something may still be writing into this changeset.';

/** The header chip; the server's sentence is its tooltip. */
export function StillWritingChip({ stillWriting }: { stillWriting: string | undefined }) {
  if (!stillWriting) return null;
  return (
    <Chip variant="amber" title={stillWriting} data-testid="still-writing-chip">
      <span className="drv-live-dot" aria-hidden="true" />
      being written to
    </Chip>
  );
}

function clock(ms: number | undefined): string | null {
  if (!ms) return null;
  const d = new Date(ms);
  return Number.isNaN(d.getTime()) ? null : d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

/**
 * The warning. `onRecheck` re-reads the detail; omitted (the confirm dialog,
 * which re-reads as it opens), the note says it was just read.
 */
export function StillWritingNote({
  stillWriting,
  readAt,
  onRecheck,
  rechecking = false,
}: {
  stillWriting: string | undefined;
  readAt?: number;
  onRecheck?: () => void;
  rechecking?: boolean;
}) {
  if (!stillWriting) return null;
  const at = clock(readAt);
  return (
    <div role="status" className="drv-note drv-still-writing" data-testid="still-writing-note">
      <strong>{STILL_WRITING_HEADING}</strong>
      <span data-testid="still-writing-sentence">{stillWriting}</span>
      <span className="drv-mono drv-muted" style={{ fontSize: 12 }}>
        {at ? `checked ${at}` : 'checked just now'}
        {onRecheck && (
          <>
            {' · '}
            <button
              type="button"
              className="drv-linkbtn"
              onClick={onRecheck}
              disabled={rechecking}
              data-testid="still-writing-recheck"
            >
              {rechecking ? 'Checking…' : 'Check again'}
            </button>
          </>
        )}
      </span>
    </div>
  );
}
