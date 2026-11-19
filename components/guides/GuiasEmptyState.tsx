import { CheckCircle2 } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';

/**
 * Reassuring, client-facing empty state — icon chip + heading + subtext,
 * the same calm-state language used across the app (Home, Guias).
 */
export function GuiasEmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  const { colors } = useTheme();
  return (
    <Box className="mx-4 mt-5 rounded-lg border border-border bg-surface p-4">
      <Box className="flex-row items-center">
        <Box className="h-9 w-9 items-center justify-center rounded-full bg-success-soft">
          <CheckCircle2 size={18} color={colors.success} />
        </Box>
        <Box className="ml-3 flex-1">
          <Heading size="sm" className="text-ink">
            {title}
          </Heading>
          <Text size="sm" className="text-ink-muted mt-0.5">
            {subtitle}
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
