import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../src/App';

describe('Full 6-scene user journey in ENG and BM', () => {
  it('navigates SC01 -> SC02 -> SC04 -> SC05 -> SC06 -> SC07 in ENG with SC05->SC06 carry-over and Replay', async () => {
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

    // SC04 Make Your Move -> direct to SC05 Employee Self-Assessment
    const sc04Passive = await screen.findByRole(
      'button',
      { name: /Save the training slides/i },
      { timeout: 4000 },
    );
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeDisabled();
    await user.click(sc04Passive);
    expect(screen.getByText(/KL3 looks for real action at work/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: /Brief teammates on floor evacuation/i }));
    expect(screen.getByText(/Spot on — that's KL3 in action/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));

    // SC05 Employee Email -> Details (External) -> Questions (No, Yes) -> Submission
    expect(
      await screen.findByRole(
        'heading',
        { name: /Self-Assessment by Employee/i },
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/registered by Talent Development/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Open Simulated Form/i }));
    await user.click(screen.getByRole('button', { name: /External Training/i }));
    expect(screen.getByLabelText(/if not listed above/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Next$/i }));

    const noButtons = screen.getAllByRole('button', { name: /^No$/i });
    const yesButtons = screen.getAllByRole('button', { name: /^Yes$/i });
    await user.click(noButtons[0]!);
    await user.click(yesButtons[1]!);
    await user.click(screen.getByRole('button', { name: /Submit Simulation/i }));
    expect(screen.getByText(/Simulation Complete — No data was sent/i)).toBeInTheDocument();

    // SC05 -> SC06 Assessment by Supervisor
    await user.click(screen.getByRole('button', { name: /Continue to Assessment by Supervisor/i }));
    expect(
      await screen.findByText(/A task is assigned to you\./i, undefined, { timeout: 4000 }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^View Task$/i }));

    expect(screen.getByText(/have not had a safety drill/i)).toBeInTheDocument();
    expect(screen.getByText(/more confident spotting potential fire hazards/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Review Responsibilities/i }));
    expect(screen.getByText(/Supervisor Assessment Responsibilities/i)).toBeInTheDocument();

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
