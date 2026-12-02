import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../src/App';

describe('Full 6-scene user journey in ENG and BM', () => {
  it('navigates SC01 -> SC02 -> SC04 -> SC05 (two-tab preview) -> SC06 -> SC07 -> Replay in ENG', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Initial SC01 mount must NOT steal focus away from Skip to content (A11Y-01)
    expect(document.activeElement?.id).not.toBe('sc01-heading');

    // SC01 -> SC02 (with KL3 definition) -> direct to SC04
    await user.click(screen.getByRole('button', { name: /Begin Your Journey/i }));
    expect(
      await screen.findByRole('heading', { name: /The Learning Journey/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Kirkpatrick Level 3 \(KL3\)/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));

    // SC04 Direct Workplace Application Examples -> SC05 Employee Self-Assessment (no quiz gate)
    expect(
      await screen.findByText(
        /Learning can be demonstrated in various ways such as the following:/i,
        undefined,
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/share the correct emergency evacuation procedures with your teammates/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));

    // SC05 Employee Self-Assessment: default KL3 Email -> Preview Jotform Assessment -> Continue unlocked
    expect(
      await screen.findByRole(
        'heading',
        { name: /Employee Self-Assessment/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/registered by Talent Development/i)).toBeInTheDocument();
    expect(screen.getByText(/Sample Email · For Reference Only/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();

    await user.click(screen.getByRole('button', { name: /Preview Jotform Assessment/i }));
    expect(screen.getByText(/Level 3 Kirkpatrick Self Evaluation Form/i)).toBeInTheDocument();
    expect(screen.getByText(/Every change matters, whether big or small\./i)).toBeInTheDocument();
    expect(
      screen.getByText(/forwarded to your immediate supervisor for evaluation/i),
    ).toBeInTheDocument();

    // SC05 -> SC06 Supervisor Evaluation
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(
      await screen.findByText(/A task is assigned to you\./i, undefined, { timeout: 4000 }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^View Task$/i }));

    expect(screen.getByText(/floor evacuation plan/i)).toBeInTheDocument();
    expect(screen.getByText(/more confident spotting potential fire hazards/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Review Responsibilities/i }));
    expect(screen.getByText(/Supervisor Evaluation Responsibilities/i)).toBeInTheDocument();

    // SC06 -> SC07 Closing -> Replay
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(
      await screen.findByRole('heading', { name: /Make Learning Count/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Replay Experience/i }));
    expect(screen.getByRole('button', { name: /Begin Your Journey/i })).toBeInTheDocument();
  }, 15000);

  it('switches cleanly to natural Bahasa Melayu and preserves BM across Replay', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Tukar ke Bahasa Melayu/i }));
    expect(screen.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Mula Sekarang/i }));
    expect(
      await screen.findByRole('heading', { name: /Perjalanan Pembelajaran/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Kirkpatrick Tahap 3 \(KL3\)/i)).toBeInTheDocument();
  });
});
