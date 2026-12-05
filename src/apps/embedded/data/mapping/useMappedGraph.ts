/**
 * useMappedGraph — a model read through a spec mapping, through React Query.
 *
 *  - `useMappedGraph(id)`: the checkout's model (`GET .../mappings/{id}`),
 *    refetched when the server announces a model change (`useLiveModelUpdates`).
 *  - `useMappedModel(id, model, key)`: a model the viewer built, sent to the same
 *    mapping (`POST`): the model with a changeset laid over it, or a plan beside
 *    what was built. `key` names what the model is (the changeset and its
 *    revision), `model` is only what is sent: the answer is cached per base
 *    model and `key`, so every caller of one overlay shares one request.
 *
 * An older dr CLI without the routes reads as an error the caller can tell
 * (`isMappingUnavailable`) and isn't asked again.
 */

import { useQuery } from '@tanstack/react-query';
import type { ModelDerived } from '../useModel';
import { useCheckoutRef } from '../checkoutScope';
import { fetchMappedGraph, isMappingMissing, isMappingUnavailable, postMappedGraph, type MappedGraph } from './mappedGraph';

export const MAPPED_GRAPH_KEY = 'mapped-graph';

const STALE_MS = 5 * 60 * 1000;
const retry = (failures: number, error: unknown) => !isMappingUnavailable(error) && !isMappingMissing(error) && failures < 1;

export function useMappedGraph(mappingId: string): { graph: MappedGraph | undefined; isLoading: boolean; error: unknown } {
  const ref = useCheckoutRef();
  const query = useQuery({
    queryKey: [MAPPED_GRAPH_KEY, ref?.project, ref?.checkout, mappingId, 'checkout'],
    queryFn: () => fetchMappedGraph(ref!, mappingId),
    enabled: !!ref,
    staleTime: STALE_MS,
    retry,
  });
  return { graph: query.data, isLoading: !!ref && query.isLoading, error: query.error };
}

/** A number for an object that stays the same while the object does: a cache key for a payload that is not serializable. */
const stamps = new WeakMap<object, number>();
let lastStamp = 0;
export function stampOf(value: object): number {
  let stamp = stamps.get(value);
  if (!stamp) stamps.set(value, (stamp = ++lastStamp));
  return stamp;
}

export function useMappedModel(
  mappingId: string,
  base: Pick<ModelDerived, 'nodes'> | null,
  model: Pick<ModelDerived, 'nodes' | 'links'> | null,
  key: string,
): { graph: MappedGraph | undefined; isLoading: boolean; error: unknown } {
  const ref = useCheckoutRef();
  const enabled = !!ref && !!model && !!base;
  const query = useQuery({
    queryKey: [MAPPED_GRAPH_KEY, ref?.project, ref?.checkout, mappingId, 'sent', key, base ? stampOf(base.nodes) : 0],
    queryFn: () => postMappedGraph(ref!, mappingId, model!),
    enabled,
    // The key says what was sent; a new revision or a new base model is a new key.
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry,
  });
  return { graph: enabled ? query.data : undefined, isLoading: enabled && query.isLoading, error: enabled ? query.error : null };
}
