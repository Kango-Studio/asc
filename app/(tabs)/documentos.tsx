import { useCallback, useMemo, useState } from 'react';
import { RefreshControl } from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import { Box } from '@/components/ui/box';
import { FadeIn } from '@/components/ui/fade-in';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { SkeletonShimmerProvider } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { CompanyChip } from '@/components/shared/CompanyChip';
import { CategoryFilterTabs } from '@/components/documentos/CategoryFilterTabs';
import { DocumentListRow } from '@/components/documentos/DocumentListRow';
import { DocumentListSkeleton } from '@/components/documentos/DocumentListSkeleton';
import { SearchField } from '@/components/documentos/SearchField';
import { useDelayedFlag } from '@/hooks/useDelayedFlag';
import { matchesCategoryFilter, type DocumentCategoryFilter } from '@/lib/documentCategory';
import { getDocumentosData } from '@/services/documentosService';
import { getAuthorizedCompanies, getSelectedCompanyId, setSelectedCompanyId } from '@/services/sessionService';
import type { ClientDocument, Company } from '@/services/types';
import { useTheme } from '@/lib/theme/ThemeContext';

const DIACRITICS_PATTERN = /[̀-ͯ]/g;

function normalize(text: string): string {
  return text.normalize('NFD').replace(DIACRITICS_PATTERN, '').toLowerCase();
}

function sortByReceivedDesc(documents: ClientDocument[]): ClientDocument[] {
  return [...documents].sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
}

/** The company selector's own data — resolves near-instantly from already-restored session state, so "Documentos" + the chip render immediately, independent of the (genuinely async) document list below. */
type Identity = { companies: Company[]; activeCompanyId: string };

type ListState = { status: 'loading' } | { status: 'ready'; documents: ClientDocument[] } | { status: 'error' };

export default function DocumentosScreen() {
  const { colors } = useTheme();
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [list, setList] = useState<ListState>({ status: 'loading' });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filter, setFilter] = useState<DocumentCategoryFilter>('todos');
  const [query, setQuery] = useState('');

  const loadIdentity = useCallback(async () => {
    const [companies, activeCompanyId] = await Promise.all([getAuthorizedCompanies(), getSelectedCompanyId()]);
    setIdentity({ companies, activeCompanyId });
  }, []);

  // Background-only — never resets to 'loading' itself, so refocusing this
  // tab never flashes a skeleton over documents we already have. A company
  // switch resets to 'loading' explicitly first — see handleSelectCompany.
  const loadList = useCallback(async () => {
    try {
      const result = await getDocumentosData();
      setList({ status: 'ready', documents: result.documents });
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

  const companyDocuments = useMemo(
    () =>
      list.status === 'ready' && activeCompany
        ? list.documents.filter((d) => d.companyId === activeCompany.id)
        : [],
    [list, activeCompany]
  );

  const visibleDocuments = useMemo(() => {
    const normalizedQuery = normalize(query.trim());
    const filtered = companyDocuments.filter((document) => {
      if (!matchesCategoryFilter(document, filter)) return false;
      if (normalizedQuery && !normalize(document.title).includes(normalizedQuery)) return false;
      return true;
    });
    return sortByReceivedDesc(filtered);
  }, [companyDocuments, filter, query]);

  const handleSelectCompany = useCallback(
    async (companyId: string) => {
      await setSelectedCompanyId(companyId);
      setIdentity((current) => (current ? { ...current, activeCompanyId: companyId } : current));
      setFilter('todos');
      setQuery('');
      // Clear the previous company's documents immediately so they can
      // never be shown alongside the new company's identity — see
      // PRODUCT.md "Company switch".
      setList({ status: 'loading' });
      await loadList();
    },
    [loadList]
  );

  const goToDocument = useCallback((documentId: string) => {
    router.push(`/documento/${documentId}`);
  }, []);

  const showListSkeleton = useDelayedFlag(list.status === 'loading', 150);

  if (!identity || !activeCompany) {
    // Identity is sourced from already-restored, in-memory session state —
    // visible for a fraction of a frame at most, no skeleton warranted.
    return <SafeAreaView className="flex-1 bg-surface-sunken" edges={['top', 'bottom']} />;
  }

  const listBody = (() => {
    if (list.status === 'error') {
      return (
        <Box className="mx-4 mt-7 rounded-lg border border-border bg-surface p-4 items-center">
          <Text className="text-ink text-center" bold>
            Não foi possível carregar seus documentos agora.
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
      return <DocumentListSkeleton rows={5} />;
    }

    if (list.status !== 'ready') return null;

    return (
      <FadeIn>
        {visibleDocuments.length === 0 ? (
          <Box className="mx-4 mt-7 rounded-lg border border-border bg-surface p-4">
            <Text size="sm" bold className="text-ink text-center">
              Nenhum documento encontrado
            </Text>
            <Text size="sm" className="text-ink-muted text-center mt-1">
              Tente outra busca ou categoria.
            </Text>
          </Box>
        ) : (
          <Box className="mx-4 mt-5 rounded-lg border border-border bg-surface overflow-hidden">
            {visibleDocuments.map((document, index) => (
              <Box
                key={document.id}
                className={index < visibleDocuments.length - 1 ? 'border-b border-border' : undefined}
              >
                <DocumentListRow document={document} onPress={() => goToDocument(document.id)} />
              </Box>
            ))}
          </Box>
        )}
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
        keyboardShouldPersistTaps="handled"
      >
        <Box className="px-4 pt-3">
          <Heading size="lg" className="text-ink">
            Documentos
          </Heading>
          <CompanyChip
            company={activeCompany}
            companies={identity.companies}
            onSelectCompany={handleSelectCompany}
            className="mt-3"
          />
        </Box>

        <Box className="px-4 mt-5">
          <SearchField value={query} onChangeText={setQuery} />
        </Box>

        <Box className="mt-4">
          <CategoryFilterTabs value={filter} onChange={setFilter} />
        </Box>

        {showListSkeleton ? <SkeletonShimmerProvider>{listBody}</SkeletonShimmerProvider> : listBody}
      </ScrollView>
    </SafeAreaView>
  );
}
