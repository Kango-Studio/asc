import { useState } from 'react';
import { Linking } from 'react-native';
import { Barcode as BarcodeIcon, ExternalLink, QrCode } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { CopyCodeSheet } from '@/components/guide-detail/CopyCodeSheet';
import { useTheme } from '@/lib/theme/ThemeContext';
import { recordAuditEvent } from '@/services/auditService';
import type { Guide } from '@/services/types';

/**
 * "Como deseja pagar?" — renders nothing when the guide has no payment
 * capability at all (the "PDF only" case). PIX leads when available;
 * everything else is a clearly labeled, equally simple secondary action.
 */
export function PaymentSection({ guide }: { guide: Guide }) {
  const { colors } = useTheme();
  const [pixVisible, setPixVisible] = useState(false);
  const [barcodeVisible, setBarcodeVisible] = useState(false);

  const options = guide.paymentOptions;
  if (!options || (!options.pixCode && !options.barcode && !options.paymentUrl)) {
    return null;
  }

  const handlePaymentLink = () => {
    const url = options.paymentUrl;
    if (!url) return;
    // Real, appropriate external-link behavior — no debug dialog. The mock
    // URL itself is fictitious; a real Simple One/Asaas URL will resolve
    // exactly the same way once that integration exists.
    Linking.openURL(url).catch(() => {
      // Nothing resolvable in mock — fails silently rather than surfacing
      // technical explanation to the client.
    });
  };

  return (
    <Box className="mx-4 mt-7">
      <Heading size="sm" className="text-ink mb-2">
        Como deseja pagar?
      </Heading>

      <Box className="gap-2">
        {options.pixCode ? (
          <Button onPress={() => setPixVisible(true)} accessibilityLabel="PIX Copia e Cola">
            <QrCode size={18} color="#FFFFFF" />
            <ButtonText className="ml-2">PIX Copia e Cola</ButtonText>
          </Button>
        ) : null}

        {options.barcode ? (
          <Button
            className="bg-surface border border-border active:bg-surface-secondary"
            onPress={() => setBarcodeVisible(true)}
            accessibilityLabel="Código de barras"
          >
            <BarcodeIcon size={18} color={colors.ink} />
            <ButtonText className="text-ink ml-2">Código de barras</ButtonText>
          </Button>
        ) : null}

        {options.paymentUrl ? (
          <Button
            className={options.pixCode ? 'bg-surface border border-border active:bg-surface-secondary' : undefined}
            onPress={handlePaymentLink}
            accessibilityLabel="Pagar guia"
          >
            <ExternalLink size={18} color={options.pixCode ? colors.ink : '#FFFFFF'} />
            <ButtonText className={options.pixCode ? 'text-ink ml-2' : 'ml-2'}>Pagar guia</ButtonText>
          </Button>
        ) : null}
      </Box>

      {options.pixCode ? (
        <CopyCodeSheet
          visible={pixVisible}
          onClose={() => setPixVisible(false)}
          title="PIX Copia e Cola"
          instruction="Copie o código abaixo e cole na área PIX do aplicativo do seu banco."
          code={options.pixCode}
          copyButtonLabel="Copiar código PIX"
          successMessage="Código PIX copiado"
          onCopied={() => recordAuditEvent({ type: 'PIX_COPY', resourceType: 'guide', resourceId: guide.id })}
        />
      ) : null}

      {options.barcode ? (
        <CopyCodeSheet
          visible={barcodeVisible}
          onClose={() => setBarcodeVisible(false)}
          title="Código de barras"
          instruction="Copie o código abaixo para pagar pelo aplicativo do seu banco."
          code={options.barcode}
          copyButtonLabel="Copiar código"
          successMessage="Código copiado"
          onCopied={() => recordAuditEvent({ type: 'BARCODE_COPY', resourceType: 'guide', resourceId: guide.id })}
        />
      ) : null}
    </Box>
  );
}
