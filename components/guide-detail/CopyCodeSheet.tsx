import { useState } from 'react';
import * as Clipboard from 'expo-clipboard';
import { CheckCircle2 } from 'lucide-react-native';
import { Modal, Pressable as RNPressable } from 'react-native';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';

type Props = {
  visible: boolean;
  onClose: () => void;
  title: string;
  instruction: string;
  code: string;
  copyButtonLabel: string;
  successMessage: string;
  onCopied: () => void;
};

/**
 * Shared PIX / barcode copy flow — a simple, native-feeling bottom sheet.
 * No QR code, no bank deep link: the client only ever copies text and
 * pastes it themselves, per the direction contract.
 */
export function CopyCodeSheet({
  visible,
  onClose,
  title,
  instruction,
  code,
  copyButtonLabel,
  successMessage,
  onCopied,
}: Props) {
  const { colors } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(code);
    setCopied(true);
    onCopied();
  };

  const handleClose = () => {
    setCopied(false);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <RNPressable
        className="flex-1 bg-overlay/40 justify-end"
        onPress={handleClose}
        accessibilityLabel="Fechar"
      >
        {/* Empty onPress claims the touch responder so taps inside the sheet don't close it. */}
        <RNPressable onPress={() => {}}>
          <Box className="rounded-t-lg bg-surface-elevated p-5">
            <Heading size="sm" className="text-ink">
              {title}
            </Heading>
            <Text size="sm" className="text-ink-secondary mt-2">
              {instruction}
            </Text>

            <Box className="mt-4 rounded-md bg-surface-secondary p-4">
              <Text size="sm" className="text-ink" selectable>
                {code}
              </Text>
            </Box>

            <Button className="mt-5" onPress={handleCopy} accessibilityLabel={copyButtonLabel}>
              <ButtonText>{copyButtonLabel}</ButtonText>
            </Button>

            {copied ? (
              <Box
                className="mt-3 flex-row items-center justify-center"
                accessibilityLiveRegion="polite"
              >
                <CheckCircle2 size={18} color={colors.success} />
                <Text size="sm" bold className="text-success ml-1.5">
                  {successMessage}
                </Text>
              </Box>
            ) : null}

            <Button
              className="mt-5 bg-surface border border-border active:bg-surface-secondary"
              onPress={handleClose}
              accessibilityLabel="Fechar"
            >
              <ButtonText className="text-ink">Fechar</ButtonText>
            </Button>
          </Box>
        </RNPressable>
      </RNPressable>
    </Modal>
  );
}
