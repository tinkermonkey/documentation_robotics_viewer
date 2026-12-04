// @vitest-environment happy-dom
/**
 * ErrorState — what happened, what to do, a way back, and the id asked for,
 * copyable (#669).
 */

import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ErrorState } from '@/apps/embedded/ui/ErrorState';

describe('ErrorState', () => {
  it('says what happened, what to do, offers the way back and echoes the id asked for', () => {
    const back = vi.fn();
    render(
      <ErrorState
        variant="page"
        data-testid="e"
        title="No element with this id"
        lead="The model has no element api.operation.nope."
        asked={{ label: 'Element id', value: 'api.operation.nope' }}
        actions={<button onClick={back}>Open the model</button>}
      >
        Open the model and search for it.
      </ErrorState>,
    );
    const alert = screen.getByRole('alert');
    expect(alert).toHaveAttribute('data-testid', 'e');
    expect(screen.getByRole('heading', { name: 'No element with this id' })).toBeInTheDocument();
    expect(alert).toHaveTextContent('The model has no element api.operation.nope.');
    expect(alert).toHaveTextContent('Open the model and search for it.');
    expect(screen.getByTestId('error-asked-value')).toHaveTextContent('api.operation.nope');
    fireEvent.click(screen.getByText('Open the model'));
    expect(back).toHaveBeenCalled();
  });

  it('copies the id and says so', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<ErrorState title="t" lead="l" asked={{ label: 'Changeset id', value: 'cs-1' }} />);
    fireEvent.click(screen.getByTestId('error-asked-copy'));
    expect(writeText).toHaveBeenCalledWith('cs-1');
    await waitFor(() => expect(screen.getByTestId('error-asked-copy')).toHaveTextContent('Copied'));
    expect(screen.getByRole('status')).toHaveTextContent('Changeset id copied');
  });

  it('shows no asked block when nothing was asked for', () => {
    render(<ErrorState title="t" lead="l" />);
    expect(screen.queryByTestId('error-asked')).not.toBeInTheDocument();
  });
});
