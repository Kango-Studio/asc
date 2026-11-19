import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return `${first}${last}`.toUpperCase();
}

type Props = {
  name: string;
  email: string;
  companyName: string;
};

/** Makes unmistakably clear who is logged in — no photo upload needed, just a calm identity summary. */
export function IdentityCard({ name, email, companyName }: Props) {
  return (
    <Box className="mx-4 mt-5 rounded-lg border border-border bg-surface p-4">
      <Box className="flex-row items-center">
        <Box className="h-14 w-14 items-center justify-center rounded-full bg-brand-soft">
          <Text size="lg" bold className="text-brand">
            {getInitials(name)}
          </Text>
        </Box>
        <Box className="ml-3 flex-1">
          <Heading size="sm" className="text-ink" numberOfLines={1}>
            {name}
          </Heading>
          <Text size="sm" className="text-ink-muted mt-0.5" numberOfLines={1}>
            {email}
          </Text>
        </Box>
      </Box>

      <Box className="mt-3 pt-3 border-t border-border">
        <Text size="xs" className="text-ink-muted">
          Empresa principal
        </Text>
        <Text size="sm" bold className="text-ink mt-0.5" numberOfLines={1}>
          {companyName}
        </Text>
      </Box>
    </Box>
  );
}
