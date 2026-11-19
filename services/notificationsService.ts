import type { ClientNotification } from './types';
import { mockNotifications } from './mock/mockData';

/**
 * Notification Center data access — same seam as every other *Service.ts
 * (see PRODUCT.md "Simple One dependency"). Owns the single in-memory,
 * mutable copy of notification state so read receipts persist across the
 * Home bell and the Notifications screen within a session. Replace the body
 * of each function with a real Simple One / push-backed endpoint later;
 * every call site already depends only on these signatures. Records are
 * kept self-contained (title/message/secondary already rendered) so they
 * can be produced directly from a future push-notification payload without
 * a live join against guides/documents.
 *
 * Every function is scoped by an explicit companyIds list rather than a
 * single companyId — callers pass their own authorized companies (from
 * sessionService), so this same signature serves single-company and
 * multi-company users identically; no separate code path exists for either.
 */
let notificationsStore: ClientNotification[] = mockNotifications.map((n) => ({ ...n }));

export async function getNotifications(companyIds: string[]): Promise<ClientNotification[]> {
  return notificationsStore.filter((n) => companyIds.includes(n.companyId)).map((n) => ({ ...n }));
}

export async function markNotificationAsRead(notificationId: string): Promise<void> {
  const notification = notificationsStore.find((n) => n.id === notificationId);
  if (notification && notification.readAt === null) {
    notification.readAt = new Date().toISOString();
  }
}

export async function markAllNotificationsAsRead(companyIds: string[]): Promise<void> {
  const now = new Date().toISOString();
  notificationsStore = notificationsStore.map((n) =>
    companyIds.includes(n.companyId) && n.readAt === null ? { ...n, readAt: now } : n
  );
}
