import { describe, expect, it } from '@jest/globals';
import { DailyTag } from '../../constants/enums';
import {
  normalizeTodayCheckInEntry,
  validateTodayCheckInDraft,
} from '../todayCheckIn';

describe('todayCheckIn', () => {
  it('normalizes a check-in draft into an entry for its date', () => {
    expect(
      normalizeTodayCheckInEntry('2026-05-07', {
        mood: 'good',
        note: 'Long but steady day.',
        tags: [DailyTag.REST_DAY, DailyTag.BUSY],
      })
    ).toEqual({
      date: '2026-05-07',
      mood: 'good',
      note: 'Long but steady day.',
      tags: [DailyTag.REST_DAY, DailyTag.BUSY],
    });
  });

  it('rejects tags outside the fixed DailyTag list', () => {
    const validation = validateTodayCheckInDraft({
      note: '',
      tags: ['unknown_tag' as DailyTag],
    });

    expect(validation).toEqual({
      ok: false,
      error: 'Choose only supported context tags.',
    });
  });

  it('allows an empty save as a checked-in state', () => {
    expect(validateTodayCheckInDraft({ note: '', tags: [] })).toEqual({ ok: true });
    expect(normalizeTodayCheckInEntry('2026-05-07', { note: '', tags: [] })).toEqual({
      date: '2026-05-07',
    });
  });
});
