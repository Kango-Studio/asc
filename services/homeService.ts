import type { HomeData } from './types';
import { mockDocuments, mockGuides } from './mock/mockData';
import { getNotifications } from './notificationsService';
import { getAuthorizedCompanies, getCurrentUser, getSelectedCompanyId } from './sessionService';

/**
 * Home screen data access.
 *
 * This is the seam PRODUCT.md calls out: ASC Mobile has no independent
 * accounting database, and this function is where the future Simple One
 * API call belongs. Callers depend only on this function's signature —
 * swapping the mock for a real fetch (loading/error states included)
 * should not require changing any screen or component.
 *
 * Companies/activeCompanyId come from sessionService (single source of
 * truth for "who is logged in and which company is selected"), and
 * notifications come from notificationsService's shared store — both so the
 * Home bell/company chip reflect state changed elsewhere (Notifications
 * screen, a company switch) once Home refetches on focus.
 */
export async function getHomeData(): Promise<HomeData> {
  const [user, companies, activeCompanyId] = await Promise.all([
    getCurrentUser(),
    getAuthorizedCompanies(),
    getSelectedCompanyId(),
  ]);
  const notifications = await getNotifications(companies.map((c) => c.id));

  // Home only ever mounts inside the authenticated app shell — app/_layout.tsx
  // gates that on restoreSession() having found a session first.
  if (!user) throw new Error('getHomeData called without an active session');

  return {
    clientName: user.name,
    companies,
    activeCompanyId,
    overallStatus: 'atencao',
    guides: mockGuides,
    documents: mockDocuments,
    notifications,
  };
}
