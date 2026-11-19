import { MONTHS_PT } from './format';

/** Guide.competence is always stored as "Competência MM/YYYY" — parsed here, never restructured at the source. */
function parseCompetence(competence: string): { month: number; year: number } | null {
  const match = competence.match(/(\d{2})\/(\d{4})/);
  if (!match) return null;
  return { month: Number(match[1]), year: Number(match[2]) };
}

/** e.g. "Competência setembro/2026" — for the guide identity line. */
export function formatCompetenceTitle(competence: string): string {
  const parsed = parseCompetence(competence);
  if (!parsed) return competence;
  return `Competência ${MONTHS_PT[parsed.month - 1]}/${parsed.year}`;
}

/** e.g. "Setembro de 2026" — for the Detalhes da guia field value. */
export function formatCompetenceFieldValue(competence: string): string {
  const parsed = parseCompetence(competence);
  if (!parsed) return competence;
  const month = MONTHS_PT[parsed.month - 1];
  return `${month.charAt(0).toUpperCase()}${month.slice(1)} de ${parsed.year}`;
}

/** e.g. "setembro/2026" — no "Competência" prefix, for composing with a guide title elsewhere (e.g. "DAS — setembro/2026"). */
export function formatCompetenceShort(competence: string): string {
  const parsed = parseCompetence(competence);
  if (!parsed) return competence;
  return `${MONTHS_PT[parsed.month - 1]}/${parsed.year}`;
}
