import { useCallback } from 'react';
import { router } from 'expo-router';
import { MessageCircle } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';
import { startSupportConversation } from '@/services/supportService';

type Props = {
  resourceType: 'guide' | 'document';
  resourceId: string;
};

const QUESTION_BY_TYPE: Record<Props['resourceType'], string> = {
  guide: 'Tem alguma dúvida sobre esta guia?',
  document: 'Tem alguma dúvida sobre este documento?',
};

export function SupportSection({ resourceType, resourceId }: Props) {
  const { colors } = useTheme();
  const handlePress = useCallback(async () => {
    await startSupportConversation({ resourceType, resourceId });
    // No real support/chat screen exists yet — same placeholder destination
    // as Conta's own "Falar com a ASC" row.
    router.push('/conta/falar-com-asc');
  }, [resourceType, resourceId]);

  return (
    <Box className="mx-4 mt-7">
      <Text size="sm" className="text-ink-muted text-center">
        {QUESTION_BY_TYPE[resourceType]}
      </Text>
      <Button
        className="mt-3 bg-surface border border-border active:bg-surface-secondary"
        onPress={handlePress}
        accessibilityLabel="Falar com a ASC"
      >
        <MessageCircle size={18} color={colors.ink} />
        <ButtonText className="text-ink ml-2">Falar com a ASC</ButtonText>
      </Button>
    </Box>
  );
}
