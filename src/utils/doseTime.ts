/** The instant a dose form should save, preserving an edited dose's exact time. */
export interface DoseTimeInput {
    atNow: boolean;
    dateStr: string;
    initialDateStr: string | null;
    initialTimeH: number | null;
    nowMs?: number;
}

/**
 * `datetime-local` has no offset, so an instant in the repeated hour when
 * clocks go back is ambiguous: parsing the unchanged string can pick the other
 * occurrence and move a saved dose by an hour. When an existing dose is edited
 * and its field was not touched, keep the stored instant instead of reparsing
 * it. A changed field, a new dose, or "now" still resolves normally.
 */
export const resolveDoseTimeH = ({
    atNow,
    dateStr,
    initialDateStr,
    initialTimeH,
    nowMs = Date.now(),
}: DoseTimeInput): number => {
    if (atNow) return nowMs / 3_600_000;
    if (initialTimeH !== null && initialDateStr !== null && dateStr === initialDateStr) return initialTimeH;
    const parsed = new Date(dateStr).getTime();
    return Number.isFinite(parsed) ? parsed / 3_600_000 : nowMs / 3_600_000;
};
