import { Modal, Pressable as RNPressable } from 'react-native';
import { Building2, Check } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { Company } from '@/services/types';

type Props = {
  visible: boolean;
  companies: Company[];
  selectedCompanyId: string;
  onSelect: (companyId: string) => void;
  onClose: () => void;
};

/**
 * The multi-company switcher — only ever rendered by CompanyChip when the
 * user has more than one authorized company. Built on RN's own Modal (no
 * extra dependency), matching CompetenceHelpSheet's pattern.
 */
export function CompanyBottomSheet({ visible, companies, selectedCompanyId, onSelect, onClose }: Props) {
  const { colors } = useTheme();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <RNPressable
        className="flex-1 justify-end bg-overlay/40"
        onPress={onClose}
        accessibilityLabel="Fechar seleção de empresa"
      >
        <Box className="rounded-t-lg bg-surface-elevated pt-2 pb-6">
          <Box className="self-center w-9 h-1 rounded-full bg-border-strong mt-1 mb-3" />
          <Heading size="sm" className="text-ink px-5 mb-1">
            Selecionar empresa
          </Heading>

          {companies.map((company, index) => {
            const isSelected = company.id === selectedCompanyId;
            return (
              <Pressable
                key={company.id}
                onPress={() => onSelect(company.id)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                accessibilityLabel={`${company.name}, ${company.cnpj}${isSelected ? ', selecionada' : ''}`}
                className={`flex-row items-center px-5 py-3 min-h-[56px] ${
                  index < companies.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <Box className="h-9 w-9 items-center justify-center rounded-full bg-brand-soft">
                  <Building2 size={16} color={colors.brandPrimary} />
                </Box>
                <Box className="ml-3 flex-1 pr-2">
                  <Text size="sm" bold className="text-ink" numberOfLines={1}>
                    {company.name}
                  </Text>
                  <Text size="xs" className="text-ink-muted mt-0.5" numberOfLines={1}>
                    {company.cnpj}
                  </Text>
                </Box>
                {/* The one deliberate use of the secondary brand green — a
                    small, non-text accent marking the current selection,
                    distinct from the primary-green icon above it. */}
                {isSelected ? <Check size={18} color={colors.brandSecondary} /> : null}
              </Pressable>
            );
          })}
        </Box>
      </RNPressable>
    </Modal>
  );
}
