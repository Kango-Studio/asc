import { CheckCircle2 } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { SummaryRow } from '@/components/home/SummaryRow';
import { formatCurrencyBRL } from '@/lib/format';
import { daysUntil } from '@/lib/guideStatus';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { Guide } from '@/services/types';

// boxShadow (not the legacy shadow* props) is RN's current cross-platform
// shadow API; elevation stays as the Android fallback for older RN/Paper paths.
const CARD_SHADOW = {
  boxShadow: '0px 4px 12px rgba(15, 17, 21, 0.08)',
  elevation: 3,
};

type SummaryIndicator = { key: string; value: number; label: string };

type Props = {
  guides: Guide[];
  summaryIndicators: SummaryIndicator[];
  onViewPending: () => void;
};

/**
 * Home's single consolidated situation card — overlaps the green header.
 * Aggregate only: it names counts and a total, never repeats a full guide
 * list (that's Guias' job). "Precisa da sua atenção" is deliberately a
 * narrower, more urgent slice (overdue/today/tomorrow) than the "Para pagar"
 * count in the summary row below, which covers every unpaid guide.
 */
export function StatusCard({ guides, summaryIndicators, onViewPending }: Props) {
  const { colors } = useTheme();
  const urgentGuides = guides.filter((g) => g.status !== 'paid' && daysUntil(g.dueDate) <= 1);
  const overdueCount = urgentGuides.filter((g) => g.status === 'overdue').length;
  const dueTodayCount = urgentGuides.filter((g) => g.status !== 'overdue' && daysUntil(g.dueDate) === 0).length;
  const dueTomorrowCount = urgentGuides.filter(
    (g) => g.status !== 'overdue' && daysUntil(g.dueDate) === 1
  ).length;
  const urgentTotal = urgentGuides.length;
  const urgentAmountCents = urgentGuides.reduce((sum, g) => sum + g.amountCents, 0);

  const breakdownParts: string[] = [];
  if (overdueCount > 0) breakdownParts.push(`${overdueCount} vencida${overdueCount > 1 ? 's' : ''}`);
  if (dueTodayCount > 0) breakdownParts.push(`${dueTodayCount} hoje`);
  if (dueTomorrowCount > 0) breakdownParts.push(`${dueTomorrowCount} amanhã`);

  return (
    <Box className="mx-4 -mt-8 rounded-lg border border-border bg-surface p-3.5" style={CARD_SHADOW}>
      {urgentTotal > 0 ? (
        <>
          <Heading size="sm" className="text-ink">
            {urgentTotal} {urgentTotal > 1 ? 'pendências precisam' : 'pendência precisa'} da sua atenção
          </Heading>
          <Text className="text-ink mt-0.5" style={{ fontSize: 24, fontWeight: '700', lineHeight: 28 }}>
            {formatCurrencyBRL(urgentAmountCents)} em aberto
          </Text>
          {breakdownParts.length > 0 ? (
            <Text size="sm" className="text-ink-secondary mt-0.5">
              {breakdownParts.join(' · ')}
            </Text>
          ) : null}

          <Button className="mt-3 self-start rounded-full" size="sm" onPress={onViewPending}>
            <ButtonText>Ver pendências →</ButtonText>
          </Button>
        </>
      ) : (
        <Box className="flex-row items-center">
          <Box className="h-9 w-9 items-center justify-center rounded-full bg-success-soft">
            <CheckCircle2 size={18} color={colors.success} />
          </Box>
          <Box className="ml-3 flex-1">
            <Heading size="sm" className="text-ink">
              Tudo em dia
            </Heading>
            <Text size="sm" className="text-ink-muted mt-0.5">
              Nenhuma pendência no momento.
            </Text>
          </Box>
        </Box>
      )}

      {summaryIndicators.length > 0 ? (
        <Box className="mt-3 pt-3 border-t border-border">
          <SummaryRow indicators={summaryIndicators} bare />
        </Box>
      ) : null}
    </Box>
  );
}
