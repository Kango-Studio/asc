import { useCallback, useMemo, useState } from 'react';
import { RefreshControl } from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import { HelpCircle } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { FadeIn } from '@/components/ui/fade-in';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { SkeletonShimmerProvider } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { CompanyChip } from '@/components/shared/CompanyChip';
import { GroupedSection } from '@/components/shared/GroupedSection';
import { CompetenceHelpSheet } from '@/components/guides/CompetenceHelpSheet';
import { FilterTabs, type GuiasFilter } from '@/components/guides/FilterTabs';
import { GuideListSkeleton } from '@/components/guides/GuideListSkeleton';
import { GuideRow } from '@/components/guides/GuideRow';
import { GuiasEmptyState } from '@/components/guides/GuiasEmptyState';
import { useDelayedFlag } from '@/hooks/useDelayedFlag';
import { needsAttention } from '@/lib/guideStatus';
import { getGuiasData } from '@/services/guiasService';
import { getAuthorizedCompanies, getSelectedCompanyId, setSelectedCompanyId } from '@/services/sessionService';
import type { Company, Guide } from '@/services/types';
import { useTheme } from '@/lib/theme/ThemeContext';

function sortByDueDateAsc(guides: Guide[]) {
  return [...guides].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

function sortByPaidDateDesc(guides: Guide[]) {
  return [...guides].sort((a, b) => (b.paidAt ?? b.dueDate).localeCompare(a.paidAt ?? a.dueDate));
}

/** The company selector's own data — resolves near-instantly from already-restored session state, so "Guias" + the chip render immediately, independent of the (genuinely async) guide list below. */
type Identity = { companies: Company[]; activeCompanyId: string };

type ListState = { status: 'loading' } | { status: 'ready'; guides: Guide[] } | { status: 'error' };

export default function GuiasScreen() {
  const { colors } = useTheme();
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [list, setList] = useState<ListState>({ status: 'loading' });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filter, setFilter] = useState<GuiasFilter>('todas');
  const [helpVisible, setHelpVisible] = useState(false);

  const loadIdentity = useCallback(async () => {
    const [companies, activeCompanyId] = await Promise.all([getAuthorizedCompanies(), getSelectedCompanyId()]);
    setIdentity({ companies, activeCompanyId });
  }, []);

  // Background-only — never resets to 'loading' itself, so refocusing this
  // tab never flashes a skeleton over guides we already have. A company
  // switch resets to 'loading' explicitly first — see handleSelectCompany.
  const loadList = useCallback(async () => {
    try {
      const result = await getGuiasData();
      setList({ status: 'ready', guides: result.guides });
    } catch {
      setList((prev) => (prev.status === 'ready' ? prev : { status: 'error' }));
    }
  }, []);

  // Refetches on every focus so a company switched elsewhere (Home, a
  // Notification Center row) is reflected here too.
  useFocusEffect(
    useCallback(() => {
      loadIdentity();
      loadList();
    }, [loadIdentity, loadList])
  );

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await Promise.all([loadIdentity(), loadList()]);
    setIsRefreshing(false);
  }, [loadIdentity, loadList]);

  const activeCompany = useMemo(
    () => (identity ? (identity.companies.find((c) => c.id === identity.activeCompanyId) ?? null) : null),
    [identity]
  );

  const companyGuides = useMemo(
    () =>
      list.status === 'ready' && activeCompany
        ? list.guides.filter((g) => g.companyId === activeCompany.id)
        : [],
    [list, activeCompany]
  );

  const handleSelectCompany = useCallback(
    async (companyId: string) => {
      await setSelectedCompanyId(companyId);
      setIdentity((current) => (current ? { ...current, activeCompanyId: companyId } : current));
      setFilter('todas');
      // Clear the previous company's guides immediately so they can never
      // be shown alongside the new company's identity — see PRODUCT.md
      // "Company switch".
      setList({ status: 'loading' });
      await loadList();
    },
    [loadList]
  );

  const goToGuide = useCallback((guideId: string) => {
    router.push(`/guia/${guideId}`);
  }, []);

  const showListSkeleton = useDelayedFlag(list.status === 'loading', 150);

  if (!identity || !activeCompany) {
    // Identity is sourced from already-restored, in-memory session state —
    // visible for a fraction of a frame at most, no skeleton warranted.
    return <SafeAreaView className="flex-1 bg-surface-sunken" edges={['top', 'bottom']} />;
  }

  const unpaid = companyGuides.filter((g) => g.status !== 'paid');
  const paid = sortByPaidDateDesc(companyGuides.filter((g) => g.status === 'paid'));
  const attention = sortByDueDateAsc(unpaid.filter((g) => needsAttention(g)));
  const upcoming = sortByDueDateAsc(unpaid.filter((g) => !needsAttention(g)));
  const recentPaid = paid.slice(0, 2);

  const renderRow = (guide: Guide) => (
    <GuideRow key={guide.id} guide={guide} onPress={() => goToGuide(guide.id)} />
  );

  const listBody = (() => {
    if (list.status === 'error') {
      return (
        <Box className="mx-4 mt-7 rounded-lg border border-border bg-surface p-4 items-center">
          <Text className="text-ink text-center" bold>
            Não foi possível carregar suas guias agora.
          </Text>
          <Pressable onPress={loadList} accessibilityRole="button" hitSlop={8} className="mt-2">
            <Text size="sm" bold className="text-brand">
              Tentar novamente
            </Text>
          </Pressable>
        </Box>
      );
    }

    if (showListSkeleton) {
      return <GuideListSkeleton rows={5} />;
    }

    if (list.status !== 'ready') return null;

    return (
      <FadeIn>
        <>
          {companyGuides.length === 0 ? (
            <GuiasEmptyState
              title="Nada por aqui ainda"
              subtitle="Assim que a ASC emitir uma guia para sua empresa, ela aparecerá aqui."
            />
          ) : null}

          {filter === 'todas' ? (
            <>
              {attention.length > 0 ? (
                <GroupedSection title="Precisa da sua atenção">{attention.map(renderRow)}</GroupedSection>
              ) : null}
              {upcoming.length > 0 ? (
                <GroupedSection title="Próximos vencimentos">{upcoming.map(renderRow)}</GroupedSection>
              ) : null}
              {recentPaid.length > 0 ? (
                <GroupedSection
                  title="Pagas recentemente"
                  actionLabel="Ver todas"
                  onActionPress={() => setFilter('pagas')}
                >
                  {recentPaid.map(renderRow)}
                </GroupedSection>
              ) : null}
            </>
          ) : null}

          {filter === 'para-pagar' ? (
            unpaid.length === 0 ? (
              <GuiasEmptyState
                title="Tudo certo por aqui"
                subtitle="Você não possui guias pendentes no momento."
              />
            ) : (
              <>
                {attention.length > 0 ? (
                  <GroupedSection title="Precisa da sua atenção">{attention.map(renderRow)}</GroupedSection>
                ) : null}
                {upcoming.length > 0 ? (
                  <GroupedSection title="Próximos vencimentos">{upcoming.map(renderRow)}</GroupedSection>
                ) : null}
              </>
            )
          ) : null}

          {filter === 'pagas' ? (
            <GroupedSection emptyLabel="Nenhum pagamento registrado ainda.">
              {paid.map(renderRow)}
            </GroupedSection>
          ) : null}
        </>
      </FadeIn>
    );
  })();

  return (
    <SafeAreaView className="flex-1 bg-surface-sunken" edges={['top', 'bottom']}>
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
        <Box className="px-4 pt-3">
          <Heading size="lg" className="text-ink">
            Guias
          </Heading>
          <CompanyChip
            company={activeCompany}
            companies={identity.companies}
            onSelectCompany={handleSelectCompany}
            className="mt-3"
          />
        </Box>

        <Box className="mx-4 mt-5">
          <FilterTabs value={filter} onChange={setFilter} />
        </Box>

        <Pressable
          onPress={() => setHelpVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="O que significa competência?"
          className="mx-4 mt-3 flex-row items-center self-start"
          hitSlop={8}
        >
          <HelpCircle size={13} color={colors.inkFaint} />
          <Text size="xs" className="text-ink-muted ml-1">
            O que é "competência"?
          </Text>
        </Pressable>

        {showListSkeleton ? <SkeletonShimmerProvider>{listBody}</SkeletonShimmerProvider> : listBody}
      </ScrollView>

      <CompetenceHelpSheet visible={helpVisible} onClose={() => setHelpVisible(false)} />
    </SafeAreaView>
  );
}
