import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExperienceProvider, useExperience } from '../../src/state/ExperienceContext';
import { SC01Portal } from '../../src/scenes/SC01Portal';
import { SCModelKirkpatrick } from '../../src/scenes/SCModelKirkpatrick';
import { SC02Journey } from '../../src/scenes/SC02Journey';
import { SC03Bridge } from '../../src/scenes/SC03Bridge';
import { SC04Action } from '../../src/scenes/SC04Action';

function ActiveFlowHarness() {
  const { state } = useExperience();
  return (
    <>
      <div data-testid="scene-id">{state.sceneId}</div>
      {state.sceneId === 'SC01' && <SC01Portal />}
      {state.sceneId === 'MODEL' && <SCModelKirkpatrick />}
      {state.sceneId === 'SC02' && <SC02Journey />}
      {state.sceneId === 'SC04' && <SC04Action />}
    </>
  );
}

describe('SC01, MODEL, SC02, SC04 direct progression, Back retention, and dormant SC03Bridge', () => {
  it('advances SC01 -> MODEL -> SC02 -> SC04 direct examples without quiz gate and preserves selected area on Back', async () => {
    const user = userEvent.setup();
    render(
      <ExperienceProvider>
        <ActiveFlowHarness />
      </ExperienceProvider>,
    );

    await user.click(screen.getByRole('button', { name: /Begin Your Journey/i }));
    await waitFor(() => expect(screen.getByTestId('scene-id')).toHaveTextContent('MODEL'));
    expect(screen.getByRole('heading', { name: /The Kirkpatrick Model/i })).toBeInTheDocument();
    expect(screen.getByText(/^Our focus$/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC02');
    expect(
      screen.getByText(
        (_, node) =>
          node?.tagName === 'P' &&
          /At MRANTI, Kirkpatrick Level 3 \(KL3\) measures your on-the-job learning application over a 3-month period following formal training\./i.test(
            node.textContent ?? '',
          ),
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/^3-month period$/i).tagName).toBe('STRONG');
    expect(screen.getByText(/^KL3 self-assessment email$/i).tagName).toBe('STRONG');
    expect(screen.getByText(/Half day – 5 days/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC04');
    expect(
      screen.getByText(/Learning can be demonstrated in various ways such as the following:/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/share practical message-structuring tips with your teammates/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();

    await user.click(screen.getByRole('button', { name: /Work Improvement/i }));
    expect(
      screen.getByText(/streamline your department's project update template/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Back$/i }));
    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC02');
    await user.click(screen.getByRole('button', { name: /^Continue$/i }));
    expect(screen.getByTestId('scene-id')).toHaveTextContent('SC04');
    expect(
      screen.getByText(/streamline your department's project update template/i),
    ).toBeInTheDocument();
  }, 10000);

  it('keeps dormant SC03Bridge functional when rendered directly', async () => {
    const user = userEvent.setup();
    render(
      <ExperienceProvider>
        <SC03Bridge />
      </ExperienceProvider>,
    );

    await user.click(screen.getByRole('button', { name: /Connect Learning to Work/i }));
    expect(screen.getByText(/Kirkpatrick Level 3 \(KL3\)/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
  });
});
