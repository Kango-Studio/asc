import { useCallback, useEffect, useState } from 'react';
import { Building2 } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';
import { AppHeader } from '@/components/shared/AppHeader';
import { GroupedSection } from '@/components/shared/GroupedSection';
import { getAuthorizedCompanies, getSelectedCompanyId } from '@/services/sessionService';
import type { Company } from '@/services/types';
import { COLORS } from '@/lib/colors';

/**
 * "Minha empresa" / "Minhas empresas" — the same progressive rule as the
 * rest of the app: a single-company user sees plain informational content,
 * a multi-company user sees the full list with the current selection
 * marked. This screen is read-only by design; switching company happens via
 * CompanyChip's bottom sheet (Home/Guias/Documentos), not from here.
 */
export default function ContaEmpresasScreen() {
  const [companies, setCompanies] = useState<Company[] | null>(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const load = useCallback(() => {
    setError(false);
    Promise.all([getAuthorizedCompanies(), getSelectedCompanyId()])
      .then(([result, selected]) => {
        setCompanies(result);
        setSelectedCompanyId(selected);
      })
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
        <AppHeader title="Minha empresa" />
        <Box className="flex-1 items-center justify-center px-6">
          <Text className="text-ink text-center" bold>
            Não foi possível carregar suas empresas agora.
          </Text>
          <Pressable onPress={load} accessibilityRole="button" hitSlop={8} className="mt-3">
            <Text size="sm" bold className="text-brand">
              Tentar novamente
            </Text>
          </Pressable>
        </Box>
      </SafeAreaView>
    );
  }

  if (!companies) {
    // Sourced from already-restored, in-memory session state — visible for
    // a fraction of a frame at most, no skeleton warranted.
    return (
      <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
        <AppHeader title="Minha empresa" />
      </SafeAreaView>
    );
  }

  const isMultiCompany = companies.length > 1;

  if (!isMultiCompany) {
    const company = companies[0];
    return (
      <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
        <AppHeader title="Minha empresa" />
        <Box className="mx-4 mt-5 rounded-lg border border-border bg-surface p-4">
          <Box className="flex-row items-center">
            <Box className="h-11 w-11 items-center justify-center rounded-full bg-brand-soft">
              <Building2 size={20} color={COLORS.brandPrimary} />
            </Box>
            <Box className="ml-3 flex-1">
              <Text size="sm" bold className="text-ink" numberOfLines={1}>
                {company?.name ?? '—'}
              </Text>
              <Text size="xs" className="text-ink-muted mt-0.5">
                {company?.cnpj ?? ''}
              </Text>
            </Box>
          </Box>
        </Box>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
      <AppHeader title="Minhas empresas" subtitle={`${companies.length} empresas vinculadas`} />
      <GroupedSection>
        {companies.map((company) => {
          const isSelected = company.id === selectedCompanyId;
          return (
            <Box key={company.id} className="flex-row items-center px-4 py-3 min-h-[64px]">
              <Box className="h-9 w-9 items-center justify-center rounded-full bg-brand-soft">
                <Building2 size={16} color={COLORS.brandPrimary} />
              </Box>
              <Box className="ml-3 flex-1 pr-2">
                <Text size="sm" bold className="text-ink" numberOfLines={1}>
                  {company.name}
                </Text>
                <Text size="xs" className="text-ink-muted mt-0.5" numberOfLines={1}>
                  {company.cnpj}
                </Text>
              </Box>
              {isSelected ? (
                <Box className="rounded-full bg-brand-soft px-2.5 py-1">
                  <Text size="2xs" bold className="text-brand">
                    Selecionada
                  </Text>
                </Box>
              ) : null}
            </Box>
          );
        })}
      </GroupedSection>
    </SafeAreaView>
  );
}
