import { ChevronRight, FileText } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { formatDateBR } from '@/lib/format';
import { getDocumentTypeLabel } from '@/lib/documentCategory';
import { useTheme } from '@/lib/theme/ThemeContext';
import type { ClientDocument } from '@/services/types';

export function DocumentListRow({
  document,
  onPress,
}: {
  document: ClientDocument;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const isUnread = document.readAt === null;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${document.title}, ${getDocumentTypeLabel(document.kind)}, enviado em ${formatDateBR(
        document.receivedAt
      )}${isUnread ? ', novo' : ''}`}
      className="flex-row items-center px-4 py-3 min-h-[64px]"
    >
      <FileText size={20} color={colors.inkMuted} />

      <Box className="ml-3 flex-1 pr-3">
        <Text size="sm" bold className="text-ink" numberOfLines={1}>
          {document.title}
        </Text>
        <Text size="xs" className="text-ink-muted mt-0.5" numberOfLines={1}>
          {getDocumentTypeLabel(document.kind)} · Enviado em {formatDateBR(document.receivedAt)}
        </Text>
      </Box>

      {isUnread ? (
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
