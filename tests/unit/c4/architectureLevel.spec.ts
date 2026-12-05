import { describe, it, expect } from 'vitest';
import { levelHasScope, parseArchitectureLevel, parseC4Level } from '@/apps/embedded/data/c4/c4Level';
import { c4CanvasKey } from '@/apps/embedded/ui/graphViewport';

describe('architecture level', () => {
  it('reads deployment as a level of the Architecture view, not of C4', () => {
    expect(parseArchitectureLevel('deployment')).toBe('deployment');
    expect(parseC4Level('deployment')).toBeNull();
    expect(parseArchitectureLevel('nope')).toBeNull();
    expect(parseArchitectureLevel('component')).toBe('component');
  });

  it('gives a Component diagram its container and a Deployment diagram its environment as the scope', () => {
    expect(levelHasScope('component')).toBe(true);
    expect(levelHasScope('deployment')).toBe(true);
    expect(levelHasScope('container')).toBe(false);
  });

  it('keys each environment diagram apart, so a viewport never crosses environments', () => {
    const key = (scope: string) => c4CanvasKey({ c4Level: 'deployment', c4Scope: scope, c4ChangesetId: null, c4BuiltId: null });
    expect(key('environment:production')).not.toBe(key('environment:staging'));
  });
});
