import { describe, it, expect } from 'vitest';
import {
  APPLICATION_AREAS,
  BOMBA_SAMPLE,
  FICTIONAL_EMPLOYEE,
  JOTFORM_COPY,
  JOURNEY_STAGES,
  REFLECTION_PILLARS,
  SUPERVISOR_COPY,
  YES_NO_ELABORATIONS,
} from '../../src/content/fictionalFixture';
import { ALL_SCENES } from '../../src/content/scenes';

describe('fictionalFixture and 8-scene registry', () => {
  it('defines all eight scenes in order', () => {
    expect(ALL_SCENES.map((s) => s.id)).toEqual([
      'SC01',
      'SC02',
      'SC03',
      'SC04',
      'SC05',
      'SC06',
      'SC07',
      'SC08',
    ]);
    expect(JOURNEY_STAGES).toHaveLength(4);
    expect(APPLICATION_AREAS).toHaveLength(4);
    expect(REFLECTION_PILLARS).toHaveLength(3);
  });

  it('uses strictly fictional identities with no personal MRANTI emails or live Jotform URLs', () => {
    const serialized = JSON.stringify({
      FICTIONAL_EMPLOYEE,
      BOMBA_SAMPLE,
      JOTFORM_COPY,
      YES_NO_ELABORATIONS,
      SUPERVISOR_COPY,
    });
    expect(serialized).not.toMatch(/mranti\.jotform\.com/i);
    expect(serialized).not.toMatch(/\b(?!noreply@)[a-z0-9._%+-]+@mranti\.my\b/i);
    expect(FICTIONAL_EMPLOYEE.employeeId).toBe('DEMO001');
    expect(SUPERVISOR_COPY.emailSubject).toBe('A task is assigned to you.');
  });

  it('uses fixed Malay spelling Tarikh Pembelajaran and provides equal Yes/No elaborations', () => {
    expect(JOTFORM_COPY.internalDateLabel).toContain('Tarikh Pembelajaran');
    expect(JOTFORM_COPY.externalDateLabel).toContain('Tarikh Pembelajaran');
    expect(YES_NO_ELABORATIONS.q2.yes.length).toBeGreaterThan(20);
    expect(YES_NO_ELABORATIONS.q2.no.length).toBeGreaterThan(20);
    expect(YES_NO_ELABORATIONS.q3.yes.length).toBeGreaterThan(20);
    expect(YES_NO_ELABORATIONS.q3.no.length).toBeGreaterThan(20);
  });
});
