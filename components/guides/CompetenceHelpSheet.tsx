import { Modal, Pressable as RNPressable } from 'react-native';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

/**
 * A lightweight, non-permanent explanation for a term a non-accountant client
 * may not recognize. Built on RN's own Modal (no extra dependency) rather
 * than a dedicated bottom-sheet library, matching "keep the interaction
 * lightweight" from the direction contract.
 */
export function CompetenceHelpSheet({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <RNPressable
        className="flex-1 bg-overlay/40"
        onPress={onClose}
        accessibilityLabel="Fechar explicação"
      >
        <Box className="mt-auto rounded-t-lg bg-surface-elevated p-5">
          <Heading size="sm" className="text-ink">
            O que é competência?
          </Heading>
          <Text size="sm" className="text-ink-secondary mt-2">
            É o mês ou período ao qual esta guia se refere.
          </Text>
          <Button className="mt-5 rounded-full self-start" size="sm" onPress={onClose}>
            <ButtonText>Entendi</ButtonText>
          </Button>
        </Box>
      </RNPressable>
    </Modal>
  );
}
