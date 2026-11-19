import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';

/** Mirrors NoticeRow's own row footprint (icon + kicker/title/subtitle) — used inside Home's "Novidades" GroupedSection while it loads. */
export function NoticeListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <Box
          key={i}
          className={`flex-row items-center px-4 py-3 min-h-[64px] ${i < rows - 1 ? 'border-b border-border' : ''}`}
        >
          <Skeleton width={20} height={20} radius={10} />
          <Box className="ml-3 flex-1 pr-3">
            <Skeleton width={90} height={10} radius={4} />
            <Box style={{ marginTop: 6 }}>
              <Skeleton width="70%" height={14} radius={4} />
            </Box>
            <Box style={{ marginTop: 6 }}>
              <Skeleton width="45%" height={12} radius={4} />
            </Box>
          </Box>
        </Box>
      ))}
    </>
  );
}
