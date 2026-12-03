import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FEATURE_FLAGS } from '../../src/config/featureFlags';
import { ExperienceProvider, useExperience } from '../../src/state/ExperienceContext';
import { SC05EmployeeSim } from '../../src/scenes/SC05EmployeeSim';

function SC05Harness({ simulationFlagOverride }: { simulationFlagOverride?: boolean }) {
  const { state, dispatch } = useExperience();
  return (
    <div>
      <div data-testid="scene-id">{state.sceneId}</div>
      <div data-testid="emp-tab">{state.employeeStep}</div>
      <button type="button" onClick={() => dispatch({ type: 'SET_LOCALE', payload: 'ms' })}>
        Switch BM
      </button>
      <SC05EmployeeSim simulationFlagOverride={simulationFlagOverride} />
    </div>
  );
}

function renderSC05(simulationFlagOverride?: boolean) {
  window.sessionStorage.setItem(
    'mranti-kl3-experience-v3',
    JSON.stringify({ sceneId: 'SC05', employeeStep: 'email', locale: 'en' }),
  );
  return render(
    <ExperienceProvider>
      <SC05Harness simulationFlagOverride={simulationFlagOverride} />
    </ExperienceProvider>,
  );
}

describe('SC05 Employee Self-Assessment (default email-only flag: false + preserved restoration flag: true)', () => {
  it('defaults FEATURE_FLAGS.employeeJotformSimulation to false and renders email-only view with zero simulation controls', () => {
    expect(FEATURE_FLAGS.employeeJotformSimulation).toBe(false);

    const { container } = renderSC05();

    expect(screen.getByRole('heading', { name: /Employee Self-Assessment/i })).toBeInTheDocument();
    expect(
      screen.getByText(
        /Three months post-training, you are now due for your KL3 self-assessment for your Talent Development-registered training programme\./i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Look out for the KL3 notification email from the Talent Development Team/i),
    ).toBeInTheDocument();

    // No internal tabs, no Preview Jotform Assessment button, no Jotform simulation in DOM
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Preview Jotform Assessment/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Level 3 Kirkpatrick Self Evaluation Form/i)).not.toBeInTheDocument();

    // Scannable 3-point reassurance summary above sample email
    expect(
      screen.getByText(/What to look out for in your KL3 email notification/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Every change counts:/i)).toBeInTheDocument();

    // Complete authentic anonymized KL3 email content
    expect(screen.getByText(/Sample Email · For Reference Only/i)).toBeInTheDocument();
    expect(screen.getByText(/Sample dates · Original English email format/i)).toBeInTheDocument();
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

    // Compact transition guidance outside original email
    expect(screen.getByText(/Next step after receiving your email/i)).toBeInTheDocument();
    expect(
      screen.getByText(/your immediate supervisor will receive an email notification/i),
    ).toBeInTheDocument();

    // Designated Talent Development PIC details intentionally retained; employee recipient stays anonymised
    expect(screen.getByText(/^Hanisah Nabihah Azlan$/i)).toBeInTheDocument();
    expect(screen.getByText(/^H$/)).toBeInTheDocument();
    expect(screen.getByText(/reach out to your Talent Development team Hani/i)).toBeInTheDocument();
    const picMailLink = screen.getByRole('link', { name: 'hanisahnabihah@mranti.my' });
    expect(picMailLink).toHaveAttribute('href', 'mailto:hanisahnabihah@mranti.my');
    expect(screen.getByText(/^Hanisah Nabihah \(Hani\)$/i)).toBeInTheDocument();
    expect(screen.getByText(/^Human Resource Division$/i)).toBeInTheDocument();

    // Hard privacy guarantee: no private Jotform URL, no employee recipient identity, and no other MRANTI emails
    const html = container.innerHTML;
    expect(html).not.toMatch(/mranti\.jotform\.com/i);
    expect(html).not.toMatch(/faruqi|saifuddin/i);
    expect(html).not.toMatch(/\b(?!noreply@|hanisahnabihah@)[a-z0-9._%+-]+@mranti\.my\b/i);
    expect(html).not.toMatch(/Original Table 01|Original Table 02|Continue email body|End of email/i);
  });

  it('continues directly to SC06 from email-only SC05 without any compulsory interaction', async () => {
    const user = userEvent.setup();
    renderSC05();

    const continueBtn = screen.getByRole('button', { name: /^Continue$/i });
    expect(continueBtn).toBeEnabled();
    await user.click(continueBtn);

    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC06');
  });

  it('keeps the recreated KL3 Email in English while translating email-only surrounding UI into BM with Pengurus', async () => {
    const user = userEvent.setup();
    renderSC05();

    await user.click(screen.getByRole('button', { name: /Switch BM/i }));

    expect(screen.getByRole('heading', { name: /Penilaian Kendiri Staf/i })).toBeInTheDocument();
    expect(screen.getByText(/e-mel notifikasi KL3 daripada pasukan/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Perkara yang perlu diberi perhatian dalam e-mel notifikasi KL3 anda/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Contoh E-mel · Untuk Rujukan Sahaja/i)).toBeInTheDocument();
    expect(screen.getByText(/Langkah seterusnya selepas menerima e-mel/i)).toBeInTheDocument();
    expect(screen.getByText(/pengurus anda akan menerima e-mel pemberitahuan/i)).toBeInTheDocument();
    // Embedded English terms inside BM prose are italicized
    const italicEn = screen.getAllByText(/^Talent Development$/i, { selector: 'em.italic[lang="en"]' });
    expect(italicEn.length).toBeGreaterThanOrEqual(2);
    // Email content remains authentic English
    expect(screen.getByText(/Dear Employee,/i)).toBeInTheDocument();
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
  });

  it('restores the full two-tab Jotform Self-Assessment preview cleanly when employeeJotformSimulation flag is true', async () => {
    const user = userEvent.setup();
    renderSC05(true);

    expect(screen.getByRole('tab', { name: /KL3 Email/i })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: /Jotform Self-Assessment/i })).toHaveAttribute(
      'aria-selected',
      'false',
    );

    await user.click(screen.getByRole('button', { name: /Preview Jotform Assessment/i }));

    expect(screen.getByTestId('emp-tab')).toHaveTextContent('jotform');
    expect(
      await screen.findByText(/Level 3 Kirkpatrick Self Evaluation Form/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Every change matters, whether big or small\./i)).toBeInTheDocument();
    expect(
      screen.getByText(/Interactive Preview · Nothing is saved or sent/i),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Submit Simulation/i })).not.toBeInTheDocument();

    const storageBefore = window.sessionStorage.getItem('mranti-kl3-experience-v3');

    // Internal/External toggle works cleanly
    expect(screen.getByRole('button', { name: /Internal Training/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.queryByText(/if not listed above/i)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /External Training/i }));
    expect(screen.getByText(/if not listed above/i)).toBeInTheDocument();

    // Direct Q1 sample + optional Yes/No samples on Q2 & Q3
    expect(screen.getByText(/structured listening/i)).toBeInTheDocument();
    const yesButtons = screen.getAllByRole('button', { name: /^Yes$/i });
    const noButtons = screen.getAllByRole('button', { name: /^No$/i });
    await user.click(yesButtons[0]!);
    expect(screen.getByText(/concise bullet-point summaries/i)).toBeInTheDocument();
    await user.click(noButtons[1]!);
    expect(screen.getByText(/independent desk analysis/i)).toBeInTheDocument();

    // Local preview choices were NEVER persisted to sessionStorage
    expect(window.sessionStorage.getItem('mranti-kl3-experience-v3')).toBe(storageBefore);
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
  });
});
