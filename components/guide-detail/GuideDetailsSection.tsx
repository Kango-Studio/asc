import { useState } from 'react';
import { HelpCircle } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { CompetenceHelpSheet } from '@/components/guides/CompetenceHelpSheet';
import { formatCompetenceFieldValue } from '@/lib/competence';
import { formatLongDateBR } from '@/lib/format';
import { getGuideSituacaoLabel } from '@/lib/guideStatus';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { Company, Guide } from '@/services/types';

function Field({ label, value, onHelpPress }: { label: string; value: string; onHelpPress?: () => void }) {
  const { colors } = useTheme();
  return (
    <Box className="px-4 py-3">
      <Box className="flex-row items-center">
        <Text size="xs" className="text-ink-muted">
          {label}
        </Text>
        {onHelpPress ? (
          <Pressable
            onPress={onHelpPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`O que significa ${label.toLowerCase()}?`}
            className="ml-1"
          >
            <HelpCircle size={13} color={colors.inkFaint} />
          </Pressable>
        ) : null}
      </Box>
      <Text size="md" bold className="text-ink mt-0.5">
        {value}
      </Text>
    </Box>
  );
}

export function GuideDetailsSection({ guide, company }: { guide: Guide; company: Company }) {
  const [helpVisible, setHelpVisible] = useState(false);

  return (
    <Box className="mx-4 mt-7">
      <Heading size="sm" className="text-ink mb-2">
        Detalhes da guia
      </Heading>

      <Box className="rounded-lg border border-border bg-surface overflow-hidden">
        <Box className="border-b border-border">
          <Field label="Empresa" value={company.name} />
        </Box>
        <Box className="border-b border-border">
          <Field
            label="Competência"
            value={formatCompetenceFieldValue(guide.competence)}
            onHelpPress={() => setHelpVisible(true)}
          />
        </Box>
        <Box className="border-b border-border">
          <Field label="Vencimento" value={formatLongDateBR(guide.dueDate)} />
        </Box>
        <Field label="Situação" value={getGuideSituacaoLabel(guide)} />
      </Box>

      <CompetenceHelpSheet visible={helpVisible} onClose={() => setHelpVisible(false)} />
    </Box>
  );
}
