import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';

/** Mirrors GuideRow's own row footprint (icon, title/competência, amount/status pill) — used while Guias' list loads. */
export function GuideListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <Box className="mx-4 mt-5 rounded-lg border border-border bg-surface overflow-hidden">
      {Array.from({ length: rows }).map((_, i) => (
        <Box
          key={i}
          className={`flex-row items-center px-4 py-3 min-h-[56px] ${i < rows - 1 ? 'border-b border-border' : ''}`}
        >
          <Skeleton width={20} height={20} radius={10} />
          <Box className="ml-3 flex-1 pr-3">
            <Skeleton width="55%" height={14} radius={4} />
            <Box style={{ marginTop: 6 }}>
              <Skeleton width="35%" height={12} radius={4} />
            </Box>
          </Box>
          <Box className="items-end">
            <Skeleton width={64} height={14} radius={4} />
            <Box style={{ marginTop: 6 }}>
              <Skeleton width={56} height={18} radius={9} />
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
