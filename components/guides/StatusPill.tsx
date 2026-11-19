import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import type { GuideTone } from '@/lib/guideStatus';

// DESIGN.md "Status Pills": rounded-full, label typography, soft-tint background per semantic color.
const BG: Record<GuideTone, string> = {
  danger: 'bg-danger-soft',
  warning: 'bg-warning-soft',
  success: 'bg-success-soft',
  neutral: 'bg-surface-secondary',
};

const TEXT: Record<GuideTone, string> = {
  danger: 'text-danger',
  warning: 'text-warning',
  success: 'text-success',
  neutral: 'text-ink-muted',
};

export function StatusPill({ tone, label }: { tone: GuideTone; label: string }) {
  return (
    <View className={`rounded-full px-2.5 py-1 ${BG[tone]}`}>
      <Text size="xs" bold className={TEXT[tone]}>
        {label}
      </Text>
    </View>
  );
}
