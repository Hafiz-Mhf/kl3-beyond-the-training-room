import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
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
  it('renders clickable MRANTI logo returning home, ENG/BM switcher, 7-step dynamic rail, and default-ON SFX', async () => {
    const user = userEvent.setup();
    render(
      <ExperienceProvider>
        <ShellHarness />
      </ExperienceProvider>,
    );

    expect(screen.getByAltText(/MRANTI/i)).toBeInTheDocument();
    expect(screen.getByText(/Quick Guide/i)).toBeInTheDocument();
    expect(screen.getByText(/Step 1 of 7/i)).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: /Experience progress/i });
    const stations = within(nav).getAllByRole('listitem');
    expect(stations).toHaveLength(7);
    expect(within(nav).queryByText(/Why KL3/i)).not.toBeInTheDocument();

    const listEl = nav.querySelector('ol') as HTMLElement;
    expect(listEl.style.gridTemplateColumns).toBe('repeat(7, minmax(0, 1fr))');
    const railTrackEl = screen.getByTestId('metro-railway-track');
    expect(railTrackEl).toHaveAttribute('aria-hidden', 'true');
    expect(railTrackEl.style.left).toBe('7.1429%');
    expect(railTrackEl.style.right).toBe('7.1429%');
    expect(railTrackEl.querySelectorAll('line')).toHaveLength(4); // 2 upcoming rails + 2 traversed rails

    const trainTrackEl = screen.getByTestId('metro-express-train').firstElementChild as HTMLElement;
    expect(trainTrackEl.style.left).toBe('7.1429%');
    expect(trainTrackEl.style.right).toBe('7.1429%');

    // Clickable Metro Rail station jumps directly from Step 1 -> Step 6 (SC06); Steps 2-5 stay upcoming (no auto-checkmarks)
    await user.click(within(nav).getByRole('button', { name: /6 Supervisor Evaluation/i }));
    expect(screen.getByTestId('current-scene')).toHaveTextContent('SC06');
    expect(screen.getByTestId('metro-express-train')).toHaveAttribute('data-station', '6');
    expect(stations[0]).toHaveAttribute('data-station-state', 'visited');
    expect(stations[1]).toHaveAttribute('data-station-state', 'upcoming');
    expect(stations[2]).toHaveAttribute('data-station-state', 'upcoming');
    expect(stations[3]).toHaveAttribute('data-station-state', 'upcoming');
    expect(stations[4]).toHaveAttribute('data-station-state', 'upcoming');
    expect(stations[5]).toHaveAttribute('data-station-state', 'current');
    expect(stations[6]).toHaveAttribute('data-station-state', 'upcoming');

    // Clicking MRANTI logo -> returns to SC01, then NEXT completes SC01 -> MODEL is current
    await user.click(screen.getByRole('button', { name: /MRANTI 30 Years/i }));
    expect(screen.getByTestId('current-scene')).toHaveTextContent('SC01');
    expect(screen.getByTestId('metro-express-train')).toHaveAttribute('data-station', '1');
    await user.click(screen.getByRole('button', { name: /Go SC02/i }));
    expect(screen.getByTestId('current-scene')).toHaveTextContent('MODEL');
    expect(stations[0]).toHaveAttribute('data-station-state', 'completed');
    expect(stations[1]).toHaveAttribute('data-station-state', 'current');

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

    // Opt-in Music Control starts OFF (volume slider 0%), turns on to 30% default on Play/track select
    const islandTrigger = screen.getByRole('button', { name: /Buka pemain muzik: Lighthouse/i });
    expect(islandTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(DEFAULT_MUSIC_VOLUME).toBe(0.3);
    expect(getBackgroundMusicVolume()).toBe(0.3);

    await user.click(islandTrigger);
    expect(islandTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('slider', { name: /Laras kedudukan lagu/i })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: /Kelantangan muzik/i })).toHaveValue('0');

    await user.click(screen.getByRole('button', { name: /Somebody Like Me/i }));
    expect(
      screen.getByRole('button', { name: /Buka pemain muzik: Somebody Like Me/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: /Kelantangan muzik/i })).toHaveValue('30');

    const pauseBtn = screen.getAllByRole('button', { name: /Senyapkan muzik latar/i })[0]!;
    await user.click(pauseBtn);
    expect(screen.getAllByRole('button', { name: /Mainkan muzik latar/i })[0]).toBeInTheDocument();
  });
});
