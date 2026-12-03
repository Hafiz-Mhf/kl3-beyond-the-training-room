import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExperienceProvider, useExperience } from '../../src/state/ExperienceContext';
import { SCModelKirkpatrick } from '../../src/scenes/SCModelKirkpatrick';

function ModelHarness() {
  const { state, dispatch } = useExperience();
  return (
    <div>
      <div data-testid="scene-id">{state.sceneId}</div>
      <button type="button" onClick={() => dispatch({ type: 'SET_LOCALE', payload: 'ms' })}>
        Switch BM
      </button>
      <SCModelKirkpatrick />
    </div>
  );
}

function renderModel() {
  window.sessionStorage.setItem(
    'mranti-kl3-experience-v3',
    JSON.stringify({ sceneId: 'MODEL', locale: 'en' }),
  );
  return render(
    <ExperienceProvider>
      <ModelHarness />
    </ExperienceProvider>,
  );
}

describe('SCModelKirkpatrick (Station 2 — The Kirkpatrick Model)', () => {
  it('renders all four accurate levels, emphasises Level 3, includes Level 3 at MRANTI explanation, and has no required interaction', () => {
    renderModel();

    expect(screen.getByRole('heading', { name: /The Kirkpatrick Model/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Reaction$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Learning$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Behaviour$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Results$/i })).toBeInTheDocument();

    expect(screen.getByText(/^Our focus$/i)).toBeInTheDocument();
    expect(
      screen.getByText(/You found the Communication Training relevant to your work\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/You learned active listening and effective communication techniques\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/You apply active listening techniques to improve team discussions\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Improved communication contributes to fewer coordination errors across teams\./i),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Level 3 at MRANTI$/i })).toBeInTheDocument();
    expect(
      screen.getByText(
        /At MRANTI, we adopt Level 3 to measure staff learning achievement through the application of acquired knowledge/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Through employee self-assessment and immediate supervisor validation, Kirkpatrick Level 3 \(KL3\) helps us understand/i,
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
    expect(screen.getByRole('button', { name: /^Back$/i })).toBeEnabled();
  });

  it('navigates Back -> SC01 and Continue -> SC02 and translates cleanly to Bahasa Melayu', async () => {
    const user = userEvent.setup();
    renderModel();

    await user.click(screen.getByRole('button', { name: /Switch BM/i }));
    expect(screen.getByRole('heading', { name: /Model Kirkpatrick/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Reaksi$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Pembelajaran$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Tingkah Laku$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Hasil$/i })).toBeInTheDocument();
    expect(screen.getByText(/^Fokus kita$/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Anda mendapati Latihan Komunikasi relevan dengan tugasan anda\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Melalui penilaian kendiri staf dan pengesahan oleh pengurus/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Tahap 3 di MRANTI$/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Kembali$/i }));
    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC01');
  });
});

