import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExperienceProvider, useExperience } from '../../src/state/ExperienceContext';
import { SceneShell } from '../../src/components/SceneShell';

function ShellHarness() {
  const { state, dispatch } = useExperience();
  return (
    <SceneShell>
      <div data-testid="current-scene">{state.sceneId}</div>
      <button type="button" onClick={() => dispatch({ type: 'NEXT' })}>
        Go SC02
      </button>
    </SceneShell>
  );
}

describe('SceneShell', () => {
  it('renders clickable MRANTI logo returning home, ENG/BM switcher, 8-step progress, and off-by-default audio toggles', async () => {
    const user = userEvent.setup();
    render(
      <ExperienceProvider>
        <ShellHarness />
      </ExperienceProvider>,
    );

    expect(screen.getByAltText(/MRANTI/i)).toBeInTheDocument();
    expect(screen.getByText(/Quick Guide/i)).toBeInTheDocument();
    expect(screen.getByText(/Step 1 of 8/i)).toBeInTheDocument();

    // Advance to SC02 then click MRANTI logo -> returns to SC01
    await user.click(screen.getByRole('button', { name: /Go SC02/i }));
    expect(screen.getByTestId('current-scene')).toHaveTextContent('SC02');
    await user.click(screen.getByRole('button', { name: /MRANTI 30 Years/i }));
    expect(screen.getByTestId('current-scene')).toHaveTextContent('SC01');

    // Language switch to BM
    const bmBtn = screen.getByRole('button', { name: /Tukar ke Bahasa Melayu/i });
    await user.click(bmBtn);
    expect(bmBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Panduan Ringkas/i)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('ms');

    const sfxToggle = screen.getByRole('button', { name: /Aktifkan kesan bunyi/i });
    expect(sfxToggle).toHaveAttribute('aria-pressed', 'false');

    await user.click(sfxToggle);
    expect(sfxToggle).toHaveAttribute('aria-pressed', 'true');
  });
});
