import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { formatCurrencyBRL } from '@/lib/format';
import { getGuideDetailStatus } from '@/lib/guideStatus';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { Guide } from '@/services/types';

const ICON_BY_TONE = {
  danger: AlertCircle,
  warning: AlertTriangle,
  success: CheckCircle2,
  neutral: AlertTriangle,
} as const;

const TEXT_CLASS_BY_TONE = {
  danger: 'text-danger',
  warning: 'text-warning',
  success: 'text-success',
  neutral: 'text-ink-muted',
} as const;

/**
 * The strongest visual hierarchy on the screen, per the direction contract:
 * amount and due/payment status, read together before any action is offered.
 */
export function AmountStatusHero({ guide }: { guide: Guide }) {
  const { colors } = useTheme();
  const { tone, label } = getGuideDetailStatus(guide);
  const Icon = ICON_BY_TONE[tone];
  const isPaid = guide.status === 'paid';

  const colorByTone = {
    danger: colors.danger,
    warning: colors.warning,
    success: colors.success,
    neutral: colors.inkMuted,
  } as const;

  return (
    <Box className="mx-4 mt-5">
      {isPaid ? (
        <Box className="flex-row items-center mb-1">
          <CheckCircle2 size={18} color={colors.success} />
          <Text size="sm" bold className="text-success ml-1.5">
            Pagamento confirmado
          </Text>
        </Box>
      ) : null}

      <Text className="text-ink" style={{ fontSize: 36, fontWeight: '700', lineHeight: 42 }}>
        {formatCurrencyBRL(guide.amountCents)}
      </Text>
      <Box className="flex-row items-center mt-2">
        <Icon size={20} color={colorByTone[tone]} />
        <Text size="lg" bold className={`${TEXT_CLASS_BY_TONE[tone]} ml-1.5`}>
          {label}
        </Text>
      </Box>
    </Box>
  );
}
