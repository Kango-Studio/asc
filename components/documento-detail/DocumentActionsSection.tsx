import { useState } from 'react';
import { Share } from 'react-native';
import { router } from 'expo-router';
import { CheckCircle2, Download, Eye, Share2 } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { getDocumentTypeLabel } from '@/lib/documentCategory';
import { useTheme } from '@/lib/theme/ThemeContext';
import { recordAuditEvent } from '@/services/auditService';
import type { ClientDocument } from '@/services/types';

/**
 * "Documento" — same three-tier hierarchy already approved for Guide Detail:
 * Visualizar documento is the clearly primary action (secondary/outlined
 * tier — nothing on this screen needs to outrank it, unlike a guide's
 * payment section), Baixar/Compartilhar are tertiary but full, labeled
 * buttons. No overflow menu.
 */
export function DocumentActionsSection({ document }: { document: ClientDocument }) {
  const { colors } = useTheme();
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  const handleView = () => {
    // The nested viewer route is where VIEW is actually recorded — opening it
    // is not itself a VIEW event; only the content it displays is.
    router.push(`/documento/${document.id}/visualizar`);
  };

  const handleDownload = async () => {
    setDownloadState('downloading');
    // Mock download: no real file exists yet, so this simulates the wait
    // rather than inventing a backend file URL.
    await new Promise((resolve) => setTimeout(resolve, 700));
    setDownloadState('done');
    await recordAuditEvent({ type: 'DOWNLOAD', resourceType: 'document', resourceId: document.id });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${document.title} — ${getDocumentTypeLabel(document.kind)}`,
      });
      await recordAuditEvent({ type: 'SHARE', resourceType: 'document', resourceId: document.id });
    } catch {
      // Share sheet dismissed or unsupported on this platform — nothing to record.
    }
  };

  return (
    <Box className="mx-4 mt-7">
      <Heading size="sm" className="text-ink mb-2">
        Documento
      </Heading>

      <Button
        className="bg-surface border border-border active:bg-surface-secondary"
        onPress={handleView}
        accessibilityLabel="Visualizar documento"
      >
        <Eye size={18} color={colors.ink} />
        <ButtonText className="text-ink ml-2">Visualizar documento</ButtonText>
      </Button>

      <Box className="flex-row gap-2 mt-2">
        <Button
          className="flex-1 bg-transparent active:bg-surface-secondary"
          onPress={handleDownload}
          disabled={downloadState === 'downloading'}
          accessibilityLabel="Baixar PDF"
        >
          <Download size={18} color={colors.inkSecondary} />
          <ButtonText className="text-ink-secondary ml-2">
            {downloadState === 'downloading' ? 'Baixando…' : 'Baixar PDF'}
          </ButtonText>
        </Button>

        <Button
          className="flex-1 bg-transparent active:bg-surface-secondary"
          onPress={handleShare}
          accessibilityLabel="Compartilhar"
        >
          <Share2 size={18} color={colors.inkSecondary} />
          <ButtonText className="text-ink-secondary ml-2">Compartilhar</ButtonText>
        </Button>
      </Box>

      {downloadState === 'done' ? (
        <Box className="mt-3 flex-row items-center justify-center" accessibilityLiveRegion="polite">
          <CheckCircle2 size={18} color={colors.success} />
          <Text size="sm" bold className="text-success ml-1.5">
            PDF baixado
          </Text>
        </Box>
      ) : null}
    </Box>
  );
}
