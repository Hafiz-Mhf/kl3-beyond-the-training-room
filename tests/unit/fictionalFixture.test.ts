import { describe, it, expect } from 'vitest';
import {
  BOMBA_SAMPLE,
  COMMUNICATION_SAMPLE,
  FICTIONAL_EMPLOYEE,
  JOTFORM_COPY,
  SUPERVISOR_COPY,
} from '../../src/content/fictionalFixture';
import { COPY } from '../../src/content/i18n';
import {
  ACTIVE_SCENES,
  ALL_SCENES,
  INCLUDE_WHY_KL3_SCENE,
  getRailInsetPercent,
} from '../../src/content/scenes';

describe('fictionalFixture & 7-scene active registry privacy invariants', () => {
  it('defines 7 active scenes including MODEL and excluding dormant SC03 with sequential step numbers and dynamic rail inset', () => {
    expect(INCLUDE_WHY_KL3_SCENE).toBe(false);
    expect(ACTIVE_SCENES.map((s) => s.id)).toEqual([
      'SC01',
      'MODEL',
      'SC02',
      'SC04',
      'SC05',
      'SC06',
      'SC07',
    ]);
    expect(ACTIVE_SCENES.map((s) => s.stepNumber)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(ALL_SCENES.map((s) => s.id)).toContain('SC03');
    expect(getRailInsetPercent(7)).toBe('7.1429%');
    expect(COPY.en.model.levels).toHaveLength(4);
    expect(COPY.ms.model.levels).toHaveLength(4);
    expect(COPY.en.sc02.stages).toHaveLength(4);
    expect(COPY.ms.sc02.stages).toHaveLength(4);
    expect(COPY.en.sc04.areas).toHaveLength(4);
    expect(COPY.ms.sc04.areas).toHaveLength(4);
  });

  it('uses fictional employee identities, permits only designated TD PIC contact, and omits live Jotform URLs', () => {
    const serialized = JSON.stringify({
      FICTIONAL_EMPLOYEE,
      COMMUNICATION_SAMPLE,
      BOMBA_SAMPLE,
      JOTFORM_COPY,
      SUPERVISOR_COPY,
      en: COPY.en,
      ms: COPY.ms,
    });
    expect(serialized).not.toMatch(/mranti\.jotform\.com/i);
    expect(serialized).not.toMatch(/faruqi|saifuddin/i);
    expect(serialized).not.toMatch(/\b(?!noreply@|hanisahnabihah@)[a-z0-9._%+-]+@mranti\.my\b/i);
    expect(COMMUNICATION_SAMPLE.senderName).toBe('Hanisah Nabihah Azlan');
    expect(COMMUNICATION_SAMPLE.senderEmail).toBe('hanisahnabihah@mranti.my');
    expect(COMMUNICATION_SAMPLE.recipientLabel).toBe('Employee');
    expect(FICTIONAL_EMPLOYEE.employeeId).toBe('DEMO001');
    expect(SUPERVISOR_COPY.emailSubject).toBe('A task is assigned to you.');
  });

  it('uses fixed Malay spelling Tarikh Pembelajaran and provides equal Yes/No elaborations in both locales', () => {
    expect(JOTFORM_COPY.internalDateLabel).toContain('Tarikh Pembelajaran');
    expect(JOTFORM_COPY.externalDateLabel).toContain('Tarikh Pembelajaran');
    for (const locale of ['en', 'ms'] as const) {
      expect(COPY[locale].sc05.elaborations.q2.yes.length).toBeGreaterThan(20);
      expect(COPY[locale].sc05.elaborations.q2.no.length).toBeGreaterThan(20);
      expect(COPY[locale].sc05.elaborations.q3.yes.length).toBeGreaterThan(20);
      expect(COPY[locale].sc05.elaborations.q3.no.length).toBeGreaterThan(20);
    }
  });
});
