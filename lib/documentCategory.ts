import type { ClientDocument, DocumentKind } from '@/services/types';

export type DocumentCategoryFilter = 'todos' | 'recentes' | 'contratos' | 'comprovantes' | 'guias' | 'outros';

/** How many days back "Recentes" reaches — a real filter, not just list order. */
const RECENT_WINDOW_DAYS = 30;

const CATEGORY_BY_KIND: Record<DocumentKind, Exclude<DocumentCategoryFilter, 'todos' | 'recentes'>> = {
  contrato: 'contratos',
  comprovante: 'comprovantes',
  fiscal: 'guias',
  contabil: 'outros',
  outro: 'outros',
};

/** Client-facing type label shown on each row — never the raw `kind` value. */
const LABEL_BY_KIND: Record<DocumentKind, string> = {
  contrato: 'Contrato social',
  comprovante: 'Comprovante',
  fiscal: 'Documento fiscal',
  contabil: 'Documento contábil',
  outro: 'Outro documento',
};

export function getDocumentCategory(kind: DocumentKind): Exclude<DocumentCategoryFilter, 'todos' | 'recentes'> {
  return CATEGORY_BY_KIND[kind];
}

export function getDocumentTypeLabel(kind: DocumentKind): string {
  return LABEL_BY_KIND[kind];
}

export function isRecent(document: ClientDocument, now: Date = new Date()): boolean {
  const diffMs = now.getTime() - new Date(document.receivedAt).getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays <= RECENT_WINDOW_DAYS;
}

export function matchesCategoryFilter(
  document: ClientDocument,
  filter: DocumentCategoryFilter,
  now: Date = new Date()
): boolean {
  if (filter === 'todos') return true;
  if (filter === 'recentes') return isRecent(document, now);
  return getDocumentCategory(document.kind) === filter;
}
