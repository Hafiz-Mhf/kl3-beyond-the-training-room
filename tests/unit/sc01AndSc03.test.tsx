import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExperienceProvider, useExperience } from '../../src/state/ExperienceContext';
import { SC01Portal } from '../../src/scenes/SC01Portal';
import { SC02Journey } from '../../src/scenes/SC02Journey';
import { SC03Bridge } from '../../src/scenes/SC03Bridge';

function Harness() {
  const { state } = useExperience();
  return (
    <>
      <div data-testid="scene-id">{state.sceneId}</div>
      {state.sceneId === 'SC01' && <SC01Portal />}
      {state.sceneId === 'SC02' && <SC02Journey />}
      {state.sceneId === 'SC03' && <SC03Bridge />}
    </>
  );
}

describe('SC01, SC02, SC03 progression and Back retention', () => {
  it('advances SC01 -> SC02 -> SC03, activates bridge, and preserves connected state on Back', async () => {
    const user = userEvent.setup();
    render(
      <ExperienceProvider>
        <Harness />
      </ExperienceProvider>,
    );

    await user.click(screen.getByRole('button', { name: /Begin Your Journey/i }));
    await waitFor(() => expect(screen.getByTestId('scene-id')).toHaveTextContent('SC02'));

    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC03');

    await user.click(screen.getByRole('button', { name: /Connect Learning to Work/i }));
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();

    await user.click(screen.getByRole('button', { name: /^Back$/i }));
    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC02');
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
  });
});
