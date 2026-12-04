/**
 * c4Link — the Architecture link form: a scope or box named by a model
 * element's id (dotted id or UUID) is read as the C4 box it is, and the link
 * opens the diagram that shows it (#654).
 */

import { describe, it, expect } from 'vitest';

import { C4_SYSTEM_ID } from '@/apps/embedded/data/c4/c4Model';
import { buildC4Model } from '../../helpers/c4Mapped';
import { resolveC4Link, resolveC4Ref } from '@/apps/embedded/data/c4/c4Link';
import { ref, sampleModel } from './fixture';

const { model, n } = sampleModel();
const c4 = buildC4Model(model);
const byEndpoint = new Map(model.nodes.flatMap((x) => [[x.id, x.id] as const, [ref(x), x.id] as const]));
const uuidOf = (id: string) => byEndpoint.get(id);

describe('c4 link: resolving an element id to a C4 box', () => {
  it('keeps a C4 id, and reads a dotted id or a UUID as the box the element is', () => {
    expect(resolveC4Ref(c4, ref(n.app), uuidOf)).toBe(ref(n.app));
    expect(resolveC4Ref(c4, n.app.id, uuidOf)).toBe(ref(n.app));
    expect(resolveC4Ref(c4, ref(n.canvas), uuidOf)).toBe(c4.elementOf.get(n.canvas.id));
  });

  it('reads a person by its own element, not the box the CLI named after another source', () => {
    const personBox = c4.elementOf.get(n.persona.id)!;
    expect(resolveC4Ref(c4, ref(n.persona), uuidOf)).toBe(personBox);
    expect(resolveC4Ref(c4, n.persona.id, uuidOf)).toBe(personBox);
  });

  it('reads an element folded onto a box as that box', () => {
    expect(resolveC4Ref(c4, ref(n.operation), uuidOf)).toBe(ref(n.apiClient));
    expect(resolveC4Link(c4, { level: 'context', scope: null, node: ref(n.operation) }, uuidOf)).toMatchObject({
      level: 'component',
      node: ref(n.apiClient),
    });
  });

  it('is null for an id the model does not hold', () => {
    expect(resolveC4Ref(c4, 'application.applicationcomponent.nothing', uuidOf)).toBeNull();
  });
});

describe('c4 link: the diagram that shows the box', () => {
  it('a component named on the context diagram opens its container\'s component diagram, selected', () => {
    const box = c4.elementOf.get(n.canvas.id)!;
    const to = resolveC4Link(c4, { level: 'context', scope: null, node: ref(n.canvas) }, uuidOf);
    expect(to).toEqual({ level: 'component', scope: c4.byId.get(box)!.parentId, node: box });
  });

  it('a container opens the container diagram, a person the context diagram', () => {
    expect(resolveC4Link(c4, { level: 'context', scope: null, node: ref(n.app) }, uuidOf)).toEqual({
      level: 'container',
      scope: null,
      node: ref(n.app),
    });
    const person = c4.elementOf.get(n.persona.id)!;
    expect(resolveC4Link(c4, { level: 'container', scope: null, node: ref(n.persona) }, uuidOf)).toMatchObject({
      level: 'container',
      node: person,
    });
  });

  it('keeps the diagram the link names when it shows the box, and reads its scope by element id', () => {
    const box = c4.elementOf.get(n.canvas.id)!;
    const scope = c4.byId.get(box)!.parentId!;
    const scopeSource = c4.byId.get(scope)!.sources[0]!;
    const to = resolveC4Link(c4, { level: 'component', scope: scopeSource.id, node: ref(n.canvas) }, uuidOf);
    expect(to).toEqual({ level: 'component', scope, node: box });
  });

  it('leaves an id it cannot place as given, for the view to let go', () => {
    const to = resolveC4Link(c4, { level: 'container', scope: null, node: 'application.applicationcomponent.nothing' }, uuidOf);
    expect(to).toEqual({ level: 'container', scope: null, node: 'application.applicationcomponent.nothing' });
  });

  it('is idempotent: a resolved link resolves to itself', () => {
    const once = resolveC4Link(c4, { level: 'context', scope: null, node: ref(n.canvas) }, uuidOf);
    expect(resolveC4Link(c4, once, uuidOf)).toEqual(once);
    expect(c4.systemId).toBe(C4_SYSTEM_ID);
  });
});
