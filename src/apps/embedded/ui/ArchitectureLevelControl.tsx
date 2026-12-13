/**
 * ArchitectureLevelControl — the Architecture view's level control: the three
 * C4 levels, the Deployment and Dynamic diagrams, Coverage and Navigation. One control for both canvases, so the
 * header reads the same wherever the view is.
 */
import { SegmentedControl } from '@tinkermonkey/heimdall-ui';
import type { ArchitectureLevel } from '../data/c4/c4Level';

export const LEVEL_OPTIONS: { value: ArchitectureLevel; label: string }[] = [
  { value: 'context', label: 'Context' },
  { value: 'container', label: 'Containers' },
  { value: 'component', label: 'Components' },
  { value: 'deployment', label: 'Deployment' },
  { value: 'dynamic', label: 'Dynamic' },
  { value: 'coverage', label: 'Coverage' },
  { value: 'navigation', label: 'Navigation' },
];

export function ArchitectureLevelControl({ level, onChange }: { level: ArchitectureLevel; onChange: (level: ArchitectureLevel) => void }) {
  return (
    <SegmentedControl
      value={level}
      onChange={(v) => onChange(v as ArchitectureLevel)}
      options={LEVEL_OPTIONS}
      aria-label="C4 level"
      data-testid="c4-level-control"
    />
  );
}
