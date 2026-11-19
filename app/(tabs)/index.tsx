import { useCallback, useMemo, useState } from 'react';
import { RefreshControl } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FileText, HelpCircle, MessageCircle, Receipt } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { FadeIn } from '@/components/ui/fade-in';
import { Pressable } from '@/components/ui/pressable';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { SkeletonShimmerProvider } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { HomeHeader } from '@/components/home/HomeHeader';
import { HomeStatusCardSkeleton } from '@/components/home/HomeStatusCardSkeleton';
import { NoticeListSkeleton } from '@/components/home/NoticeListSkeleton';
import { NoticeRow } from '@/components/home/NoticeRow';
import { QuickActionsGrid, type QuickAction } from '@/components/home/QuickActionsGrid';
import { StatusCard } from '@/components/home/StatusCard';
import { GroupedSection } from '@/components/shared/GroupedSection';
import { useDelayedFlag } from '@/hooks/useDelayedFlag';
import { useTheme } from '@/lib/theme/ThemeContext';
import { getHomeData } from '@/services/homeService';
import {
  getAuthorizedCompanies,
  getCurrentUser,
  getSelectedCompanyId,
  setSelectedCompanyId,
} from '@/services/sessionService';
import { startSupportConversation } from '@/services/supportService';
import type { Company, HomeData, NotificationType } from '@/services/types';

// "Novidades" caps at 3 on Home — Conta's notification center is the full history.
const MAX_NOTICE_ITEMS = 3;

function greetingForNow(date: Date): string {
  const hour = date.getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

type NoticeItem = {
  id: string;
  type: NotificationType;
  title: string;
  subtitle: string;
  isNew: boolean;
  onPress: () => void;
  sortKey: string;
};

// Home's "Novidades" preview only ever surfaces these three event types —
// due/overdue reminders and general notices live in the full Notification
// Center, reached via the bell.
const NOTICE_TYPES: NotificationType[] = ['NEW_DOCUMENT', 'NEW_GUIDE', 'PAYMENT_CONFIRMED'];

/**
 * Everything needed to render the header/greeting/company chip — sourced
 * directly from sessionService's already-restored, in-memory session state,
 * so it's available essentially instantly (no skeleton warranted). Kept
 * separate from `dashboard` below so a company switch can update this
 * immediately while the (genuinely async) dashboard data catches up.
 */
type Identity = { clientName: string; companies: Company[]; activeCompanyId: string };

type DashboardState = { status: 'loading' } | { status: 'ready'; data: HomeData } | { status: 'error' };

export default function HomeScreen() {
  const { colors } = useTheme();
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [dashboard, setDashboard] = useState<DashboardState>({ status: 'loading' });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadIdentity = useCallback(async () => {
    const [user, companies, activeCompanyId] = await Promise.all([
      getCurrentUser(),
      getAuthorizedCompanies(),
      getSelectedCompanyId(),
    ]);
    if (!user) return; // Home only ever mounts inside the authenticated app shell.
    setIdentity({ clientName: user.name, companies, activeCompanyId });
  }, []);

  // Background-only: never resets to 'loading' itself, so returning to this
  // tab (or a Notification Center read-state change) never flashes a
  // skeleton over dashboard data we already have. Company switches reset to
  // 'loading' explicitly beforehand — see handleSelectCompany.
  const loadDashboard = useCallback(async () => {
    try {
      const result = await getHomeData();
      setDashboard({ status: 'ready', data: result });
    } catch {
      setDashboard((prev) => (prev.status === 'ready' ? prev : { status: 'error' }));
    }
  }, []);

  // Refetches on every focus so the bell/Novidades reflect read state set on
  // the Notifications screen when the user navigates back.
  useFocusEffect(
    useCallback(() => {
      loadIdentity();
      loadDashboard();
    }, [loadIdentity, loadDashboard])
  );

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await Promise.all([loadIdentity(), loadDashboard()]);
    setIsRefreshing(false);
  }, [loadIdentity, loadDashboard]);

  const activeCompany = useMemo(
    () => (identity ? (identity.companies.find((c) => c.id === identity.activeCompanyId) ?? null) : null),
    [identity]
  );

  const companyGuides = useMemo(
    () =>
      dashboard.status === 'ready' && activeCompany
        ? dashboard.data.guides.filter((g) => g.companyId === activeCompany.id)
        : [],
    [dashboard, activeCompany]
  );
  const companyDocuments = useMemo(
    () =>
      dashboard.status === 'ready' && activeCompany
        ? dashboard.data.documents.filter((d) => d.companyId === activeCompany.id)
        : [],
    [dashboard, activeCompany]
  );
  const companyNotifications = useMemo(
    () =>
      dashboard.status === 'ready' && activeCompany
        ? dashboard.data.notifications.filter((n) => n.companyId === activeCompany.id)
        : [],
    [dashboard, activeCompany]
  );

  const unpaidGuidesSorted = useMemo(
    () => [...companyGuides].filter((g) => g.status !== 'paid').sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
    [companyGuides]
  );

  // "Pagar guia" quick action resolves to the single most urgent payable
  // guide (overdue first, else the nearest due date) — never a generic,
  // context-less payment shortcut.
  const mostUrgentGuide = useMemo(
    () => unpaidGuidesSorted.find((g) => g.status === 'overdue') ?? unpaidGuidesSorted[0] ?? null,
    [unpaidGuidesSorted]
  );

  const noticeItems = useMemo<NoticeItem[]>(() => {
    return companyNotifications
      .filter((n) => NOTICE_TYPES.includes(n.type))
      .map((n) => ({
        id: n.id,
        type: n.type,
        title: n.message,
        subtitle: n.secondary ?? '',
        isNew: n.readAt === null,
        onPress: () => {
          if (n.resourceType === 'guide' && n.resourceId) router.push(`/guia/${n.resourceId}`);
          else if (n.resourceType === 'document' && n.resourceId) router.push(`/documento/${n.resourceId}`);
        },
        sortKey: n.createdAt,
      }))
      .sort((a, b) => b.sortKey.localeCompare(a.sortKey))
      .slice(0, MAX_NOTICE_ITEMS);
  }, [companyNotifications]);

  // Derived strictly from unread notification data — never hardcoded. Scoped
  // to every authorized company (not just the active one): the bell opens
  // the Notification Center, which always aggregates all of them, so a
  // multi-company user must still see the dot after switching to a company
  // with nothing unread of its own.
  const hasUnreadNotifications = useMemo(
    () => (dashboard.status === 'ready' ? dashboard.data.notifications.some((n) => n.readAt === null) : false),
    [dashboard]
  );

  const summaryIndicators = useMemo(() => {
    const paraPagar = companyGuides.filter((g) => g.status !== 'paid').length;
    const vencidas = companyGuides.filter((g) => g.status === 'overdue').length;
    const novosDocumentos = companyDocuments.filter((d) => d.readAt === null).length;

    const indicators = [
      { key: 'para-pagar', value: paraPagar, label: 'Para pagar' },
      { key: 'vencidas', value: vencidas, label: 'Vencida' },
      { key: 'novos-documentos', value: novosDocumentos, label: 'Novos documentos' },
    ];
    return indicators.some((i) => i.value > 0) ? indicators : [];
  }, [companyGuides, companyDocuments]);

  const handleSelectCompany = useCallback(
    async (companyId: string) => {
      await setSelectedCompanyId(companyId);
      // Reflect the new company in the header immediately...
      setIdentity((current) => (current ? { ...current, activeCompanyId: companyId } : current));
      // ...and clear the previous company's dashboard data so it can never
      // be shown alongside the new company's identity — this is what
      // prevents "Padaria" + Aurora's old numbers from ever being visible
      // together during a company switch.
      setDashboard({ status: 'loading' });
      await loadDashboard();
    },
    [loadDashboard]
  );

  const handleSupportPress = useCallback(async () => {
    await startSupportConversation();
    router.push('/conta/falar-com-asc');
  }, []);

  const showDashboardSkeleton = useDelayedFlag(dashboard.status === 'loading', 150);

  if (!identity || !activeCompany) {
    // Identity is sourced from already-restored, in-memory session state —
    // this branch is only ever visible for a fraction of a frame on the
    // very first mount (already behind the startup splash reveal), so no
    // skeleton/spinner is warranted here.
    return <SafeAreaView className="flex-1 bg-surface-sunken" />;
  }

  const quickActions: QuickAction[] = [
    {
      key: 'pagar',
      label: 'Pagar guia',
      icon: Receipt,
      onPress: () => router.push(mostUrgentGuide ? `/guia/${mostUrgentGuide.id}` : '/guias'),
    },
    {
      key: 'documentos',
      label: 'Documentos',
      icon: FileText,
      onPress: () => router.push('/documentos'),
    },
    {
      key: 'contato',
      label: 'Falar com ASC',
      icon: MessageCircle,
      onPress: () => router.push('/conta/falar-com-asc'),
    },
    {
      key: 'ajuda',
      label: 'Ajuda',
      icon: HelpCircle,
      onPress: () => router.push('/conta/central-ajuda'),
    },
  ];

  const dashboardBody = (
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
      <HomeHeader
        greeting={greetingForNow(new Date())}
        clientFirstName={identity.clientName.split(' ')[0]}
        activeCompany={activeCompany}
        companies={identity.companies}
        onSelectCompany={handleSelectCompany}
        hasUnreadNotifications={hasUnreadNotifications}
        onHelpPress={() => router.push('/conta/central-ajuda')}
        onNotificationsPress={() => router.push('/notificacoes')}
      />

      {dashboard.status === 'error' ? (
        <Box className="mx-4 -mt-8 rounded-lg border border-border bg-surface p-4 items-center">
          <Text className="text-ink text-center" bold>
            Não foi possível carregar suas informações agora.
          </Text>
          <Pressable onPress={loadDashboard} accessibilityRole="button" hitSlop={8} className="mt-2">
            <Text size="sm" bold className="text-brand">
              Tentar novamente
            </Text>
          </Pressable>
        </Box>
      ) : showDashboardSkeleton ? (
        <HomeStatusCardSkeleton />
      ) : dashboard.status === 'ready' ? (
        <FadeIn>
          <StatusCard
            guides={companyGuides}
            summaryIndicators={summaryIndicators}
            onViewPending={() => router.push('/guias')}
          />
        </FadeIn>
      ) : null}

      <QuickActionsGrid actions={quickActions} />

      <GroupedSection
        title="Novidades"
        actionLabel="Ver todas"
        onActionPress={() => router.push('/notificacoes')}
        emptyLabel="Nenhuma novidade por enquanto."
      >
        {dashboard.status === 'error'
          ? []
          : showDashboardSkeleton
            ? [<NoticeListSkeleton key="skeleton" rows={3} />]
            : dashboard.status === 'ready'
              ? noticeItems.map((item) => (
                  <NoticeRow
                    key={item.id}
                    type={item.type}
                    title={item.title}
                    subtitle={item.subtitle}
                    isNew={item.isNew}
                    onPress={item.onPress}
                  />
                ))
              : []}
      </GroupedSection>
    </ScrollView>
  );

  return (
    <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
      {/* Home is the one screen with a colored top area — light icons only while it's focused. */}
      <StatusBar style="light" />
      {showDashboardSkeleton ? <SkeletonShimmerProvider>{dashboardBody}</SkeletonShimmerProvider> : dashboardBody}
    </SafeAreaView>
  );
}
