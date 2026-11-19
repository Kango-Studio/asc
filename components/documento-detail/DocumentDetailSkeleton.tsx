import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';

/**
 * Mirrors Document Detail's real section order (DocumentIdentityHeader →
 * DocumentActionsSection → DocumentInfoSection). Never renders "Visualizar
 * documento"/"Baixar PDF"/"Compartilhar" as real buttons before we know the
 * resource actually exists.
 */
export function DocumentDetailSkeleton() {
  return (
    <>
      {/* DocumentIdentityHeader */}
      <Box className="px-4 pt-3">
        <Skeleton width="72%" height={24} radius={6} />
        <Box style={{ marginTop: 8 }}>
          <Skeleton width="38%" height={16} radius={5} />
        </Box>
        <Box style={{ marginTop: 12 }}>
          <Skeleton width={180} height={32} radius={16} />
        </Box>
      </Box>

      {/* DocumentActionsSection — action-shaped placeholders only. */}
      <Box className="mx-4 mt-7">
        <Skeleton width={100} height={16} radius={5} />
        <Box style={{ marginTop: 8 }}>
          <Skeleton width="100%" height={48} radius={12} />
        </Box>
        <Box className="flex-row gap-2 mt-2">
          <Skeleton width="100%" height={44} radius={12} style={{ flex: 1 }} />
          <Skeleton width="100%" height={44} radius={12} style={{ flex: 1 }} />
        </Box>
      </Box>

      {/* DocumentInfoSection */}
      <Box className="mx-4 mt-7">
        <Skeleton width={170} height={16} radius={5} />
        <Box className="mt-2 rounded-lg border border-border bg-surface overflow-hidden">
          {[0, 1, 2].map((i) => (
            <Box key={i} className={`px-4 py-3 ${i < 2 ? 'border-b border-border' : ''}`}>
              <Skeleton width={70} height={11} radius={4} />
              <Box style={{ marginTop: 6 }}>
                <Skeleton width="50%" height={15} radius={4} />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
}
