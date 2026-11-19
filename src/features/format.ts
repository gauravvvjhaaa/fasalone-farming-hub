import type { Language } from '@/i18n/strings';
import type { MandiRecord } from '@/types/api';

export const crops = ['wheat', 'paddy', 'mustard'] as const;
export type Crop = (typeof crops)[number];

export function numericPrice(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string' && value.trim() === '') return null;
  const amount = Number(value);
  return Number.isFinite(amount) ? amount : null;
}

export function formatPrice(
  value: string | number | null | undefined,
  notReported = 'Not reported',
  locale = 'en-IN',
): string {
  const amount = numericPrice(value);
  return amount === null ? notReported : `₹${amount.toLocaleString(locale)}`;
}

export function localeFor(language: Language) {
  return language === 'hi' ? 'hi-IN' : 'en-IN';
}

function dateValue(value: string, dateOnly: boolean) {
  if (!value) return null;
  const normalized = dateOnly && /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? `${value}T00:00:00+05:30`
    : value;
  const date = new Date(normalized);
  return Number.isFinite(date.getTime()) ? date : null;
}

export function formatDate(value: string | null | undefined, language: Language): string {
  if (!value) return '—';
  const date = dateValue(value, true);
  if (!date) return '—';
  return new Intl.DateTimeFormat(localeFor(language), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(date);
}

export function formatDateTime(value: string | null | undefined, language: Language): string {
  if (!value) return '—';
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return formatDate(value, language);
  const date = dateValue(value, false);
  if (!date) return '—';
  return new Intl.DateTimeFormat(localeFor(language), {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  }).format(date);
}

/** Pick the newest reported record for each supported crop, without inventing missing prices. */
export function latestCropHighlights(records: MandiRecord[]): MandiRecord[] {
  return crops.flatMap((crop) => {
    const latest = records
      .filter((record) => record.commodity === crop)
      .sort((a, b) => b.arrival_date.localeCompare(a.arrival_date))[0];
    return latest ? [latest] : [];
  });
}
