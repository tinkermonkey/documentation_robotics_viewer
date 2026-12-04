/**
 * MSW server backing the REST surface (`/api/*`) for hook/integration tests.
 *
 * Handlers are fed by the captured fixtures in `tests/fixtures/`. The
 * annotations surface is STATEFUL within a test run (an in-memory store seeded
 * from the fixture) so create/patch/delete/reply mutations can be observed
 * through real cache invalidation + refetch. `resetMswState()` re-seeds it
 * between tests.
 *
 * Paths are matched with a wildcard origin (`*\/api/...`) because the generated
 * API client builds absolute URLs from `window.location.origin` (happy-dom's
 * default), which differs from the test file's perspective.
 */

import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

import model from '../fixtures/model.json';
import spec from '../fixtures/spec.json';
import changesets from '../fixtures/changesets.json';
import changesetDetail from '../fixtures/changeset-detail.json';
import annotationsFixture from '../fixtures/annotations.json';
import { mappingHandlers } from './c4Mapped';

interface AnnotationRecord {
  id: string;
  elementId: string;
  author: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  tags: string[];
  resolved: boolean;
  /** Staged in a changeset (dr CLI 0.12.0): the changeset's name. */
  staged?: { changeset: string };
}

interface ReplyRecord {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

// ── Stateful annotation store (re-seeded per test) ──────────────────────────

let annotationStore: AnnotationRecord[] = [];
let replyStore: Record<string, ReplyRecord[]> = {};
let idCounter = 0;
/** Every annotation call the server saw: what was asked of which changeset. */
let annotationCalls: { method: string; path: string; changeset: string | null }[] = [];

function logAnnotationCall(method: string, request: Request): string | null {
  const url = new URL(request.url);
  const changeset = url.searchParams.get('changeset');
  annotationCalls.push({ method, path: url.pathname.replace(/^.*\/annotations/, '/annotations'), changeset });
  return changeset;
}

/** The annotation calls made since the last reset (method, path under /annotations, `?changeset=`). */
export function annotationCallLog() {
  return annotationCalls;
}

/** Stage an annotation in a changeset (by name), as the dr CLI does for one made while it is active. */
export function seedStagedAnnotation(record: Omit<AnnotationRecord, 'staged' | 'tags' | 'resolved' | 'createdAt'> & Partial<AnnotationRecord>, changeset: string): void {
  annotationStore.push({
    tags: [],
    resolved: false,
    createdAt: '2026-12-03T10:00:00.000Z',
    ...record,
    staged: { changeset },
  });
}

export function resetMswState(): void {
  annotationCalls = [];
  annotationStore = (annotationsFixture.annotations as AnnotationRecord[]).map((a) => ({
    ...a,
    tags: [...a.tags],
  }));
  replyStore = {};
  for (const [annId, replies] of Object.entries(
    annotationsFixture.replies as Record<string, ReplyRecord[]>,
  )) {
    replyStore[annId] = replies.map((r) => ({ ...r }));
  }
  idCounter = 0;
}

resetMswState();

/** Snapshot of the current in-memory annotation list (for assertions). */
export function currentAnnotations(): AnnotationRecord[] {
  return annotationStore;
}

export const handlers = [
  // The dr CLI's spec mappings (C4): the checkout's model, and a model the viewer sends (recorded answers).
  ...mappingHandlers(() => model as never),
  // As today's dr CLI answers: `version` is the API's own, and there is no cliVersion.
  http.get('*/health', () => HttpResponse.json({ status: 'ok', version: '0.1.0' })),

  http.get('*/api/projects/:project/checkouts/:checkout/model', () => HttpResponse.json(model)),

  http.get('*/api/spec', () => HttpResponse.json(spec)),

  http.get('*/api/projects/:project/checkouts/:checkout/changesets', () => HttpResponse.json(changesets)),

  http.get('*/api/projects/:project/checkouts/:checkout/changesets/:id', ({ params }) => {
    // The single committed fixture is returned for any id; the detail hook keys
    // its cache by id, which is what the test verifies.
    return HttpResponse.json({ ...changesetDetail, id: params.id });
  }),

  // An older dr CLI has no /api/tier1: the Tier 1 panel stays hidden. Tests
  // of the panel serve a body from fixtures/tier1.json instead.
  http.get('*/api/projects/:project/checkouts/:checkout/tier1', () => new HttpResponse('404 Not Found', { status: 404 })),

  // ── Annotations: list (filtered by elementId) ─────────────────────────────
  http.get('*/api/projects/:project/checkouts/:checkout/annotations', ({ request }) => {
    const url = new URL(request.url);
    const changeset = logAnnotationCall('GET', request);
    const elementId = url.searchParams.get('elementId');
    // As the dr CLI answers: the base annotations, plus the named changeset's staged ones (marked).
    const visible = annotationStore.filter((a) => !a.staged || (changeset !== null && a.staged.changeset === changeset));
    const annotations = elementId ? visible.filter((a) => a.elementId === elementId) : visible;
    return HttpResponse.json({ annotations });
  }),

  // ── Annotations: create ───────────────────────────────────────────────────
  http.post('*/api/projects/:project/checkouts/:checkout/annotations', async ({ request }) => {
    const body = (await request.json()) as Partial<AnnotationRecord>;
    const changeset = logAnnotationCall('POST', request);
    const record: AnnotationRecord = {
      ...(changeset ? { staged: { changeset } } : {}),
      id: `ann-created-${++idCounter}`,
      elementId: body.elementId ?? '',
      author: body.author ?? 'You',
      content: body.content ?? '',
      createdAt: new Date().toISOString(),
      tags: body.tags ?? [],
      resolved: false,
    };
    annotationStore.push(record);
    return HttpResponse.json(record);
  }),

  // ── Annotations: patch ────────────────────────────────────────────────────
  http.patch('*/api/projects/:project/checkouts/:checkout/annotations/:id', async ({ params, request }) => {
    const body = (await request.json()) as Partial<AnnotationRecord>;
    logAnnotationCall('PATCH', request);
    const record = annotationStore.find((a) => a.id === params.id);
    if (!record) {
      return HttpResponse.json({ error: 'not found' }, { status: 404 });
    }
    if (body.content !== undefined) record.content = body.content;
    if (body.tags !== undefined) record.tags = body.tags;
    if (body.resolved !== undefined) record.resolved = body.resolved;
    record.updatedAt = new Date().toISOString();
    return HttpResponse.json(record);
  }),

  // ── Annotations: delete ───────────────────────────────────────────────────
  http.delete('*/api/projects/:project/checkouts/:checkout/annotations/:id', ({ params, request }) => {
    logAnnotationCall('DELETE', request);
    const idx = annotationStore.findIndex((a) => a.id === params.id);
    if (idx === -1) {
      return HttpResponse.json({ error: 'not found' }, { status: 404 });
    }
    annotationStore.splice(idx, 1);
    return HttpResponse.json({ deleted: true });
  }),

  // ── Annotations: replies (list + create) ──────────────────────────────────
  http.get('*/api/projects/:project/checkouts/:checkout/annotations/:id/replies', ({ params, request }) => {
    logAnnotationCall('GET', request);
    const replies = replyStore[params.id as string] ?? [];
    return HttpResponse.json({ replies });
  }),

  http.post('*/api/projects/:project/checkouts/:checkout/annotations/:id/replies', async ({ params, request }) => {
    const body = (await request.json()) as Partial<ReplyRecord>;
    logAnnotationCall('POST', request);
    const record: ReplyRecord = {
      id: `reply-created-${++idCounter}`,
      author: body.author ?? 'You',
      content: body.content ?? '',
      createdAt: new Date().toISOString(),
    };
    (replyStore[params.id as string] ??= []).push(record);
    return HttpResponse.json(record);
  }),
];

export const mswServer = setupServer(...handlers);
