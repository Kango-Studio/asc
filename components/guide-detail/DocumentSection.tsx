import { useState } from 'react';
import { Share } from 'react-native';
import { router } from 'expo-router';
import { CheckCircle2, Download, Eye, Share2 } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { formatCurrencyBRL } from '@/lib/format';
import { useTheme } from '@/lib/theme/ThemeContext';
import { recordAuditEvent } from '@/services/auditService';
import type { Guide } from '@/services/types';

/**
 * "Documento da guia" — Visualizar guia is the clearly primary document
 * action (secondary/outlined tier: payment stays the strongest CTA on the
 * screen), with Baixar/Compartilhar as tertiary but still full, explicitly
 * labeled buttons. No overflow menu — nothing here is icon-only.
 */
export function DocumentSection({ guide }: { guide: Guide }) {
  const { colors } = useTheme();
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  const handleView = () => {
    // The nested viewer route is where VIEW is actually recorded — opening it
    // is not itself a VIEW event; only the content it displays is.
    router.push(`/guia/${guide.id}/documento`);
  };

  const handleDownload = async () => {
    setDownloadState('downloading');
    // Mock download: no real file exists yet, so this simulates the wait
    // rather than inventing a backend file URL.
    await new Promise((resolve) => setTimeout(resolve, 700));
    setDownloadState('done');
    await recordAuditEvent({ type: 'DOWNLOAD', resourceType: 'guide', resourceId: guide.id });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${guide.title} — ${guide.competence} — ${formatCurrencyBRL(guide.amountCents)}`,
      });
      await recordAuditEvent({ type: 'SHARE', resourceType: 'guide', resourceId: guide.id });
    } catch {
      // Share sheet dismissed or unsupported on this platform — nothing to record.
    }
  };

  return (
    <Box className="mx-4 mt-7">
      <Heading size="sm" className="text-ink mb-2">
        Documento da guia
      </Heading>

      {/* Visualizar guia: secondary (outlined) — actionable and prominent, but
          payment stays the strongest solid-green CTA when a guide is unpaid. */}
      <Button
        className="bg-surface border border-border active:bg-surface-secondary"
        onPress={handleView}
        accessibilityLabel="Visualizar guia"
      >
        <Eye size={18} color={colors.ink} />
        <ButtonText className="text-ink ml-2">Visualizar guia</ButtonText>
      </Button>

      {/* Baixar/Compartilhar: tertiary — same touch-target size, lighter
          weight, so they read as supporting actions rather than competing CTAs. */}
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
