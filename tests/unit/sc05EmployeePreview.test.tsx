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
    expect(
      screen.getByText(/Interactive Preview · Nothing is saved or sent/i),
    ).toBeInTheDocument();
  });

  it('supports optional independent Q1/Q2/Q3 sample exploration without saving to sessionStorage or gating Continue', async () => {
    const user = userEvent.setup();
    renderSC05();

    await user.click(screen.getByRole('button', { name: /Preview Jotform Assessment/i }));

    // Samples are hidden by default (never pre-filled automatically)
    expect(screen.queryByText(/structured listening/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/concise bullet-point summaries/i)).not.toBeInTheDocument();

    const storageBefore = window.sessionStorage.getItem('mranti-kl3-experience-v3');

    // Q1 optional sample toggle
    await user.click(screen.getByRole('button', { name: /Show sample response/i }));
    expect(screen.getByText(/Illustrative example · Communication Training/i)).toBeInTheDocument();
    expect(screen.getByText(/structured listening/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Hide sample response/i }));
    expect(screen.queryByText(/structured listening/i)).not.toBeInTheDocument();

    // Q2 & Q3 independent Yes/No selection + optional sample reveal
    const yesButtons = screen.getAllByRole('button', { name: /^Yes$/i });
    const noButtons = screen.getAllByRole('button', { name: /^No$/i });

    // Select Yes on Q2 and No on Q3 independently
    await user.click(yesButtons[0]!);
    expect(yesButtons[0]).toHaveAttribute('aria-pressed', 'true');
    expect(yesButtons[1]).toHaveAttribute('aria-pressed', 'false');
    expect(noButtons[1]).toHaveAttribute('aria-pressed', 'false');

    await user.click(noButtons[1]!);
    expect(noButtons[1]).toHaveAttribute('aria-pressed', 'true');
    expect(yesButtons[0]).toHaveAttribute('aria-pressed', 'true');

    // Reveal both Q2 (Yes) and Q3 (No) illustrative examples independently
    const showBtns = screen.getAllByRole('button', { name: /Show sample response/i });
    expect(showBtns).toHaveLength(3); // Q1 + Q2 + Q3
    await user.click(showBtns[1]!);
    expect(screen.getByText(/concise bullet-point summaries/i)).toBeInTheDocument();

    const remainingShowBtns = screen.getAllByRole('button', { name: /Show sample response/i });
    await user.click(remainingShowBtns[1]!);
    expect(screen.getByText(/independent desk analysis/i)).toBeInTheDocument();

    // Switching Q2 from Yes -> No updates its illustrative example in place
    await user.click(noButtons[0]!);
    expect(noButtons[0]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/cross-team briefing/i)).toBeInTheDocument();

    // Clicking active No on Q2 clears selection cleanly
    await user.click(noButtons[0]!);
    expect(noButtons[0]).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByText(/cross-team briefing/i)).not.toBeInTheDocument();

    // Local preview choices were NEVER persisted to sessionStorage
    expect(window.sessionStorage.getItem('mranti-kl3-experience-v3')).toBe(storageBefore);

    // Continue stays unlocked at all times
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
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

