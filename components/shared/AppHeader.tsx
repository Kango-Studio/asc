import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';

type RightAction =
  | { label: string; icon?: undefined; onPress: () => void; accessibilityLabel?: string }
  | { icon: LucideIcon; label?: undefined; onPress: () => void; accessibilityLabel: string };

type Props = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: RightAction;
};

/**
 * The one navigation header for every secondary/internal screen (Guide
 * Detail, Document Detail, Notifications, every Conta child screen, ...).
 * Root tab screens (Home/Guias/Documentos/Conta) never render this — they
 * have no back affordance by design.
 *
 * Owns its own top safe-area inset (SafeAreaView edges=['top']) so the
 * screen underneath must not also pad for the top edge — pass
 * edges={['bottom']} (or omit 'top') on that screen's own SafeAreaView.
 *
 * Icon colors come from useTheme() (the color prop isn't stylable via
 * className) — background and text use semantic tokens (bg-surface /
 * text-ink / text-ink-muted), so this adapts fully to dark mode.
 */
export function AppHeader({ title, subtitle, showBack = true, onBack, rightAction }: Props) {
  const { colors } = useTheme();
  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <Box className="bg-surface">
      <SafeAreaView edges={['top']}>
        <Box className="flex-row items-center pl-2 pr-4 py-1.5 min-h-[48px]">
          {showBack ? (
            <Pressable
              onPress={handleBack}
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              hitSlop={8}
              className="h-11 w-11 items-center justify-center"
            >
              <ChevronLeft size={24} color={colors.ink} />
            </Pressable>
          ) : (
            <Box className="w-11" />
          )}

          <Box className="flex-1 pr-2">
            <Heading size="sm" className="text-ink" numberOfLines={1}>
              {title}
            </Heading>
            {subtitle ? (
              <Text size="xs" className="text-ink-muted mt-0.5" numberOfLines={1}>
                {subtitle}
              </Text>
            ) : null}
          </Box>

          {rightAction ? (
            <Pressable
              onPress={rightAction.onPress}
              accessibilityRole="button"
              accessibilityLabel={rightAction.accessibilityLabel ?? rightAction.label}
              hitSlop={8}
              className="items-center justify-center min-h-[40px] min-w-[40px]"
            >
              {rightAction.icon ? (
                <rightAction.icon size={20} color={colors.ink} />
              ) : (
                <Text size="xs" bold className="text-brand">
                  {rightAction.label}
                </Text>
              )}
            </Pressable>
          ) : null}
        </Box>
      </SafeAreaView>
    </Box>
  );
}
