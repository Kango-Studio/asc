import type { ClientNotification } from '@/services/types';

export type NotificationDateGroup = 'hoje' | 'esta-semana' | 'anteriores';

const GROUP_LABEL: Record<NotificationDateGroup, string> = {
  hoje: 'Hoje',
  'esta-semana': 'Esta semana',
  anteriores: 'Anteriores',
};

function dateGroupFor(isoDateTime: string, now: Date): NotificationDateGroup {
  const created = new Date(isoDateTime);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfCreated = new Date(created.getFullYear(), created.getMonth(), created.getDate());
  const diffDays = Math.round((startOfToday.getTime() - startOfCreated.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return 'hoje';
  if (diffDays < 7) return 'esta-semana';
  return 'anteriores';
}

export type NotificationGroupBucket = {
  group: NotificationDateGroup;
  label: string;
  items: ClientNotification[];
};

/**
 * Groups notifications into Hoje / Esta semana / Anteriores, newest first
 * inside each group. Empty groups are omitted entirely.
 */
export function groupNotificationsByDate(
  notifications: ClientNotification[],
  now: Date = new Date()
): NotificationGroupBucket[] {
  const order: NotificationDateGroup[] = ['hoje', 'esta-semana', 'anteriores'];
  const buckets: Record<NotificationDateGroup, ClientNotification[]> = {
    hoje: [],
    'esta-semana': [],
    anteriores: [],
  };

  for (const notification of notifications) {
    buckets[dateGroupFor(notification.createdAt, now)].push(notification);
  }

  return order
    .map((group) => ({
      group,
      label: GROUP_LABEL[group],
      items: [...buckets[group]].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    }))
    .filter((bucket) => bucket.items.length > 0);
}
