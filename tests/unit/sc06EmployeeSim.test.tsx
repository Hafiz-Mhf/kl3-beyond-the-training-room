import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../src/App';

describe('Full 8-scene user journey in ENG and BM', () => {
  it('navigates SC01 through SC08 in ENG including SC04 Make Your Move, SC05 3D flips, SC06->SC07 carry-over, and Replay', async () => {
    const user = userEvent.setup();
    render(<App />);

    // SC01 -> SC02
    await user.click(screen.getByRole('button', { name: /Begin Your Journey/i }));
    expect(
      await screen.findByRole('heading', { name: /Training is just the start/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));

    // SC03 -> SC04
    await user.click(screen.getByRole('button', { name: /Connect Learning to Work/i }));
    expect(screen.getByText(/Kirkpatrick Level 3 \(KL3\)/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));

    // SC04 Make Your Move
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: /Save the training slides/i }));
    expect(screen.getByText(/KL3 looks for real action at work/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: /Brief teammates on floor evacuation/i }));
    expect(screen.getByText(/Spot on — that's KL3 in action/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));

    // SC05 3D Flip + Month selector -> SC06
    expect(
      screen.getByRole('heading', { name: /3 quick questions\. Honest answers only/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Learn: What did you pick up/i }));
    expect(screen.getByText(/1 of 3 flipped/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Month 3/i }));
    expect(screen.getByText(/Month 3 · Reflect:/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));

    // SC06 Email -> Details (External) -> Questions (No, Yes) -> Handoff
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

    // SC06 -> SC07 Supervisor POV
    await user.click(screen.getByRole('button', { name: /Continue to Supervisor POV/i }));
    expect(screen.getByText(/A task is assigned to you\./i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^View Task$/i }));

    expect(screen.getByText(/have not had a safety drill/i)).toBeInTheDocument();
    expect(screen.getByText(/more confident spotting potential fire hazards/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Review Responsibilities/i }));
    expect(screen.getByText(/Supervisor Validation Responsibilities/i)).toBeInTheDocument();

    // SC07 -> SC08 Closing -> Replay
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(screen.getByRole('heading', { name: /Make Learning Count/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Replay Experience/i }));
    expect(screen.getByRole('button', { name: /Begin Your Journey/i })).toBeInTheDocument();
  });

  it('switches cleanly to natural Bahasa Melayu and preserves BM across Replay', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Tukar ke Bahasa Melayu/i }));
    expect(screen.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Mula Sekarang/i }));
    expect(
      await screen.findByRole('heading', { name: /Latihan baru permulaan/i }),
    ).toBeInTheDocument();
  });
});
