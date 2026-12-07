import { describe, expect, it } from 'vitest';
import { resolveDoseTimeH } from '../src/utils/doseTime';

describe('dose time when editing', () => {
    it('keeps the exact saved instant when the date field was not changed', () => {
        const saved = 1_800_000_000_123;
        expect(
            resolveDoseTimeH({
                atNow: false,
                dateStr: '2026-11-01T01:30',
                initialDateStr: '2026-11-01T01:30',
                initialTimeH: saved,
            }),
        ).toBe(saved);
    });

    it('parses a date the user did change', () => {
        const expected = new Date('2026-11-02T09:45').getTime() / 3_600_000;
        expect(
            resolveDoseTimeH({
                atNow: false,
                dateStr: '2026-11-02T09:45',
                initialDateStr: '2026-11-01T01:30',
                initialTimeH: 1_800_000_000_123,
            }),
        ).toBe(expected);
    });

    it('uses the current time when "now" is selected', () => {
        const nowMs = 1_900_000_000_000;
        expect(
            resolveDoseTimeH({
                atNow: true,
                dateStr: '2026-11-01T01:30',
                initialDateStr: '2026-11-01T01:30',
                initialTimeH: 1_800_000_000_123,
                nowMs,
            }),
        ).toBe(nowMs / 3_600_000);
    });

    it('falls back to now when the changed date is unparseable', () => {
        const nowMs = 1_900_000_000_000;
        expect(
            resolveDoseTimeH({
                atNow: false,
                dateStr: '',
                initialDateStr: '2026-11-01T01:30',
                initialTimeH: 1_800_000_000_123,
                nowMs,
            }),
        ).toBe(nowMs / 3_600_000);
    });
});
