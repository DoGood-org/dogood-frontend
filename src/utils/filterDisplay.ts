import { format, isValid, parseISO } from 'date-fns';
import type { FilterValues } from '@/types/admin/filters';

export const formatFilterLabel = (
  key: keyof FilterValues,
  value: unknown
): string => {
  if (key === 'dateRange' && value && typeof value === 'object') {
    const range = value as { from?: Date; to?: Date };
    const from = range.from ? format(range.from, 'dd MMM') : '';
    const to = range.to ? format(range.to, 'dd MMM') : '';
    return from && to ? `${from} – ${to}` : from || to || '';
  }
  return String(value).toLowerCase();
};

export const formatRangeLabel = (
  fromISO: string | null,
  toISO: string | null
): string => {
  const from = fromISO ? parseISO(fromISO) : null;
  const to = toISO ? parseISO(toISO) : null;
  const fromValid = from && isValid(from);
  const toValid = to && isValid(to);

  if (fromValid && toValid) {
    return `${format(from!, 'dd MMM')} – ${format(to!, 'dd MMM')}`;
  }
  if (fromValid) return `from ${format(from!, 'dd MMM')}`;
  if (toValid) return `until ${format(to!, 'dd MMM')}`;
  return '';
};

export const isActiveFilterValue = (value: unknown): boolean => {
  if (value == null) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (typeof value === 'object' && 'from' in (value as object)) {
    return Boolean((value as { from?: Date }).from);
  }
  return true;
};

export const activeFilterLabels = (filters: FilterValues): string[] =>
  (Object.entries(filters) as [keyof FilterValues, unknown][])
    .filter(([, value]) => isActiveFilterValue(value))
    .map(([key, value]) => formatFilterLabel(key, value));
