import { ChevronRight, Receipt } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { StatusPill } from '@/components/guides/StatusPill';
import { formatCurrencyBRL } from '@/lib/format';
import { getGuideDisplayStatus } from '@/lib/guideStatus';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { Guide } from '@/services/types';

export function GuideRow({ guide, onPress }: { guide: Guide; onPress: () => void }) {
  const { colors } = useTheme();
  const { tone, label } = getGuideDisplayStatus(guide);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${guide.title}, ${guide.competence}, ${formatCurrencyBRL(guide.amountCents)}, ${label}`}
      className="flex-row items-center px-4 py-3 min-h-[56px]"
    >
      <Receipt size={20} color={colors.inkMuted} />

      {/* Labels on the left, numbers/status on the right — a scannable, ledger-like column. */}
      <Box className="ml-3 flex-1 pr-3">
        <Text size="sm" bold className="text-ink" numberOfLines={1}>
          {guide.title}
        </Text>
        <Text size="xs" className="text-ink-muted mt-0.5" numberOfLines={1}>
          {guide.competence}
        </Text>
      </Box>

      <Box className="items-end">
        <Text size="sm" bold className="text-ink">
          {formatCurrencyBRL(guide.amountCents)}
        </Text>
        <Box className="mt-1">
          <StatusPill tone={tone} label={label} />
        </Box>
      </Box>

      <ChevronRight size={18} color={colors.borderStrong} style={{ marginLeft: 8 }} />
    </Pressable>
  );
}
