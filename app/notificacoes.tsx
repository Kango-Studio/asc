import { useCallback, useEffect, useMemo, useState } from 'react';
import { RefreshControl } from 'react-native';
import { router } from 'expo-router';

import { Box } from '@/components/ui/box';
import { FadeIn } from '@/components/ui/fade-in';
import { Pressable } from '@/components/ui/pressable';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { SkeletonShimmerProvider } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { AppHeader } from '@/components/shared/AppHeader';
import { GroupedSection } from '@/components/shared/GroupedSection';
import { NotificationFilterTabs, type NotificationsFilter } from '@/components/notifications/NotificationFilterTabs';
import { NotificationListSkeleton } from '@/components/notifications/NotificationListSkeleton';
import { NotificationRow } from '@/components/notifications/NotificationRow';
import { useTheme } from '@/lib/theme/ThemeContext';
import { NotificationsEmptyState } from '@/components/notifications/NotificationsEmptyState';
import { useDelayedFlag } from '@/hooks/useDelayedFlag';
import { groupNotificationsByDate } from '@/lib/notificationGrouping';
import {
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from '@/services/notificationsService';
import { getAuthorizedCompanies, setSelectedCompanyId } from '@/services/sessionService';
import type { ClientNotification, Company } from '@/services/types';

type ListState =
  | { status: 'loading' }
  | { status: 'ready'; notifications: ClientNotification[] }
  | { status: 'error' };

/**
 * Notification Center — reached only from Home's bell, never from bottom
 * navigation. Always scoped to the current user's own authorized companies
 * (see PRODUCT.md "single company is the default experience"): a
 * single-company user only ever sees that company's notifications; a
 * multi-company user sees all of them together, each row identifying its
 * company, and opening one belonging to a company other than the currently
 * selected one switches the global selection before navigating — this is
 * the one place a notification is allowed to change company context.
 */
export default function NotificacoesScreen() {
  const { colors } = useTheme();
  // Resolves near-instantly from already-restored session state — the
  // header title and filter tabs never wait on this.
  const [companies, setCompanies] = useState<Company[] | null>(null);
  const [list, setList] = useState<ListState>({ status: 'loading' });
  const [filter, setFilter] = useState<NotificationsFilter>('todas');

  const loadCompanies = useCallback(async () => {
    const result = await getAuthorizedCompanies();
    setCompanies(result);
    return result;
  }, []);

  const loadNotifications = useCallback(async (authorizedCompanies: Company[]) => {
    try {
      const result = await getNotifications(authorizedCompanies.map((c) => c.id));
      setList({ status: 'ready', notifications: result });
    } catch {
      setList((prev) => (prev.status === 'ready' ? prev : { status: 'error' }));
    }
  }, []);

  const load = useCallback(async () => {
    const authorizedCompanies = await loadCompanies();
    await loadNotifications(authorizedCompanies);
  }, [loadCompanies, loadNotifications]);

  useEffect(() => {
    load();
  }, [load]);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await load();
    setIsRefreshing(false);
  }, [load]);

  const isMultiCompany = (companies?.length ?? 1) > 1;
  const companyNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const company of companies ?? []) map.set(company.id, company.name);
    return map;
  }, [companies]);

  const notifications = list.status === 'ready' ? list.notifications : [];

  const unreadCount = useMemo(() => notifications.filter((n) => n.readAt === null).length, [notifications]);

  const visibleNotifications = useMemo(() => {
    return filter === 'nao-lidas' ? notifications.filter((n) => n.readAt === null) : notifications;
  }, [notifications, filter]);

  const groups = useMemo(() => groupNotificationsByDate(visibleNotifications), [visibleNotifications]);

  const handleMarkAllAsRead = useCallback(async () => {
    if (!companies) return;
    const companyIds = companies.map((c) => c.id);

    setList((current) =>
      current.status === 'ready'
        ? {
            status: 'ready',
            notifications: current.notifications.map((n) =>
              n.readAt === null ? { ...n, readAt: new Date().toISOString() } : n
            ),
          }
        : current
    );
    await markAllNotificationsAsRead(companyIds);
  }, [companies]);

  const handleNotificationPress = useCallback(
    (notification: ClientNotification) => {
      setList((current) =>
        current.status === 'ready'
          ? {
              status: 'ready',
              notifications: current.notifications.map((n) =>
                n.id === notification.id && n.readAt === null ? { ...n, readAt: new Date().toISOString() } : n
              ),
            }
          : current
      );
      // Fire-and-forget: read state persists in the shared store even if the
      // client navigates away before this resolves.
      markNotificationAsRead(notification.id);

      // A multi-company user may open a notification that belongs to a
      // company other than the one currently selected — switch context
      // first so Home/Guias/Documentos are consistent when the user
      // eventually returns to them.
      if (isMultiCompany) {
        setSelectedCompanyId(notification.companyId);
      }

      if (notification.resourceType === 'guide' && notification.resourceId) {
        router.push(`/guia/${notification.resourceId}`);
      } else if (notification.resourceType === 'document' && notification.resourceId) {
        router.push(`/documento/${notification.resourceId}`);
      }
      // GENERAL (or any notification without a resource) has no destination —
      // marking as read above is the only effect.
    },
    [isMultiCompany]
  );

  const showListSkeleton = useDelayedFlag(list.status === 'loading', 150);

  const subtitle =
    list.status === 'ready'
      ? unreadCount > 0
        ? `${unreadCount} não lida${unreadCount > 1 ? 's' : ''}`
        : 'Todas as notificações foram lidas'
      : undefined;

  const listBody = (() => {
    if (list.status === 'error') {
      return (
        <Box className="flex-1 items-center justify-center px-6">
          <Text className="text-ink text-center" bold>
            Não foi possível carregar suas notificações agora.
          </Text>
          <Pressable onPress={load} accessibilityRole="button" hitSlop={8} className="mt-3">
            <Text size="sm" bold className="text-brand">
              Tentar novamente
            </Text>
          </Pressable>
        </Box>
      );
    }

    if (showListSkeleton) {
      return <NotificationListSkeleton rows={5} />;
    }

    if (list.status !== 'ready') return null;

    return (
      <FadeIn>
        <>
          {visibleNotifications.length === 0 ? (
            filter === 'nao-lidas' ? (
              <NotificationsEmptyState title="Nenhuma notificação não lida." />
            ) : (
              <NotificationsEmptyState
                title="Você está em dia"
                subtitle="Novas guias, documentos e avisos aparecerão aqui."
              />
            )
          ) : (
            groups.map(({ group, label, items }) => (
              <GroupedSection key={group} title={label}>
                {items.map((notification) => (
                  <NotificationRow
                    key={notification.id}
                    notification={notification}
                    companyName={isMultiCompany ? companyNameById.get(notification.companyId) : undefined}
                    onPress={() => handleNotificationPress(notification)}
                  />
                ))}
              </GroupedSection>
            ))
          )}
        </>
      </FadeIn>
    );
  })();

  return (
    <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
      <AppHeader
        title="Notificações"
        subtitle={subtitle}
        rightAction={unreadCount > 0 ? { label: 'Marcar todas', onPress: handleMarkAllAsRead } : undefined}
      />
      {list.status === 'error' ? (
        listBody
      ) : (
        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={colors.brandPrimary}
              colors={[colors.brandPrimary]}
              progressBackgroundColor={colors.surface}
            />
          }
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          <Box className="mx-4 mt-4">
            <NotificationFilterTabs value={filter} onChange={setFilter} />
          </Box>

          {showListSkeleton ? <SkeletonShimmerProvider>{listBody}</SkeletonShimmerProvider> : listBody}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
