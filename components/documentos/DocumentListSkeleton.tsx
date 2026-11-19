import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';

/** Mirrors DocumentListRow's own row footprint (icon, title/category+date, badge area) — used while Documentos' list loads. */
export function DocumentListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <Box className="mx-4 mt-5 rounded-lg border border-border bg-surface overflow-hidden">
      {Array.from({ length: rows }).map((_, i) => (
        <Box
          key={i}
          className={`flex-row items-center px-4 py-3 min-h-[64px] ${i < rows - 1 ? 'border-b border-border' : ''}`}
        >
          <Skeleton width={20} height={20} radius={10} />
          <Box className="ml-3 flex-1 pr-3">
            <Skeleton width="65%" height={14} radius={4} />
            <Box style={{ marginTop: 6 }}>
              <Skeleton width="42%" height={12} radius={4} />
            </Box>
          </Box>
          {i % 2 === 0 ? <Skeleton width={40} height={16} radius={8} style={{ marginRight: 8 }} /> : null}
        </Box>
      ))}
    </Box>
  );
}
