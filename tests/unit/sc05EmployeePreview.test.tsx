import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExperienceProvider, useExperience } from '../../src/state/ExperienceContext';
import { SC05EmployeeSim } from '../../src/scenes/SC05EmployeeSim';

function SC05Harness() {
  const { state, dispatch } = useExperience();
  return (
    <div>
      <div data-testid="scene-id">{state.sceneId}</div>
      <div data-testid="emp-tab">{state.employeeStep}</div>
      <button type="button" onClick={() => dispatch({ type: 'SET_LOCALE', payload: 'ms' })}>
        Switch BM
      </button>
      <SC05EmployeeSim />
    </div>
  );
}

function renderSC05() {
  window.sessionStorage.setItem(
    'mranti-kl3-experience-v3',
    JSON.stringify({ sceneId: 'SC05', employeeStep: 'email', locale: 'en' }),
  );
  return render(
    <ExperienceProvider>
      <SC05Harness />
    </ExperienceProvider>,
  );
}

describe('SC05 Employee Self-Assessment (two-tab read-only preview)', () => {
  it('defaults to KL3 Email with complete anonymized content and zero private Jotform URL leakage', () => {
    const { container } = renderSC05();

    expect(screen.getByRole('heading', { name: /Employee Self-Assessment/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /KL3 Email/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('tab', { name: /Jotform Self-Assessment/i })).toHaveAttribute(
      'aria-selected',
      'false',
    );

    // Reference badge outside email + faithful generic email metadata & tables
    expect(screen.getByText(/Sample Email · For Reference Only/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Kirkpatrick Level 3 Application - Self Assessment for Communication Training/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Dear Employee,/i)).toBeInTheDocument();
    expect(screen.getByText(/30 November 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/18 August 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/deadline on 2 December 2026/i)).toBeInTheDocument();
    expect(screen.getAllByText(/1 - 3 months\*/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Self Assessment/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Manager Assessment/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/IMMEDIATE ACTION REQUIRED/i)).toBeInTheDocument();

    // Hard privacy guarantee: no private Jotform URL and no personal staff names/emails
    const html = container.innerHTML;
    expect(html).not.toMatch(/mranti\.jotform\.com/i);
    expect(html).not.toMatch(/hanisah|faruqi/i);
    expect(html).not.toMatch(/@mranti\.my/i);
    expect(html).not.toMatch(/Original Table 01|Original Table 02|Continue email body|End of email/i);
  });

  it('switches to Jotform Self-Assessment via Preview Jotform Assessment button and displays read-only form + handoff', async () => {
    const user = userEvent.setup();
    renderSC05();

    await user.click(screen.getByRole('button', { name: /Preview Jotform Assessment/i }));

    expect(screen.getByTestId('emp-tab')).toHaveTextContent('jotform');
    expect(screen.getByRole('tab', { name: /Jotform Self-Assessment/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    // Consolidated read-only Jotform sections
    expect(screen.getByText(/Level 3 Kirkpatrick Self Evaluation Form/i)).toBeInTheDocument();
    expect(screen.getByText(/Sample Employee/i)).toBeInTheDocument();
    expect(screen.getByText(/Sample Department/i)).toBeInTheDocument();
    expect(screen.getByText(/Communication Training/i)).toBeInTheDocument();
    expect(screen.getByText(/Every change matters, whether big or small\./i)).toBeInTheDocument();
    expect(
      screen.getByText(/1\. What are the knowledge\/skills\/competencies/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/2\. Have you demonstrated the knowledge and skills gained/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/3\. Has the learning programme helped improve your job performance/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Once you submit your self-assessment through the actual Jotform, it will be forwarded to your immediate supervisor for evaluation\./i,
      ),
    ).toBeInTheDocument();

    // No mandatory inputs or form submit buttons
    expect(screen.queryByRole('button', { name: /Submit Simulation/i })).not.toBeInTheDocument();
  });

  it('allows continuing directly to SC06 from KL3 Email without opening Tab 2 or filling inputs', async () => {
    const user = userEvent.setup();
    renderSC05();

    const continueBtn = screen.getByRole('button', { name: /^Continue$/i });
    expect(continueBtn).toBeEnabled();
    await user.click(continueBtn);

    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC06');
  });

  it('keeps the recreated KL3 Email in English while translating surrounding UI into BM with Penyelia', async () => {
    const user = userEvent.setup();
    renderSC05();

    await user.click(screen.getByRole('button', { name: /Switch BM/i }));

    expect(screen.getByRole('heading', { name: /Penilaian Kendiri Staf/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /E-mel KL3/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Penilaian Kendiri Jotform/i })).toBeInTheDocument();
    expect(screen.getByText(/Contoh E-mel · Untuk Rujukan Sahaja/i)).toBeInTheDocument();
    // Email content remains authentic English
    expect(screen.getByText(/Dear Employee,/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Lihat Contoh Penilaian Jotform/i }));
    expect(
      screen.getByText(
        /Selepas anda menghantar penilaian kendiri melalui Jotform sebenar, penilaian tersebut akan dihantar kepada penyelia terdekat anda untuk dinilai\./i,
      ),
    ).toBeInTheDocument();
  });
});

