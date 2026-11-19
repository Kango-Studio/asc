import { Check, Monitor, Moon, Sun } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';
import { AppHeader } from '@/components/shared/AppHeader';
import { GroupedSection } from '@/components/shared/GroupedSection';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { ThemePreference } from '@/services/themeService';

const OPTIONS: { value: ThemePreference; icon: typeof Sun; label: string }[] = [
  { value: 'light', icon: Sun, label: 'Claro' },
  { value: 'dark', icon: Moon, label: 'Escuro' },
  { value: 'system', icon: Monitor, label: 'Usar configuração do dispositivo' },
];

/**
 * Applies immediately on tap — no Save button (see PRODUCT.md "Dark Mode"
 * item 9). `preference` is what the user picked ('system' included as a
 * real, distinct option); the app's actual on-screen colors always follow
 * `resolvedTheme`, computed from it — see lib/theme/ThemeContext.tsx.
 */
export default function AparenciaScreen() {
  const { preference, setPreference, colors } = useTheme();

  return (
    <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
      <AppHeader title="Aparência" />
      <Box className="px-4 pt-4 pb-1">
        <Text size="sm" className="text-ink-muted">
          Escolha como o aplicativo deve aparecer neste dispositivo.
        </Text>
      </Box>

      <GroupedSection>
        {OPTIONS.map((option) => {
          const isSelected = preference === option.value;
          const Icon = option.icon;
          return (
            <Pressable
              key={option.value}
              onPress={() => setPreference(option.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              accessibilityLabel={option.label}
              className="flex-row items-center px-4 py-3.5 min-h-[60px]"
            >
              <Icon size={20} color={colors.inkMuted} />
              <Box className="ml-3 flex-1 pr-3">
                <Text size="sm" bold className="text-ink">
                  {option.label}
                </Text>
              </Box>
              {isSelected ? (
                <Box className="h-6 w-6 items-center justify-center rounded-full bg-brand-soft">
                  <Check size={14} color={colors.brandPrimary} />
                </Box>
              ) : (
                <Box className="h-6 w-6 rounded-full border-2 border-border-strong" />
              )}
            </Pressable>
          );
        })}
      </GroupedSection>
    </SafeAreaView>
  );
}
