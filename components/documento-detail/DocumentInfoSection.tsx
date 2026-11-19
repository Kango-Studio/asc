import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { formatLongDateBR } from '@/lib/format';
import { getDocumentTypeLabel } from '@/lib/documentCategory';
import type { ClientDocument, Company } from '@/services/types';

function Field({ label, value }: { label: string; value: string }) {
  return (
    <Box className="px-4 py-3">
      <Text size="xs" className="text-ink-muted">
        {label}
      </Text>
      <Text size="md" bold className="text-ink mt-0.5">
        {value}
      </Text>
    </Box>
  );
}

/**
 * "Informações do documento" — same clean field-list card as Guide Detail's
 * "Detalhes da guia". Only client-useful facts: no filenames, sizes, MIME
 * types, or internal IDs.
 */
export function DocumentInfoSection({
  document,
  company,
}: {
  document: ClientDocument;
  company: Company;
}) {
  return (
    <Box className="mx-4 mt-7">
      <Heading size="sm" className="text-ink mb-2">
        Informações do documento
      </Heading>

      <Box className="rounded-lg border border-border bg-surface overflow-hidden">
        <Box className="border-b border-border">
          <Field label="Empresa" value={company.name} />
        </Box>
        <Box className="border-b border-border">
          <Field label="Categoria" value={getDocumentTypeLabel(document.kind)} />
        </Box>
        <Field label="Data de envio" value={formatLongDateBR(document.receivedAt)} />
      </Box>
    </Box>
  );
}
