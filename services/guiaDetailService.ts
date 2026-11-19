import type { GuiaDetailData } from './types';
import { mockCompanies, mockGuides } from './mock/mockData';

/**
 * Single-guide data access — same seam as homeService/guiasService. This is
 * where Simple One's single-guide endpoint belongs; the screen depends only
 * on this function's signature and the id it's given via the route.
 */
export async function getGuiaDetail(guideId: string): Promise<GuiaDetailData | null> {
  const guide = mockGuides.find((g) => g.id === guideId);
  if (!guide) return null;

  const company = mockCompanies.find((c) => c.id === guide.companyId);
  if (!company) return null;

  return { guide, company };
}
