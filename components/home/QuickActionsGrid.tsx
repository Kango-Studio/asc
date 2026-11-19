import type { LucideIcon } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';

export type QuickAction = {
  key: string;
  label: string;
  icon: LucideIcon;
  onPress: () => void;
};

/**
 * Compact icon-shortcut grid — a native-service-app pattern, not the old
 * pill row. Four equal columns; each is its own full tap target (icon +
 * label together), not just the icon.
 */
export function QuickActionsGrid({ actions }: { actions: QuickAction[] }) {
  const { colors } = useTheme();
  return (
    <Box className="mx-4 mt-7">
      <Heading size="sm" className="text-ink mb-3">
        Acesso rápido
      </Heading>

      <Box className="flex-row">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Pressable
              key={action.key}
              onPress={action.onPress}
              accessibilityRole="button"
              accessibilityLabel={action.label}
              className="flex-1 items-center py-1 min-h-[72px]"
            >
              <Box className="h-12 w-12 items-center justify-center rounded-lg bg-surface-secondary">
                <Icon size={20} color={colors.inkSecondary} />
              </Box>
              <Text size="xs" className="text-ink-secondary mt-1.5 text-center" numberOfLines={1}>
                {action.label}
              </Text>
            </Pressable>
          );
        })}
      </Box>
    </Box>
  );
}
