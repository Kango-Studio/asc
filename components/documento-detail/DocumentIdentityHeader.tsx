import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { CompanyChip } from '@/components/shared/CompanyChip';
import { getDocumentTypeLabel } from '@/lib/documentCategory';
import type { ClientDocument, Company } from '@/services/types';

export function DocumentIdentityHeader({
  document,
  company,
}: {
  document: ClientDocument;
  company: Company;
}) {
  const isUnread = document.readAt === null;

  return (
    <Box className="px-4 pt-3">
      <Heading size="lg" className="text-ink" numberOfLines={2}>
        {document.title}
      </Heading>

      <Box className="flex-row items-center mt-1">
        <Text size="sm" className="text-ink-secondary" numberOfLines={1}>
          {getDocumentTypeLabel(document.kind)}
        </Text>
        {isUnread ? (
          <Box className="rounded-full bg-information-soft px-2 py-0.5 ml-2">
            <Text size="2xs" bold className="text-information">
              Novo
            </Text>
          </Box>
        ) : null}
      </Box>

      {/* Company context stays available but secondary — never competes with the document itself. */}
      <CompanyChip company={company} className="mt-3" />
    </Box>
  );
}
