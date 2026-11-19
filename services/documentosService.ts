import type { ClientDocument, Company, DocumentosData } from './types';
import { mockCompanies, mockDocuments } from './mock/mockData';
import { getAuthorizedCompanies, getSelectedCompanyId } from './sessionService';

/**
 * Documentos screen data access — same seam as homeService/guiasService.
 * This is where Simple One's documents endpoint belongs; the screen depends
 * only on this function's signature.
 */
export async function getDocumentosData(): Promise<DocumentosData> {
  const [companies, activeCompanyId] = await Promise.all([getAuthorizedCompanies(), getSelectedCompanyId()]);

  return {
    companies,
    activeCompanyId,
    documents: mockDocuments,
  };
}

export type DocumentoDetailData = {
  document: ClientDocument;
  company: Company;
};

/** Single-document data access — same seam as guiaDetailService.getGuiaDetail. */
export async function getDocumentoDetail(documentId: string): Promise<DocumentoDetailData | null> {
  const document = mockDocuments.find((d) => d.id === documentId);
  if (!document) return null;

  const company = mockCompanies.find((c) => c.id === document.companyId);
  if (!company) return null;

  return { document, company };
}

/**
 * Mock persistence for the read-receipt rule: mutates the shared in-memory
 * mock store so "Novo" clears everywhere the document appears, but only
 * once VIEW has genuinely fired — never from OPEN. Replace with a real
 * Simple One write once that integration exists.
 */
export async function markDocumentAsViewed(documentId: string): Promise<void> {
  const document = mockDocuments.find((d) => d.id === documentId);
  if (document && document.readAt === null) {
    document.readAt = new Date().toISOString();
  }
}
