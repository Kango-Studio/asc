import { AlertTriangle, Bell, CircleCheck, Clock, FileText, Receipt } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { ClientNotification, NotificationType } from '@/services/types';

type Tone = 'information' | 'warning' | 'danger' | 'success' | 'neutral';

const ICON_BY_TYPE: Record<NotificationType, LucideIcon> = {
  NEW_GUIDE: Receipt,
  GUIDE_DUE: Clock,
  GUIDE_OVERDUE: AlertTriangle,
  NEW_DOCUMENT: FileText,
  PAYMENT_CONFIRMED: CircleCheck,
  GENERAL: Bell,
};

const TONE_BY_TYPE: Record<NotificationType, Tone> = {
  NEW_GUIDE: 'information',
  GUIDE_DUE: 'warning',
  GUIDE_OVERDUE: 'danger',
  NEW_DOCUMENT: 'information',
  PAYMENT_CONFIRMED: 'success',
  GENERAL: 'neutral',
};

const ICON_BG: Record<Tone, string> = {
  information: 'bg-information-soft',
  warning: 'bg-warning-soft',
  danger: 'bg-danger-soft',
  success: 'bg-success-soft',
  neutral: 'bg-surface-secondary',
};

type Props = {
  notification: ClientNotification;
  onPress: () => void;
  /** Pass only when the user has more than one company — single-company rows never repeat company context. */
  companyName?: string;
};

/** One Notification Center row — title/message/secondary per type, subtle unread cues (dot + bold title + tinted surface). */
export function NotificationRow({ notification, onPress, companyName }: Props) {
  const { colors } = useTheme();
  const isUnread = notification.readAt === null;
  const Icon = ICON_BY_TYPE[notification.type];
  const tone = TONE_BY_TYPE[notification.type];

  const iconColor: Record<Tone, string> = {
    information: colors.information,
    warning: colors.warning,
    danger: colors.danger,
    success: colors.success,
    neutral: colors.inkMuted,
  };

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${notification.title}, ${notification.message}${
        notification.secondary ? `, ${notification.secondary}` : ''
      }${isUnread ? ', não lida' : ''}`}
      className={`flex-row items-start px-4 py-3 min-h-[64px] ${isUnread ? 'bg-surface-secondary' : ''}`}
    >
      <Box className={`h-9 w-9 items-center justify-center rounded-full ${ICON_BG[tone]}`}>
        <Icon size={18} color={iconColor[tone]} />
      </Box>

      <Box className="ml-3 flex-1 pr-2">
        <Text size="sm" bold={isUnread} className="text-ink" numberOfLines={1}>
          {notification.title}
        </Text>
        <Text size="xs" className="text-ink-secondary mt-0.5" numberOfLines={1}>
          {notification.message}
        </Text>
        {companyName ? (
          <Text size="2xs" className="text-ink-muted mt-0.5" numberOfLines={1}>
            {companyName}
          </Text>
        ) : null}
        {notification.secondary ? (
          <Text size="xs" className="text-ink-muted mt-0.5" numberOfLines={1}>
            {notification.secondary}
          </Text>
        ) : null}
      </Box>

      {isUnread ? <Box className="h-2 w-2 rounded-full bg-brand mt-1.5" /> : null}
    </Pressable>
  );
}
