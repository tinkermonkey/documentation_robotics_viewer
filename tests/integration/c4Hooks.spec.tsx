// @vitest-environment happy-dom
/**
 * c4Hooks — the C4 model as the app reads it: the dr CLI's `c4` mapping through
 * the mapping routes (msw serves recorded answers), adapted by c4Model.ts. The
 * hooks, the generated client and the routes are the real ones.
 */

import { describe, it, expect } from 'vitest';
import { waitFor } from '@testing-library/react';

import { useC4Model, useC4Overlay } from '@/apps/embedded/data/c4/useC4Model';
import { isEmptyC4 } from '@/apps/embedded/data/c4/c4Model';
import { mswServer } from '../helpers/mswServer';
import { http, HttpResponse } from 'msw';
import { renderHookWithClient } from '../helpers/renderHookWithClient';
import { mappedGraphOf } from '../helpers/c4Mapped';
import model from '../fixtures/model.json';
import changesets from '../fixtures/changesets.json';

describe('useC4Model', () => {
  it('draws the system alone while the mapped graph is on its way, then the CLI\'s reading of the model', async () => {
    const { result } = renderHookWithClient(() => useC4Model());
    expect(result.current.isLoading).toBe(true);
    expect(isEmptyC4(result.current.model)).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.isError).toBe(false);
    const expected = mappedGraphOf(model as never);
    expect(result.current.model.elements.map((e) => e.id)).toEqual(expected.elements.map((e) => e.id));
    expect(isEmptyC4(result.current.model)).toBe(false);
  });

  it('reports an older CLI without the route as an error, with the system alone to draw', async () => {
    mswServer.use(http.get('*/api/projects/:project/checkouts/:checkout/mappings/:id', () => new HttpResponse('Not Found', { status: 404 })));
    const { result } = renderHookWithClient(() => useC4Model());
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(isEmptyC4(result.current.model)).toBe(true);
  });
});

describe('useC4Overlay', () => {
  it('is nothing with no changeset', async () => {
    const { result } = renderHookWithClient(() => useC4Overlay(null));
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.overlay).toBeNull();
    expect(result.current.key).toBe('');
  });

  it('reads the model with the changeset reverted (it is applied) through the mapping, and diffs it', async () => {
    const id = Object.keys(changesets.changesets)[0];
    const { result } = renderHookWithClient(() => useC4Overlay(id));
    await waitFor(() => expect(result.current.overlay).not.toBeNull(), { timeout: 5000 });
    const overlay = result.current.overlay!;
    expect(result.current.error).toBeNull();
    // The fixture changeset is committed: its overlay reads before → current.
    expect(overlay.mode).toBe('revert');
    expect(overlay.after.elements.map((e) => e.id)).toEqual(mappedGraphOf(model as never).elements.map((e) => e.id));
    expect(overlay.union.elements.length).toBeGreaterThanOrEqual(overlay.after.elements.length);
  });
});
