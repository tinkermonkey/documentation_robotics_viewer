/**
 * The Architecture link form, read (viewer #654, documentation_robotics#1430).
 *
 * The dr CLI's `viewer_link` names a diagram by MODEL element ids:
 * `architecture/diagram?level=&scope=<element id>&node=<element id>`, where an
 * element id is the dotted id an agent knows (or a UUID), not a C4 element id.
 * The viewer holds no C4 rule: the C4 model's `elementOf` / `anchorsOf` (what
 * the CLI's mapping placed) say which C4 box an element is, or is folded onto.
 * Pure: no router, no store.
 */

import type { C4Level } from './c4Level';
import { C4_SYSTEM_ID, type C4Model } from './c4Model';
import { buildC4View } from './c4Views';

/** What a diagram link names (any part may be a model element id, a C4 id, or absent). */
export interface C4LinkTarget {
  level: C4Level;
  scope: string | null;
  node: string | null;
}

/**
 * The C4 element an id stands for: a C4 id as it is, else a model element
 * (dotted id or UUID) through the box it is, or the first box it is folded onto.
 * `uuidOf` maps a dotted id to a UUID for elements the C4 model doesn't name
 * (a folded one). Null when the id is none of these.
 */
export function resolveC4Ref(model: C4Model, id: string, uuidOf?: (id: string) => string | undefined): string | null {
  if (model.byId.has(id)) return id;
  let uuid: string | undefined;
  if (model.elementOf.has(id) || model.anchorsOf.has(id)) uuid = id;
  else {
    for (const element of model.elements) {
      const source = element.sources.find((s) => s.ref === id);
      if (source) {
        uuid = source.id;
        break;
      }
    }
    uuid ??= uuidOf?.(id);
  }
  if (!uuid) return null;
  return model.elementOf.get(uuid) ?? model.anchorsOf.get(uuid)?.[0] ?? null;
}

/** The diagram that shows `id`: the Context one for people, systems and externals, else its parent's. */
function diagramOf(model: C4Model, id: string): { level: C4Level; scope: string | null } {
  const element = model.byId.get(id);
  if (!element) return { level: 'context', scope: null };
  if (element.kind === 'person' || element.kind === 'system' || element.kind === 'external-system') {
    return { level: 'context', scope: null };
  }
  const parent = element.parentId;
  if (!parent || parent === model.systemId || parent === C4_SYSTEM_ID) return { level: 'container', scope: null };
  return { level: 'component', scope: parent };
}

/**
 * Reads a link's level, scope and node as C4 ids, and moves it to the diagram
 * that shows the box when the one it names doesn't. A scope or node that
 * resolves to nothing is returned as given (the diagram's own fallbacks and the
 * selection check handle it).
 */
export function resolveC4Link(
  model: C4Model,
  target: C4LinkTarget,
  uuidOf?: (id: string) => string | undefined,
): C4LinkTarget {
  const scope = target.scope ? (resolveC4Ref(model, target.scope, uuidOf) ?? target.scope) : null;
  const node = target.node ? resolveC4Ref(model, target.node, uuidOf) : null;
  if (!node) return { level: target.level, scope: target.level === 'component' ? scope : null, node: target.node };
  const named = buildC4View(model, target.level, scope);
  if (named.elements.some((e) => e.id === node)) {
    return { level: target.level, scope: target.level === 'component' ? scope : null, node };
  }
  const shown = diagramOf(model, node);
  return { ...shown, node };
}
