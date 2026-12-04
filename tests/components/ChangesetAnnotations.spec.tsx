// @vitest-environment happy-dom
/**
 * ChangesetAnnotations.spec.tsx — the annotations staged in a changeset (#649):
 * listed on any element (changed by the plan or not), worded by where the
 * changeset stands, and absent when nothing is staged (an older dr CLI, or a
 * changeset made before staging).
 */

import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';

import {
  ChangesetAnnotations,
  annotationExcerpt,
  annotationsLead,
} from '@/apps/embedded/ui/ChangesetAnnotations';
import { renderWithProviders } from '../helpers/renderWithProviders';
import { annotationCallLog, seedStagedAnnotation } from '../helpers/mswServer';

const CHANGESET = 'plan-billing';

describe('annotation wording', () => {
  it('takes the first non-blank line, cut for a row', () => {
    expect(annotationExcerpt('\n  First line  \nsecond')).toBe('First line');
    expect(annotationExcerpt('x'.repeat(200), 20)).toBe(`${'x'.repeat(19)}…`);
  });

  it('says where the changeset stands', () => {
    expect(annotationsLead(1, 'staged')).toBe('1 annotation will land with the plan');
    expect(annotationsLead(2, 'staged')).toBe('2 annotations will land with the plan');
    expect(annotationsLead(2, 'committed')).toBe('2 annotations landed with the plan');
    expect(annotationsLead(2, 'discarded')).toBe('2 annotations staged');
  });
});

describe('ChangesetAnnotations', () => {
  it('lists the annotations staged in the changeset, not the base ones', async () => {
    seedStagedAnnotation(
      { id: 'ann-s1', elementId: 'application.service.billing', author: 'DrBot', content: 'Check the retry budget.' },
      CHANGESET,
    );
    seedStagedAnnotation(
      { id: 'ann-s2', elementId: 'api.operation.create-order', author: 'You', content: 'Not changed by the plan.', resolved: true },
      CHANGESET,
    );
    // Staged in another changeset: not listed.
    seedStagedAnnotation({ id: 'ann-other', elementId: 'api.operation.x', author: 'You', content: 'Elsewhere.' }, 'other-plan');

    renderWithProviders(<ChangesetAnnotations changesetId={CHANGESET} status="staged" model={null} />);

    const rows = await screen.findAllByTestId('changeset-annotation');
    expect(rows).toHaveLength(2);
    expect(screen.getByTestId('changeset-annotations-lead')).toHaveTextContent('2 annotations will land with the plan');
    expect(within(rows[0]).getByText('application.service.billing')).toBeInTheDocument();
    expect(within(rows[1]).getByText('resolved')).toBeInTheDocument();
    expect(screen.queryByText('Elsewhere.')).toBeNull();
    expect(annotationCallLog()[0]).toEqual({ method: 'GET', path: '/annotations', changeset: CHANGESET });
  });

  it('shows nothing when no annotation is staged', async () => {
    renderWithProviders(<ChangesetAnnotations changesetId={CHANGESET} status="staged" model={null} />);
    // Let the read settle, then nothing was rendered for it.
    await new Promise((r) => setTimeout(r, 50));
    expect(screen.queryByTestId('changeset-annotations')).toBeNull();
  });
});
