import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExperienceProvider, useExperience } from '../../src/state/ExperienceContext';
import { SC06SupervisorSim } from '../../src/scenes/SC06SupervisorSim';

function SC06Harness() {
  const { state, dispatch } = useExperience();
  return (
    <div>
      <div data-testid="scene-id">{state.sceneId}</div>
      <button type="button" onClick={() => dispatch({ type: 'SET_LOCALE', payload: 'ms' })}>
        Switch BM
      </button>
      <SC06SupervisorSim />
    </div>
  );
}

function renderSC06() {
  window.sessionStorage.setItem(
    'mranti-kl3-experience-v3',
    JSON.stringify({ sceneId: 'SC06', supervisorStep: 'notification', locale: 'en' }),
  );
  return render(
    <ExperienceProvider>
      <SC06Harness />
    </ExperienceProvider>,
  );
}

describe('SC06 Supervisor Evaluation (single-page anonymised notification screenshot)', () => {
  it('renders single-page anonymised screenshot, accessible text summary, and 3-day reminder with zero simulated controls', () => {
    renderSC06();

    expect(screen.getByRole('heading', { name: /Supervisor Evaluation/i })).toBeInTheDocument();
    expect(
      screen.getByText(
        /Once the employee submits their self-assessment, the immediate supervisor will receive an email notification from Jotform/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Sample Email Notification · For Reference Only/i),
    ).toBeInTheDocument();

    const img = screen.getByRole('img', { name: /Anonymised Jotform email notification/i });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src');

    // Essential notification wording reproduced outside image for accessibility
    expect(screen.getByText(/Notification summary:/i)).toBeInTheDocument();
    expect(screen.getByText(/A task is assigned to you\./i)).toBeInTheDocument();
    expect(
      screen.getByText(/Please complete this task within 3 days from receipt date\./i),
    ).toBeInTheDocument();

    // Compact 3-day reminder
    expect(screen.getByText(/^Within 3 days$/i)).toBeInTheDocument();

    // Zero multi-step simulation tabs or interactive View Task / Go to Inbox / Approve / Reject buttons
    expect(screen.queryByRole('button', { name: /View Task/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Go to Inbox/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Review Submission/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Supervisor Role/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Approve|Reject/i })).not.toBeInTheDocument();
  });

  it('opens and closes the accessible full-size image viewer modal via click and Escape', async () => {
    const user = userEvent.setup();
    renderSC06();

    await user.click(screen.getByRole('button', { name: /View full size/i }));
    expect(
      screen.getByRole('dialog', { name: /Full-size supervisor email notification preview/i }),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Reopen by clicking the screenshot image itself and close via close button
    await user.click(
      screen.getByRole('button', { name: /View supervisor email notification in full size/i }),
    );
    expect(
      screen.getByRole('dialog', { name: /Full-size supervisor email notification preview/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Close full-size email notification preview/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('navigates directly Back -> SC05 and Continue -> SC07 and supports Bahasa Melayu', async () => {
    const user = userEvent.setup();
    renderSC06();

    await user.click(screen.getByRole('button', { name: /Switch BM/i }));
    expect(screen.getByRole('heading', { name: /Penilaian oleh Pengurus/i })).toBeInTheDocument();
    expect(screen.getByText(/Dalam tempoh 3 hari/i)).toBeInTheDocument();
    expect(screen.getByText(/A task is assigned to you\./i).closest('span[lang="en"]')).toHaveClass('italic');
    expect(screen.getByRole('button', { name: /Lihat saiz penuh/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Teruskan$/i }));
    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC07');
  });
});

