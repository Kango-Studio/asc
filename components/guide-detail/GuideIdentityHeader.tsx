import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { CompanyChip } from '@/components/shared/CompanyChip';
import { formatCompetenceTitle } from '@/lib/competence';
import type { Company, Guide } from '@/services/types';

export function GuideIdentityHeader({ guide, company }: { guide: Guide; company: Company }) {
  return (
    <Box className="px-4 pt-3">
      <Heading size="lg" className="text-ink" numberOfLines={2}>
        {guide.title}
      </Heading>
      <Box className="mt-1">
        <Heading size="sm" className="text-ink-secondary" numberOfLines={1}>
          {formatCompetenceTitle(guide.competence)}
        </Heading>
      </Box>

      {/* Company context stays available but secondary — never competes with the guide itself. */}
      <CompanyChip company={company} className="mt-3" />
    </Box>
  );
}
