import { Search, X } from 'lucide-react-native';
import { TextInput } from 'react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { useTheme } from '@/lib/theme/ThemeContext';

export function SearchField({
  value,
  onChangeText,
}: {
  value: string;
  onChangeText: (text: string) => void;
}) {
  const { colors, resolvedTheme } = useTheme();
  return (
    <Box className="flex-row items-center rounded-md bg-surface-secondary px-3 min-h-[48px]">
      <Search size={18} color={colors.inkMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Buscar documento"
        placeholderTextColor={colors.inkMuted}
        accessibilityLabel="Buscar documento"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardAppearance={resolvedTheme}
        style={{ flex: 1, marginLeft: 8, fontSize: 15, color: colors.ink, paddingVertical: 12 }}
      />
      {value.length > 0 ? (
        <Pressable
          onPress={() => onChangeText('')}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Limpar busca"
        >
          <X size={18} color={colors.inkMuted} />
        </Pressable>
      ) : null}
    </Box>
  );
}
