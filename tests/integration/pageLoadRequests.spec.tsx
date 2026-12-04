// @vitest-environment happy-dom
/**
 * One page load asks for projects, checkouts and changesets once (#665).
 *
 * Several components read the same lists (the picker, the nav tree, the inbox,
 * the canvas, the chat panel). They share one query per list, so mounting them
 * all together sends one request for each, not one per component.
 */
import { createElement, type ReactNode } from 'react';
import { render, waitFor } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { http, HttpResponse } from 'msw';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { createApiQueryClient } from '@/core/services/generatedApiClient';
import { useChangeset, useChangesets } from '@/apps/embedded/data/useChangesets';
import { useProjectCheckouts, useProjects } from '@/apps/embedded/data/useProjects';
import { useCheckoutStore } from '@/apps/embedded/stores/checkoutStore';
import { mswServer } from '../helpers/mswServer';

const PROJECT = 'viewer';
const CHECKOUT = 'main';

function Consumer() {
  useProjects();
  useProjectCheckouts(PROJECT);
  const { derived } = useChangesets();
  useChangeset(derived.list[0]?.id ?? null);
  return null;
}

function counted() {
  const seen: Record<string, number> = {};
  mswServer.events.on('request:start', ({ request }) => {
    const { pathname } = new URL(request.url);
    if (!pathname.startsWith('/api/')) return;
    const key = pathname.replace(/changeset-[\w-]+/, '<id>');
    seen[key] = (seen[key] ?? 0) + 1;
  });
  return seen;
}

beforeEach(() => {
  useCheckoutStore.getState().setRef({ project: PROJECT, checkout: CHECKOUT });
  mswServer.use(
    http.get('*/api/projects', () =>
      HttpResponse.json({ projects: [{ name: PROJECT, repository: '/r', checkouts: [{ name: CHECKOUT }] }] }),
    ),
    http.get('*/api/projects/:project/checkouts', () => HttpResponse.json({ checkouts: [{ name: CHECKOUT }] })),
  );
});

afterEach(() => {
  mswServer.events.removeAllListeners();
  useCheckoutStore.getState().setRef(null);
});

describe('a page load', () => {
  it('asks for projects, checkouts and changesets once, however many components read them', async () => {
    const seen = counted();
    const client = createApiQueryClient();
    const wrap = (children: ReactNode) => createElement(QueryClientProvider, { client }, children);

    render(wrap(createElement('div', null, ...Array.from({ length: 6 }, (_, i) => createElement(Consumer, { key: i })))));

    const scoped = `/api/projects/${PROJECT}/checkouts/${CHECKOUT}`;
    await waitFor(() => expect(seen[`${scoped}/changesets/<id>`]).toBe(1));
    expect(seen['/api/projects']).toBe(1);
    expect(seen[`/api/projects/${PROJECT}/checkouts`]).toBe(1);
    expect(seen[`${scoped}/changesets`]).toBe(1);
  });
});
