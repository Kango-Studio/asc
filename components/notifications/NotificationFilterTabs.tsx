import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

export type NotificationsFilter = 'todas' | 'nao-lidas';

const OPTIONS: { key: NotificationsFilter; label: string }[] = [
  { key: 'todas', label: 'Todas' },
  { key: 'nao-lidas', label: 'Não lidas' },
];

/** Same filter-chip visual language as Guias' FilterTabs — kept as its own small component to avoid touching that approved screen. */
export function NotificationFilterTabs({
  value,
  onChange,
}: {
  value: NotificationsFilter;
  onChange: (filter: NotificationsFilter) => void;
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
