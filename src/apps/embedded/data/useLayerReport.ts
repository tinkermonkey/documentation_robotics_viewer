/**
 * useLayerReport — a layer's report from the dr CLI's
 * `GET /api/projects/{project}/checkouts/{checkout}/layers/{layerName}/report` (#1853), for the
 * analysis sections of the layer page (#1843).
 *
 * An older dr CLI has no such route: a 404/405/501, or a body that isn't a report, reads as
 * `unavailable` and the page shows no report sections. The query is keyed under the scoped
 * operation id, so the live model update that refetches the model refetches it too.
 *
 * The classified-relationships table is a page; `showMoreRelationships` grows the page the next
 * read asks for (the server caps one page at 1000).
 */

import { useQuery } from '@tanstack/react-query';
import { create } from 'zustand';
import { ApiError, getApiClient } from '../../../core/services/generatedApiClient';
import { SCOPED_QUERY, scopedKey, useCheckoutRef } from './checkoutScope';
import { toLayerReport, type LayerReport } from './layerReport';

const FIRST_PAGE = 100;
const MAX_PAGE = 1000;

interface LimitStore {
  limits: Record<string, number>;
}

const useLimits = create<LimitStore>(() => ({ limits: {} }));

/** Ask for a bigger page of a layer's classified relationships. */
export function showMoreRelationships(layerId: string): void {
  useLimits.setState((s) => ({
    limits: { ...s.limits, [layerId]: Math.min(MAX_PAGE, (s.limits[layerId] ?? FIRST_PAGE) * 2) },
  }));
}

export function isLayerReportUnavailable(error: unknown): boolean {
  if (error instanceof ApiError) return error.status === 404 || error.status === 405 || error.status === 501;
  return error instanceof SyntaxError;
}

/** The layer's report, or undefined while loading, unavailable or off a checkout route. */
export function useLayerReport(layerId: string | null, enabled: boolean): LayerReport | undefined {
  const ref = useCheckoutRef();
  const limit = useLimits((s) => (layerId ? s.limits[layerId] : undefined) ?? FIRST_PAGE);
  const query = useQuery({
    queryKey: scopedKey(SCOPED_QUERY.layerReport, ref, layerId, limit),
    enabled: enabled && !!ref && !!layerId,
    queryFn: async () =>
      toLayerReport(
        await getApiClient().getapiprojectsprojectcheckoutscheckoutlayerslayerNamereport(
          ref!.project,
          ref!.checkout,
          layerId!,
          { limit: String(limit) },
        ),
      ),
    retry: (failures: number, error: unknown) => !isLayerReportUnavailable(error) && failures < 1,
    // Keep the shown rows while a bigger page loads.
    placeholderData: (previous) => previous,
  });
  return query.data ?? undefined;
}
