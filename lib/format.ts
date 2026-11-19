export function formatCurrencyBRL(amountCents: number): string {
  return (amountCents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function formatDateBR(isoDate: string): string {
  const [year, month, day] = isoDate.split('T')[0].split('-');
  return `${day}/${month}/${year}`;
}

export function formatDayMonthBR(isoDate: string): string {
  const [, month, day] = isoDate.split('T')[0].split('-');
  return `${day}/${month}`;
}

export const MONTHS_PT = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

/** e.g. "25 de setembro de 2026". */
export function formatLongDateBR(isoDate: string): string {
  const [year, month, day] = isoDate.split('T')[0].split('-').map(Number);
  return `${day} de ${MONTHS_PT[month - 1]} de ${year}`;
}

/** Returns a plain pt-BR phrase for how far a date is from "now" (days only, no accounting jargon). */
export function formatRelativeDaysBR(isoDate: string, now: Date = new Date()): string {
  const target = new Date(`${isoDate.split('T')[0]}T00:00:00`);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Vence hoje';
  if (diffDays === 1) return 'Vence amanhã';
  if (diffDays > 1) return `Vence em ${diffDays} dias`;
  if (diffDays === -1) return 'Venceu há 1 dia';
  return `Venceu há ${Math.abs(diffDays)} dias`;
}

export function formatRelativeTimeBR(isoDateTime: string, now: Date = new Date()): string {
  const target = new Date(isoDateTime);
  const diffMs = now.getTime() - target.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return 'Hoje';
  if (diffDays === 1) return 'Há 1 dia';
  if (diffDays < 7) return `Há ${diffDays} dias`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks === 1) return 'Há 1 semana';
  return `Há ${diffWeeks} semanas`;
}
