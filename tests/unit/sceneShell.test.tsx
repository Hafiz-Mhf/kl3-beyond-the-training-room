import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExperienceProvider, useExperience } from '../../src/state/ExperienceContext';
import { SceneShell } from '../../src/components/SceneShell';
import { DEFAULT_MUSIC_VOLUME, getBackgroundMusicVolume } from '../../src/audio/audioEngine';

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
  it('renders clickable MRANTI logo returning home, ENG/BM switcher, 7-step progress, and off-by-default audio toggles', async () => {
    const user = userEvent.setup();
    render(
      <ExperienceProvider>
        <ShellHarness />
      </ExperienceProvider>,
    );

    expect(screen.getByAltText(/MRANTI/i)).toBeInTheDocument();
    expect(screen.getByText(/Quick Guide/i)).toBeInTheDocument();
    expect(screen.getByText(/Step 1 of 7/i)).toBeInTheDocument();

    // Advance to SC02 then click MRANTI logo -> returns to SC01 (Metro Express train tracks active station)
    expect(screen.getByTestId('metro-express-train')).toHaveAttribute('data-station', '1');
    await user.click(screen.getByRole('button', { name: /Go SC02/i }));
    expect(screen.getByTestId('current-scene')).toHaveTextContent('SC02');
    expect(screen.getByTestId('metro-express-train')).toHaveAttribute('data-station', '2');
    await user.click(screen.getByRole('button', { name: /MRANTI 30 Years/i }));
    expect(screen.getByTestId('current-scene')).toHaveTextContent('SC01');
    expect(screen.getByTestId('metro-express-train')).toHaveAttribute('data-station', '1');

    // Language switch to BM
    const bmBtn = screen.getByRole('button', { name: /Tukar ke Bahasa Melayu/i });
    await user.click(bmBtn);
    expect(bmBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Panduan Ringkas/i)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('ms');

    const sfxToggle = screen.getByRole('button', { name: /Senyapkan kesan bunyi/i });
    expect(sfxToggle).toHaveAttribute('aria-pressed', 'true');

    await user.click(sfxToggle);
    expect(screen.getByRole('button', { name: /Aktifkan kesan bunyi/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );

    // Dynamic Music Island opens cleanly, starts at 30% default volume, switches tracks, and toggles play/mute
    const islandTrigger = screen.getByRole('button', { name: /Buka pemain muzik: Lighthouse/i });
    expect(islandTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(DEFAULT_MUSIC_VOLUME).toBe(0.3);
    expect(getBackgroundMusicVolume()).toBe(0.3);

    await user.click(islandTrigger);
    expect(islandTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('slider', { name: /Laras kedudukan lagu/i })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: /Kelantangan muzik/i })).toHaveValue('30');

    await user.click(screen.getByRole('button', { name: /Somebody Like Me/i }));
    expect(
      screen.getByRole('button', { name: /Buka pemain muzik: Somebody Like Me/i }),
    ).toBeInTheDocument();

    const pauseBtn = screen.getAllByRole('button', { name: /Senyapkan muzik latar/i })[0]!;
    await user.click(pauseBtn);
    expect(screen.getAllByRole('button', { name: /Mainkan muzik latar/i })[0]).toBeInTheDocument();
  });
});
