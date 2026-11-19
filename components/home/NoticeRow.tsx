import { Bell, ChevronRight, CircleCheck, FileText, Receipt } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { NotificationType } from '@/services/types';

const ICON_BY_TYPE: Record<NotificationType, LucideIcon> = {
  NEW_DOCUMENT: FileText,
  NEW_GUIDE: Receipt,
  PAYMENT_CONFIRMED: CircleCheck,
  GUIDE_DUE: Bell,
  GUIDE_OVERDUE: Bell,
  GENERAL: Bell,
};

const KICKER_BY_TYPE: Record<NotificationType, string> = {
  NEW_DOCUMENT: 'Novo documento',
  NEW_GUIDE: 'Nova guia',
  PAYMENT_CONFIRMED: 'Pagamento confirmado',
  GUIDE_DUE: 'Lembrete',
  GUIDE_OVERDUE: 'Lembrete',
  GENERAL: 'Aviso',
};

type Props = {
  type: NotificationType;
  title: string;
  subtitle: string;
  isNew?: boolean;
  onPress: () => void;
};

/** One "Novidades" feed row — a small event card, not a generic notification dump. */
export function NoticeRow({ type, title, subtitle, isNew = false, onPress }: Props) {
  const { colors } = useTheme();
  const Icon = ICON_BY_TYPE[type];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${KICKER_BY_TYPE[type]}, ${title}, ${subtitle}${isNew ? ', novo' : ''}`}
      className="flex-row items-center px-4 py-3 min-h-[64px]"
    >
      <Icon size={20} color={colors.inkMuted} />
      <Box className="ml-3 flex-1 pr-3">
        <Text size="2xs" bold className="text-ink-muted" style={{ letterSpacing: 0.4 }}>
          {KICKER_BY_TYPE[type].toUpperCase()}
        </Text>
        <Text size="sm" bold className="text-ink mt-0.5" numberOfLines={1}>
          {title}
        </Text>
        <Text size="xs" className="text-ink-muted mt-0.5" numberOfLines={1}>
          {subtitle}
        </Text>
      </Box>

      {isNew ? (
        <Box className="rounded-full bg-information-soft px-2 py-0.5 mr-2">
          <Text size="2xs" bold className="text-information">
            Novo
          </Text>
        </Box>
      ) : null}

      <ChevronRight size={18} color={colors.borderStrong} />
    </Pressable>
  );
}
