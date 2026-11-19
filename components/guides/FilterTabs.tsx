import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

export type GuiasFilter = 'todas' | 'para-pagar' | 'pagas';

const OPTIONS: { key: GuiasFilter; label: string }[] = [
  { key: 'todas', label: 'Todas' },
  { key: 'para-pagar', label: 'Para pagar' },
  { key: 'pagas', label: 'Pagas' },
];

export function FilterTabs({
  value,
  onChange,
}: {
  value: GuiasFilter;
  onChange: (filter: GuiasFilter) => void;
}) {
  return (
    <Box className="flex-row rounded-full bg-surface-secondary p-1">
      {OPTIONS.map((option) => {
        const isActive = option.key === value;
        return (
          <Pressable
            key={option.key}
            onPress={() => onChange(option.key)}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={option.label}
            className={`flex-1 items-center justify-center rounded-full py-2.5 min-h-[40px] ${
              isActive ? 'bg-brand-soft' : ''
            }`}
          >
            <Text size="sm" bold={isActive} className={isActive ? 'text-brand' : 'text-ink-muted'}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </Box>
  );
}
