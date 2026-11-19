import { useState } from 'react';
import { Building2, ChevronDown } from 'lucide-react-native';

import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { CompanyBottomSheet } from '@/components/shared/CompanyBottomSheet';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { Company } from '@/services/types';

type Props = {
  /** The currently-selected company — always shown. */
  company: Company;
  /**
   * The user's full authorized list. Omit it (or pass a single-item array)
   * for a purely informational chip — most ASC clients have exactly one
   * company (see PRODUCT.md "single company is the default experience"),
   * so that must stay the default, not something screens opt into.
   */
  companies?: Company[];
  /** Required only when companies.length > 1 — fires when a different company is picked from the sheet. */
  onSelectCompany?: (companyId: string) => void;
  className?: string;
  /** 'onBrand' is for sitting directly on the Home header's green fill — everywhere else stays 'light' (the default, unchanged). */
  tone?: 'light' | 'onBrand';
};

/**
 * The company context/selector — shared by Home, Guias and Documentos so the
 * pattern stays identical everywhere. Two modes driven purely by how many
 * companies the user is authorized to see, never a separate component:
 *  - 1 company: plain informational label, no chevron, not pressable.
 *  - >1 company: interactive, opens CompanyBottomSheet to switch.
 * Guide/Document Detail intentionally never pass `companies`, so they always
 * render the informational mode regardless of the user's company count —
 * switching company from inside a specific resource wouldn't make sense.
 */
export function CompanyChip({ company, companies, onSelectCompany, className, tone = 'light' }: Props) {
  const [sheetVisible, setSheetVisible] = useState(false);
  const { colors } = useTheme();
  const TONE = {
    light: {
      container: 'bg-surface-secondary',
      icon: colors.brandPrimary,
      name: 'text-ink',
      cnpj: 'text-ink-muted',
      chevron: colors.inkMuted,
    },
    onBrand: {
      // On the permanent brand-green header — theme-invariant white, never
      // routes through theme tokens (see PRODUCT.md "Dark Mode" item 11).
      container: 'bg-white/15',
      icon: '#FFFFFF',
      name: 'text-white',
      cnpj: 'text-white/80',
      chevron: '#FFFFFF',
    },
  } as const;
  const palette = TONE[tone];
  const isMultiCompany = (companies?.length ?? 1) > 1;

  return (
    <>
      <Pressable
        onPress={isMultiCompany ? () => setSheetVisible(true) : undefined}
        disabled={!isMultiCompany}
        hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
        accessibilityRole={isMultiCompany ? 'button' : undefined}
        accessibilityLabel={`Empresa ativa: ${company.name}${isMultiCompany ? '. Toque para trocar de empresa.' : ''}`}
        className={`flex-row items-center self-start rounded-full pl-2.5 pr-3 py-2 ${palette.container} ${className ?? ''}`}
      >
        <Building2 size={14} color={palette.icon} />
        <Text size="sm" bold className={`${palette.name} ml-1.5`} numberOfLines={1}>
          {company.name}
        </Text>
        <Text size="2xs" className={`${palette.cnpj} ml-1.5`}>
          · {company.cnpj}
        </Text>
        {isMultiCompany ? <ChevronDown size={14} color={palette.chevron} style={{ marginLeft: 6 }} /> : null}
      </Pressable>

      {isMultiCompany && companies && onSelectCompany ? (
        <CompanyBottomSheet
          visible={sheetVisible}
          companies={companies}
          selectedCompanyId={company.id}
          onSelect={(companyId) => {
            setSheetVisible(false);
            onSelectCompany(companyId);
          }}
          onClose={() => setSheetVisible(false)}
        />
      ) : null}
    </>
  );
}
