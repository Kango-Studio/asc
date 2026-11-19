import type { Company } from './types';
import { getAuthorizedCompanies, getCurrentUser, getSelectedCompanyId } from './sessionService';

export type ContaData = {
  clientName: string;
  clientEmail: string;
  companies: Company[];
  activeCompanyId: string;
};

/** Conta screen data access — same seam as homeService/guiasService/documentosService. */
export async function getContaData(): Promise<ContaData> {
  const [user, companies, activeCompanyId] = await Promise.all([
    getCurrentUser(),
    getAuthorizedCompanies(),
    getSelectedCompanyId(),
  ]);

  // Conta only ever mounts inside the authenticated app shell — app/_layout.tsx
  // gates that on restoreSession() having found a session first.
  if (!user) throw new Error('getContaData called without an active session');

  return {
    clientName: user.name,
    clientEmail: user.email,
    companies,
    activeCompanyId,
  };
}
