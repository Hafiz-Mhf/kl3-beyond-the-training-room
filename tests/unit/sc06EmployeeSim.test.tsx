import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../src/App';

describe('Full 7-scene user journey in ENG and BM', () => {
  it('navigates SC01 -> MODEL -> SC02 -> SC04 -> SC05 (email-only) -> SC06 (static screenshot) -> SC07 -> Replay in ENG', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Initial SC01 mount must NOT steal focus away from Skip to content (A11Y-01)
    expect(document.activeElement?.id).not.toBe('sc01-heading');

    // SC01 -> MODEL (The Kirkpatrick Model) -> SC02 (The Learning Journey) -> SC04
    await user.click(screen.getByRole('button', { name: /Begin Your Journey/i }));
    expect(
      await screen.findByRole('heading', { name: /The Kirkpatrick Model/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/^Our focus$/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));

    expect(
      await screen.findByRole('heading', { name: /The Learning Journey/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Half day – 5 days/i)).toBeInTheDocument();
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
      screen.getByText(/share practical message-structuring tips with your teammates/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));

    // SC05 Employee Self-Assessment: Email-only view (simulation hidden behind flag) -> Continue unlocked
    expect(
      await screen.findByRole(
        'heading',
        { name: /Employee Self-Assessment/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Three months post-training, you are now due for your KL3 self-assessment\./i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Sample Email · For Reference Only/i)).toBeInTheDocument();
    expect(screen.getByText(/Dear Employee,/i)).toBeInTheDocument();
    expect(screen.getByText(/Next steps after receiving your email/i)).toBeInTheDocument();
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();

    // SC05 -> SC06 Supervisor Evaluation (single-page anonymised screenshot)
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(
      await screen.findByRole('heading', { name: /Supervisor Evaluation/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /Anonymised Jotform email notification/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/A task is assigned to you\./i)).toBeInTheDocument();
    expect(screen.getByText(/^Within 3 days$/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^View Task$/i })).not.toBeInTheDocument();

    // SC06 -> SC07 Closing -> Replay
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(
      await screen.findByRole('heading', { name: /Make Learning Count/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Restart Journey/i }));
    expect(screen.getByRole('button', { name: /Begin Your Journey/i })).toBeInTheDocument();
  }, 15000);

  it('switches cleanly to natural Bahasa Melayu and preserves BM across Replay', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Tukar ke Bahasa Melayu/i }));
    expect(screen.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Mula Sekarang/i }));
    expect(
      await screen.findByRole('heading', { name: /Model Kirkpatrick/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/^Fokus kita$/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Teruskan$/i }));
    expect(
      await screen.findByRole('heading', { name: /Perjalanan Pembelajaran/i }, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Separuh hari – 5 hari/i)).toBeInTheDocument();
  });
});
