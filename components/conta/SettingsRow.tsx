import { ChevronRight } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';

type Props = {
  icon: LucideIcon;
  label: string;
  helper?: string;
  onPress: () => void;
};

/** A full-width, generously-sized settings row — the whole row is the tap target, never just the icon or chevron. */
export function SettingsRow({ icon: Icon, label, helper, onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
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
      <ChevronRight size={18} color={colors.borderStrong} />
    </Pressable>
  );
}
