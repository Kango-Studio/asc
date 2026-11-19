import type { GuiasData } from './types';
import { mockGuides } from './mock/mockData';
import { getAuthorizedCompanies, getSelectedCompanyId } from './sessionService';

/**
 * Guias screen data access — same seam as services/homeService.ts. This is
 * where the future Simple One "guides/tax documents" endpoint belongs; the
 * Guias screen depends only on this function's signature.
 */
export async function getGuiasData(): Promise<GuiasData> {
  const [companies, activeCompanyId] = await Promise.all([getAuthorizedCompanies(), getSelectedCompanyId()]);

  return {
    companies,
    activeCompanyId,
    guides: mockGuides,
  };
}
