import { describe, it, expect } from 'vitest';
import {
  BOMBA_SAMPLE,
  FICTIONAL_EMPLOYEE,
  JOTFORM_COPY,
  SUPERVISOR_COPY,
} from '../../src/content/fictionalFixture';
import { COPY } from '../../src/content/i18n';
import { ALL_SCENES } from '../../src/content/scenes';

describe('fictionalFixture & 7-scene privacy invariants', () => {
  it('defines all seven approved scenes in order with 4 journey stages and 4 application areas in ENG & BM', () => {
    expect(ALL_SCENES.map((s) => s.id)).toEqual([
      'SC01',
      'SC02',
      'SC03',
      'SC04',
      'SC05',
      'SC06',
      'SC07',
    ]);
    expect(COPY.en.sc02.stages).toHaveLength(4);
    expect(COPY.ms.sc02.stages).toHaveLength(4);
    expect(COPY.en.sc04.areas).toHaveLength(4);
    expect(COPY.ms.sc04.areas).toHaveLength(4);
  });

  it('uses strictly fictional identities with no personal MRANTI emails or live Jotform URLs', () => {
    const serialized = JSON.stringify({
      FICTIONAL_EMPLOYEE,
      BOMBA_SAMPLE,
      JOTFORM_COPY,
      SUPERVISOR_COPY,
      en: COPY.en,
      ms: COPY.ms,
    });
    expect(serialized).not.toMatch(/mranti\.jotform\.com/i);
    expect(serialized).not.toMatch(/\b(?!noreply@)[a-z0-9._%+-]+@mranti\.my\b/i);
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
