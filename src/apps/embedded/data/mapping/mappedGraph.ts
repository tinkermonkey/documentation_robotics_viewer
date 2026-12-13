/**
 * mappedGraph — a model read through a spec mapping, as the dr CLI serves it.
 * Pure, no React.
 *
 * A spec mapping says how a DR model reads in another vocabulary (C4 is the
 * first). The mapping and the engine that applies it are the CLI's: the viewer
 * never applies a rule, it asks. Two reads, one answer shape (`MappedGraph`):
 *
 *  - `GET  .../mappings/{id}`  the model the checkout holds.
 *  - `POST .../mappings/{id}`  a model the viewer sends: the model with a
 *    changeset laid over it, or a plan beside what was built (`modelOverlay.ts`
 *    builds those). Nothing is stored.
 *
 * Nothing here is C4 specific: a second mapping needs a presentation, not a
 * second client. The route is newer than this viewer's generated API client, so
 * the wire types are declared here, from the CLI's `MappedGraphSchema`.
 */

import type { ModelDerived } from '../useModel';
import { dottedId } from '../modelGraph';

export interface MappedElement {
  /** The dotted id of its first source, or the mapping's structure id for a synthetic element. */
  id: string;
  /** A kind the mapping declares for its target. */
  kind: string;
  name: string;
  description?: string;
  technology?: string;
  shape?: string;
  parentId: string | null;
  /** UUIDs of the model elements behind it. */
  sources: string[];
  /** Model elements folded onto it, counted by spec node type id. */
  folded: Record<string, number>;
  synthetic?: true;
  /** The element rule (or placement rule) that made it. */
  rule?: string;
  /** For an instance a placement rule made (one per host): the element it is an instance of. */
  instanceOf?: string;
  /** For an instance: the hosting links behind it. */
  linkIds?: string[];
  /** How many instances placements made of this element; unset when none. */
  instanceCount?: number;
}

export interface MappedRelationship {
  /** `sourceId>targetId`. */
  id: string;
  sourceId: string;
  targetId: string;
  /** Arrow label → how many model links carry it. */
  labels: Record<string, number>;
  relations: string[];
  /** The model links behind it. */
  linkIds: string[];
  /** Ids of the derived rules that made it (empty for a direct link). */
  derivedBy: string[];
  rules: string[];
}

/** One interaction of a scenario: an arrow from one mapped element to another, in order. */
export interface MappedSequenceStep {
  /** The gap-free number printed on the arrow (1, 2, 3 …). */
  sequence: number;
  /** Mapped element ids (`elements[].id`). */
  sourceId: string;
  targetId: string;
  label: string;
  /** The model element behind the step (a flow step's dotted id) and its own position in its flow. */
  stepId?: string;
  stepSequence?: number;
  /** The interaction rule that made it (`interaction.opens-view`, `interaction.calls-service`). */
  rule?: string;
  linkIds?: string[];
}

/** A scenario a sequence rule made (the `c4-dynamic` mapping: one per navigation flow). */
export interface MappedSequence {
  id: string;
  name: string;
  description?: string;
  rule?: string;
  /** UUIDs of the model elements behind it. */
  sources?: string[];
  /** Mapped element ids in order of first appearance. */
  participants: string[];
  /** In diagram order. */
  steps: MappedSequenceStep[];
  /** What the mapping left open or did not draw, for a notice. */
  issues?: string[];
}

export interface MappedGraph {
  /** The mapping's id. */
  mapping: string;
  rootId: string | null;
  /** Every synthetic root: the root, or one per environment (a mapping that groups by environment has `rootId` null). Older answers lack it. */
  rootIds?: string[];
  elements: MappedElement[];
  relationships: MappedRelationship[];
  /** Model element UUID → the mapped element it is. */
  elementOf: Record<string, string>;
  /** Model element UUID → the mapped elements it is folded onto. */
  anchorsOf: Record<string, string[]>;
  /** Model elements no rule placed. */
  unplaced: { total: number; byType: Record<string, number> };
  unresolvedLinks: string[];
  /** How many times each rule fired. */
  fired: Record<string, number>;
  /** Placements the model left open, and what the engine added to stand in. */
  issues: string[];
  /** Scenarios, from a mapping with a sequence rule (`c4-dynamic`); absent from the others. Validated by the reader. */
  sequences?: MappedSequence[];
  specVersion: string | null;
  /** What the CLI could not read from the model. */
  sourceIssues: string[];
}

/** A model as the mapping routes take it: `GET .../model`'s nodes and links, each node with its dotted id. */
export interface MappingPayload {
  nodes: Array<{
    id: string;
    path: string;
    type: string;
    layer_id: string;
    name: string;
    description?: string;
    attributes?: Record<string, unknown>;
  }>;
  links: Array<{ id: string; source: string; target: string; type: string }>;
}

/** `model` as the CLI reads it: the viewer's own dotted id for each node, so a mapped element is named as the viewer names it. */
export function toMappingPayload(model: Pick<ModelDerived, 'nodes' | 'links'>): MappingPayload {
  return {
    nodes: model.nodes.map((n) => ({
      id: n.id,
      path: dottedId(n),
      type: n.type,
      layer_id: n.layer_id,
      name: n.name,
      ...(n.description ? { description: n.description } : {}),
      ...(n.attributes ? { attributes: n.attributes } : {}),
    })),
    links: model.links.map((l) => ({ id: l.id, source: l.source, target: l.target, type: l.type })),
  };
}

/** The mapped graph the dr CLI could not give: an older CLI without the route, or an answer that isn't one. */
export class MappingRequestError extends Error {
  /** 0 for an older CLI (no such route) or an unreadable answer. */
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'MappingRequestError';
    this.status = status;
  }
}

const isObject = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);

/** Whether `body` has the parts of a mapped graph every reader needs; anything else is not one. */
export function isMappedGraph(body: unknown): body is MappedGraph {
  return (
    isObject(body) &&
    typeof body.mapping === 'string' &&
    Array.isArray(body.elements) &&
    Array.isArray(body.relationships) &&
    isObject(body.elementOf) &&
    isObject(body.anchorsOf) &&
    isObject(body.unplaced)
  );
}

export function mappedGraphUrl(ref: { project: string; checkout: string }, mappingId: string): string {
  const e = encodeURIComponent;
  return `/api/projects/${e(ref.project)}/checkouts/${e(ref.checkout)}/mappings/${e(mappingId)}`;
}

async function readMappedGraph(response: Response, mappingId: string): Promise<MappedGraph> {
  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  const older = `This dr CLI cannot read the model through the ${mappingId} mapping.`;
  if (!response.ok) {
    const message = isObject(body) && typeof body.error === 'string' ? body.error : undefined;
    // A 404 with a JSON error names a missing mapping; one without is the route itself missing.
    if (response.status === 404 && !message) throw new MappingRequestError(0, older);
    throw new MappingRequestError(response.status, message ?? `Reading the model through ${mappingId} failed (${response.status}).`);
  }
  if (!isMappedGraph(body)) throw new MappingRequestError(0, older);
  return body;
}

/** The checkout's model read through `mappingId`. */
export async function fetchMappedGraph(
  ref: { project: string; checkout: string },
  mappingId: string,
  fetcher: typeof fetch = fetch,
): Promise<MappedGraph> {
  return readMappedGraph(await fetcher(mappedGraphUrl(ref, mappingId), { headers: { Accept: 'application/json' } }), mappingId);
}

/** A model the viewer built (a changeset laid over the checkout's, say) read through `mappingId`. */
export async function postMappedGraph(
  ref: { project: string; checkout: string },
  mappingId: string,
  model: Pick<ModelDerived, 'nodes' | 'links'>,
  fetcher: typeof fetch = fetch,
): Promise<MappedGraph> {
  const response = await fetcher(mappedGraphUrl(ref, mappingId), {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(toMappingPayload(model)),
  });
  return readMappedGraph(response, mappingId);
}

/**
 * A mapping the CLI does not have: the route is missing (an older CLI), or it
 * answers 404 `No spec mapping '<id>'` (a CLI that has the route but not this
 * mapping, as a release before `c4-deployment` does).
 */
export const isMappingMissing = (error: unknown): boolean =>
  error instanceof MappingRequestError && (error.status === 0 || error.status === 404);

/** A mapping read that failed because the CLI is older than the route. */
export const isMappingUnavailable = (error: unknown): boolean => error instanceof MappingRequestError && error.status === 0;
