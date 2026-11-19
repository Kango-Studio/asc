import { useEffect } from 'react';
import { FileText } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';

type Props = {
  title: string;
  /**
   * Fires once the guide/PDF content has actually been displayed to the
   * client — never on mount of the surrounding screen. This is the seam a
   * real PDF viewer replaces this component through: swap the body below
   * for actual rendering (react-native-pdf, a WebView, etc.) and call
   * onDisplayed() from that viewer's own "loaded successfully" callback,
   * not from this component's mount.
   */
  onDisplayed: () => void;
};

/**
 * Mock document viewer. No real PDF exists yet, so this stands in for the
 * eventual PDF renderer — but the audit boundary this component defines
 * (onDisplayed, fired only once content is genuinely shown) is what the
 * real viewer must preserve.
 */
export function DocumentViewerPlaceholder({ title, onDisplayed }: Props) {
  const { colors } = useTheme();
  useEffect(() => {
    onDisplayed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box className="flex-1 items-center justify-center px-6">
      <Box className="h-16 w-16 items-center justify-center rounded-full bg-surface-secondary mb-4">
        <FileText size={28} color={colors.inkMuted} />
      </Box>
      <Heading size="md" className="text-ink text-center">
        {title}
      </Heading>
      <Text className="text-ink-muted text-center mt-2" size="sm">
        A visualização do documento em PDF ainda será implementada. Este é um espaço reservado.
      </Text>
    </Box>
  );
}
