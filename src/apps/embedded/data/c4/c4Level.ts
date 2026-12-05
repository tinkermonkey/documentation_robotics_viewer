/**
 * The C4 levels the Architecture view draws. Dependency-free on purpose, so
 * `uiStore` can name a level without importing the transform (as
 * `followDepth.ts` does for the inspector's follow depth).
 */
export type C4Level = 'context' | 'container' | 'component';

export const C4_LEVELS: readonly C4Level[] = ['context', 'container', 'component'];

/**
 * What the Architecture view can be on: a C4 level, or the Deployment diagram (a second reading of the model, the
 * dr CLI's `c4-deployment` mapping, with the environment as its scope). `uiStore.c4Level` and `?level=` hold one.
 */
export type ArchitectureLevel = C4Level | 'deployment';

export const ARCHITECTURE_LEVELS: readonly ArchitectureLevel[] = [...C4_LEVELS, 'deployment'];

/** Whether a diagram at `level` has a scope: a Component diagram's container, a Deployment diagram's environment. */
export const levelHasScope = (level: ArchitectureLevel): boolean => level === 'component' || level === 'deployment';

/** An Architecture level from untyped input (a URL param), or null. */
export function parseArchitectureLevel(value: unknown): ArchitectureLevel | null {
  return typeof value === 'string' && (ARCHITECTURE_LEVELS as readonly string[]).includes(value) ? (value as ArchitectureLevel) : null;
}

/** A level from untyped input (a URL param), or null. */
export function parseC4Level(value: unknown): C4Level | null {
  return typeof value === 'string' && (C4_LEVELS as readonly string[]).includes(value) ? (value as C4Level) : null;
}
