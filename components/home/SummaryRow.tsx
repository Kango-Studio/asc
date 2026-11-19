import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

type Indicator = {
  key: string;
  value: number;
  label: string;
};

type Props = {
  indicators: Indicator[];
  /** True when nested inside another card (the Home status card) — skips its own outer border/margin/background. */
  bare?: boolean;
};

/**
 * A quiet row of plain-language counters — never a dashboard. No charts, no
 * navigation, no metrics without a client action behind them (e.g. no "guias
 * pagas" vanity count).
 */
export function SummaryRow({ indicators, bare = false }: Props) {
  return (
    <Box
      className={
        bare
          ? 'flex-row'
          : 'mx-4 mt-5 rounded-lg border border-border bg-surface flex-row overflow-hidden'
      }
    >
      {indicators.map((indicator, index) => (
        <Box
          key={indicator.key}
          className={`flex-1 items-center py-2.5 ${index > 0 ? 'border-l border-border' : ''}`}
        >
          <Text className="text-ink" style={{ fontSize: 18, fontWeight: '700', lineHeight: 22 }}>
            {indicator.value}
          </Text>
          <Text size="xs" className="text-ink-muted mt-0.5" numberOfLines={1}>
            {indicator.label}
          </Text>
        </Box>
      ))}
    </Box>
  );
}
