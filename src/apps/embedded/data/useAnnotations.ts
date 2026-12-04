/**
 * useAnnotations — thin React Query hooks over the kept generated API client for
 * the annotations REST surface (list + CRUD + replies) of the checkout the
 * route names: `/api/projects/{project}/checkouts/{checkout}/annotations...`.
 *
 * The generated `useGetapiannotations` hook ignores the `elementId` filter and
 * uses a single fixed query key, so these hooks call the shared `getApiClient()`
 * singleton directly (same base URL + `Authorization: Bearer` header + the global
 * fetch interceptor) while keying the cache by `elementId`. Mutations invalidate
 * the affected element's list (and the annotation's replies) so the inspector
 * section re-fetches without manual refresh.
 *
 * Staged annotations (dr CLI 0.12.0, #649): while a changeset is active the CLI
 * stages an annotation in the changeset's own `annotations/` folder instead of
 * the base one, and it lands with the plan. The routes take an optional
 * `?changeset=` (id or name; default: the active changeset, else the base).
 * A list read carries the base annotations plus the named (or active)
 * changeset's, each staged one marked `staged: { changeset }`. Writes to a
 * staged annotation (edit, resolve, delete, reply) name that changeset, so they
 * stay in its folder whichever changeset is active; a NEW comment is staged in
 * the changeset the caller names (the open, staged one) or else wherever the
 * server's default says. An older CLI ignores `changeset` and marks nothing.
 *
 * `elementId` is the canonical DOTTED id (`{layer}.{type}.{slug(name)}`) derived
 * via `dottedId(node)` — NOT the node UUID (verified against a live POST). Author
 * defaults to a constant since this build has no user identity (auth is off).
 */

import { useEffect } from 'react';
import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { getApiClient } from '../../../core/services/generatedApiClient';
import { websocketClient } from '../services/websocketClient';
import { isForCheckout, useCheckoutRef, type CheckoutRef } from './checkoutScope';

/** The checkout a write goes to; a write is never sent without one. */
function requireRef(ref: CheckoutRef | null): CheckoutRef {
  if (!ref) throw new Error('No checkout is open.');
  return ref;
}

/** Author used for created annotations/replies (no user identity in this build). */
export const ANNOTATION_AUTHOR = 'You';

export interface AnnotationReply {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface Annotation {
  id: string;
  elementId: string;
  author: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  tags: string[];
  resolved: boolean;
  replies?: AnnotationReply[];
  /** Set when the annotation is staged in a changeset: it lands with that plan and is discarded with it. */
  staged?: { changeset: string };
}

interface AnnotationsListResponse {
  annotations?: Annotation[];
}

interface RepliesResponse {
  replies?: AnnotationReply[];
}

/** Tag segment validation, mirroring the API contract. */
const TAG_RE = /^[a-z0-9][a-z0-9-]*[a-z0-9]$|^[a-z0-9]$/;

export function isValidTag(tag: string): boolean {
  return TAG_RE.test(tag);
}

/**
 * React Query key for an element's annotation list in one checkout. With a
 * changeset it extends the same key, so invalidating the element's list
 * refetches every changeset's view of it.
 */
export function annotationsKey(
  ref: CheckoutRef | null,
  elementId: string | null | undefined,
  changeset?: string | null,
) {
  const base = ['annotations', ref?.project ?? '', ref?.checkout ?? '', elementId ?? ''] as const;
  return changeset ? ([...base, changeset] as const) : base;
}

/** The element slot of a changeset-wide list's key: no element id is ever empty. */
const CHANGESET_WIDE = '';

/** React Query key for every annotation staged in one changeset (all elements). */
export function changesetAnnotationsKey(ref: CheckoutRef | null, changeset: string | null | undefined) {
  return annotationsKey(ref, CHANGESET_WIDE, changeset ?? '*');
}

/** Every changeset-wide list of the checkout (what a write or a broadcast may have changed). */
function changesetAnnotationsPrefix(ref: CheckoutRef | null) {
  return annotationsKey(ref, CHANGESET_WIDE);
}

/** What the `changeset` query parameter is, left out when no changeset is named. */
function changesetQuery(changeset: string | undefined): { changeset?: string } | undefined {
  return changeset ? { changeset } : undefined;
}

/** React Query key for one annotation's replies in one checkout. */
export function repliesKey(ref: CheckoutRef | null, annotationId: string) {
  return ['annotation-replies', ref?.project ?? '', ref?.checkout ?? '', annotationId] as const;
}

/**
 * Annotations for a single element, filtered server-side by `elementId`. Disabled
 * until `elementId` is set, so entering the inspector with nothing selected (or a
 * SPEC node) issues no request.
 */
export function useAnnotations(elementId: string | null | undefined, changeset?: string) {
  const ref = useCheckoutRef();
  return useQuery({
    queryKey: annotationsKey(ref, elementId, changeset),
    enabled: Boolean(elementId) && !!ref,
    queryFn: async (): Promise<Annotation[]> => {
      const { project, checkout } = requireRef(ref);
      const data = (await getApiClient().getapiprojectsprojectcheckoutscheckoutannotations(project, checkout, {
        elementId: elementId as string,
        ...changesetQuery(changeset),
      })) as AnnotationsListResponse;
      return data.annotations ?? [];
    },
  });
}

/**
 * The annotations staged in one changeset, on any element (the ones the plan
 * does not change too): the list read with that changeset named, cut to the
 * annotations it marks staged. Works for a landed changeset (its folder keeps
 * the staged copies as its record). Disabled with no changeset id; an older
 * CLI that ignores `changeset` marks nothing, so the list is empty.
 */
export function useChangesetAnnotations(changeset: string | null | undefined) {
  const ref = useCheckoutRef();
  return useQuery({
    queryKey: changesetAnnotationsKey(ref, changeset),
    enabled: Boolean(changeset) && !!ref,
    queryFn: async (): Promise<Annotation[]> => {
      const { project, checkout } = requireRef(ref);
      const data = (await getApiClient().getapiprojectsprojectcheckoutscheckoutannotations(project, checkout, {
        changeset: changeset as string,
      })) as AnnotationsListResponse;
      return (data.annotations ?? []).filter((a) => a.staged);
    },
  });
}

/**
 * Replies for one annotation. The list endpoint does not embed replies, so they
 * are fetched per annotation (enabled by default; the section only mounts a
 * reply query for annotations it renders).
 */
export function useReplies(annotationId: string, enabled = true, changeset?: string) {
  const ref = useCheckoutRef();
  return useQuery({
    queryKey: repliesKey(ref, annotationId),
    enabled: enabled && !!ref,
    queryFn: async (): Promise<AnnotationReply[]> => {
      const { project, checkout } = requireRef(ref);
      const data = (await getApiClient().getapiprojectsprojectcheckoutscheckoutannotationsannotationIdreplies(
        project,
        checkout,
        annotationId,
        changesetQuery(changeset),
      )) as RepliesResponse;
      return data.replies ?? [];
    },
  });
}

export interface CreateAnnotationInput {
  elementId: string;
  content: string;
  tags?: string[];
  author?: string;
  /** The staged changeset to stage it in (id or name); default: the server's active changeset, else the base. */
  changeset?: string;
}

/** POST a new annotation, then invalidate the element's list. */
export function useCreateAnnotation() {
  const queryClient = useQueryClient();
  const ref = useCheckoutRef();
  return useMutation({
    mutationFn: (input: CreateAnnotationInput): Promise<Annotation> =>
      getApiClient().postapiprojectsprojectcheckoutscheckoutannotations(
        requireRef(ref).project,
        requireRef(ref).checkout,
        changesetQuery(input.changeset),
        {
          elementId: input.elementId,
          author: input.author ?? ANNOTATION_AUTHOR,
          content: input.content,
          tags: input.tags ?? [],
        },
      ) as Promise<Annotation>,
    onSuccess: (_data, input) => {
      queryClient.invalidateQueries({ queryKey: annotationsKey(ref, input.elementId) });
      queryClient.invalidateQueries({ queryKey: changesetAnnotationsPrefix(ref) });
    },
  });
}

export interface UpdateAnnotationInput {
  id: string;
  elementId: string;
  /** The changeset holding it, for a staged annotation (its `staged.changeset`). */
  changeset?: string;
  content?: string;
  tags?: string[];
  resolved?: boolean;
}

/** PATCH an annotation (content/tags/resolved), then invalidate its element list. */
export function useUpdateAnnotation() {
  const queryClient = useQueryClient();
  const ref = useCheckoutRef();
  return useMutation({
    mutationFn: (input: UpdateAnnotationInput): Promise<Annotation> => {
      const { project, checkout } = requireRef(ref);
      const body: Record<string, unknown> = {};
      if (input.content !== undefined) body.content = input.content;
      if (input.tags !== undefined) body.tags = input.tags;
      if (input.resolved !== undefined) body.resolved = input.resolved;
      return getApiClient().patchapiprojectsprojectcheckoutscheckoutannotationsannotationId(
        project,
        checkout,
        input.id,
        changesetQuery(input.changeset),
        body,
      ) as Promise<Annotation>;
    },
    onSuccess: (_data, input) => {
      queryClient.invalidateQueries({ queryKey: annotationsKey(ref, input.elementId) });
      queryClient.invalidateQueries({ queryKey: changesetAnnotationsPrefix(ref) });
    },
  });
}

export interface DeleteAnnotationInput {
  id: string;
  elementId: string;
  /** The changeset holding it, for a staged annotation (its `staged.changeset`). */
  changeset?: string;
}

/** DELETE an annotation, then invalidate its element list. */
export function useDeleteAnnotation() {
  const queryClient = useQueryClient();
  const ref = useCheckoutRef();
  return useMutation({
    mutationFn: (input: DeleteAnnotationInput): Promise<unknown> =>
      getApiClient().deleteapiprojectsprojectcheckoutscheckoutannotationsannotationId(
        requireRef(ref).project,
        requireRef(ref).checkout,
        input.id,
        changesetQuery(input.changeset),
      ),
    onSuccess: (_data, input) => {
      queryClient.invalidateQueries({ queryKey: annotationsKey(ref, input.elementId) });
      queryClient.invalidateQueries({ queryKey: changesetAnnotationsPrefix(ref) });
    },
  });
}

export interface AddReplyInput {
  annotationId: string;
  content: string;
  author?: string;
  /** The changeset holding the annotation, for a staged one: the reply stays staged with it. */
  changeset?: string;
}

/** POST a reply, then invalidate that annotation's replies. */
export function useAddReply() {
  const queryClient = useQueryClient();
  const ref = useCheckoutRef();
  return useMutation({
    mutationFn: (input: AddReplyInput): Promise<AnnotationReply> =>
      getApiClient().postapiprojectsprojectcheckoutscheckoutannotationsannotationIdreplies(
        requireRef(ref).project,
        requireRef(ref).checkout,
        input.annotationId,
        changesetQuery(input.changeset),
        {
          author: input.author ?? ANNOTATION_AUTHOR,
          content: input.content,
        },
      ) as Promise<AnnotationReply>,
    onSuccess: (_data, input) => {
      queryClient.invalidateQueries({ queryKey: repliesKey(ref, input.annotationId) });
      queryClient.invalidateQueries({ queryKey: changesetAnnotationsPrefix(ref) });
    },
  });
}

// ─── Live updates ─────────────────────────────────────────────────────────────

/** The server's annotation broadcasts (see the CLI's `diffAnnotation` / `syncAnnotations`). */
export const ANNOTATION_ADDED_EVENT = 'annotation.added';
export const ANNOTATION_UPDATED_EVENT = 'annotation.updated';
export const ANNOTATION_REPLY_ADDED_EVENT = 'annotation.reply.added';
export const ANNOTATION_DELETED_EVENT = 'annotation.deleted';

interface AnnotationBroadcast {
  annotationId?: string;
  elementId?: string;
  /** Set when the annotation is staged in a changeset (dr CLI 0.12.0). */
  changeset?: string;
  replyId?: string;
  timestamp?: string;
}

/**
 * Refetch annotations when the `dr visualize` server announces a change to
 * them. The REST routes and its file watcher broadcast `annotation.added`,
 * `annotation.updated`, `annotation.reply.added` and `annotation.deleted`, so
 * comments an agent writes through the MCP tools (or another tab, or the CLI)
 * show up without a reload. Every handler only invalidates, so the echo of the
 * viewer's own writes just refetches — nothing is inserted twice.
 * `annotation.updated` and `annotation.deleted` carry no `elementId`, so they
 * refetch every element's list. Mount once (AppShell).
 */
export function useLiveAnnotationUpdates() {
  const queryClient = useQueryClient();
  const ref = useCheckoutRef();
  useEffect(() => {
    if (!ref) return;
    const refetchAllLists = () =>
      queryClient.invalidateQueries({ queryKey: ['annotations', ref.project, ref.checkout] });

    const onAdded = (data: unknown) => {
      if (!isForCheckout(data, ref)) return;
      const { elementId } = (data ?? {}) as AnnotationBroadcast;
      if (elementId) {
        queryClient.invalidateQueries({ queryKey: annotationsKey(ref, elementId) });
        // A staged annotation shows in its changeset's list whichever element it is on.
        queryClient.invalidateQueries({ queryKey: changesetAnnotationsPrefix(ref) });
      } else {
        refetchAllLists();
      }
    };
    const onUpdated = (data: unknown) => {
      if (!isForCheckout(data, ref)) return;
      refetchAllLists();
    };
    const onReplyAdded = (data: unknown) => {
      if (!isForCheckout(data, ref)) return;
      const { annotationId } = (data ?? {}) as AnnotationBroadcast;
      if (annotationId) {
        queryClient.invalidateQueries({ queryKey: repliesKey(ref, annotationId) });
      }
      queryClient.invalidateQueries({ queryKey: changesetAnnotationsPrefix(ref) });
    };
    const onDeleted = (data: unknown) => {
      if (!isForCheckout(data, ref)) return;
      const { annotationId } = (data ?? {}) as AnnotationBroadcast;
      // Refetch the lists first, then drop the replies only if nothing shows
      // them any more: removing a query that a mounted thread still observes
      // makes it refetch, and the deleted annotation's replies are a 404.
      void refetchAllLists().then(() => {
        if (annotationId) {
          queryClient.removeQueries({ queryKey: repliesKey(ref, annotationId), type: 'inactive' });
        }
      });
    };

    websocketClient.on(ANNOTATION_ADDED_EVENT, onAdded);
    websocketClient.on(ANNOTATION_UPDATED_EVENT, onUpdated);
    websocketClient.on(ANNOTATION_REPLY_ADDED_EVENT, onReplyAdded);
    websocketClient.on(ANNOTATION_DELETED_EVENT, onDeleted);
    return () => {
      websocketClient.off(ANNOTATION_ADDED_EVENT, onAdded);
      websocketClient.off(ANNOTATION_UPDATED_EVENT, onUpdated);
      websocketClient.off(ANNOTATION_REPLY_ADDED_EVENT, onReplyAdded);
      websocketClient.off(ANNOTATION_DELETED_EVENT, onDeleted);
    };
  }, [queryClient, ref]);
}
