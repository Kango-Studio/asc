import { Switch } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';

type Props = {
  icon: LucideIcon;
  label: string;
  helper?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
};

/**
 * Same row shape as SettingsRow, but the whole row toggles the switch —
 * a larger, easier target than the switch control alone. Prototype-only:
 * the switch is visual/interactive, with no real biometric wiring yet.
 */
export function SettingsSwitchRow({ icon: Icon, label, helper, value, onValueChange }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={helper ? `${label}, ${helper}` : label}
      className="flex-row items-center px-4 py-3.5 min-h-[60px]"
    >
      <Icon size={20} color={colors.inkMuted} />
      <Box className="ml-3 flex-1 pr-3">
        <Text size="sm" bold className="text-ink">
          {label}
        </Text>
        {helper ? (
          <Text size="xs" className="text-ink-muted mt-0.5">
            {helper}
          </Text>
        ) : null}
      </Box>
      {/* Purely visual — pointerEvents="none" so the row's own Pressable is the
          single source of truth for toggling; avoids a double-toggle from two
          independently interactive controls stacked on top of each other. */}
      <Switch
        value={value}
        style={{ pointerEvents: 'none' }}
        trackColor={{ false: colors.borderStrong, true: colors.brandPrimary }}
        thumbColor={colors.surface}
      />
    </Pressable>
  );
}
