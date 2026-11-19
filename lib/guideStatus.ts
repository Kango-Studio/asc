import { formatDateBR, formatDayMonthBR, formatRelativeDaysBR } from './format';
import type { Guide } from '@/services/types';

export type GuideTone = 'danger' | 'warning' | 'success' | 'neutral';

export type GuideDisplayStatus = {
  tone: GuideTone;
  label: string;
};

/** Unpaid guides due within this many days still read as "warning"; further out reads as neutral/non-urgent. */
const WARNING_WINDOW_DAYS = 7;

export function daysUntil(isoDate: string, now: Date = new Date()): number {
  const target = new Date(`${isoDate.split('T')[0]}T00:00:00`);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

/**
 * Client-facing status for a guide: plain-language label plus the semantic
 * tone that drives its pill color. Status is never conveyed by color alone —
 * every tone always ships with this label.
 */
export function getGuideDisplayStatus(guide: Guide, now: Date = new Date()): GuideDisplayStatus {
  if (guide.status === 'paid') {
    return {
      tone: 'success',
      label: guide.paidAt ? `Paga em ${formatDayMonthBR(guide.paidAt)}` : 'Paga',
    };
  }

  const label = formatRelativeDaysBR(guide.dueDate, now);

  if (guide.status === 'overdue') {
    return { tone: 'danger', label };
  }

  const tone: GuideTone = daysUntil(guide.dueDate, now) <= WARNING_WINDOW_DAYS ? 'warning' : 'neutral';
  return { tone, label };
}

/** "Precisa da sua atenção": overdue, or unpaid and due today (or already past). */
export function needsAttention(guide: Guide, now: Date = new Date()): boolean {
  if (guide.status === 'paid') return false;
  return guide.status === 'overdue' || daysUntil(guide.dueDate, now) <= 0;
}

/**
 * Same as getGuideDisplayStatus, but the paid label spells out the full year
 * ("Paga em 22/09/2026") — appropriate for Guide Detail's larger hierarchy,
 * where the short list-row form ("Paga em 22/09") would read as truncated.
 */
export function getGuideDetailStatus(guide: Guide, now: Date = new Date()): GuideDisplayStatus {
  if (guide.status === 'paid') {
    return {
      tone: 'success',
      label: guide.paidAt ? `Paga em ${formatDateBR(guide.paidAt)}` : 'Paga',
    };
  }
  return getGuideDisplayStatus(guide, now);
}

/** The "Situação" field value for Detalhes da guia — deliberately a different register from the status pill's phrasing. */
export function getGuideSituacaoLabel(guide: Guide): string {
  if (guide.status === 'paid') return 'Pago';
  if (guide.status === 'overdue') return 'Pagamento em atraso';
  return 'Aguardando pagamento';
}
