import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';

/** Mirrors NotificationRow's own row footprint (icon circle, title/message/secondary) — used while the Notification Center loads. No group headings: we don't know Hoje/Esta semana/Anteriores yet. */
export function NotificationListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <Box className="mx-4 mt-4 rounded-lg border border-border bg-surface overflow-hidden">
      {Array.from({ length: rows }).map((_, i) => (
        <Box
          key={i}
          className={`flex-row items-start px-4 py-3 min-h-[64px] ${i < rows - 1 ? 'border-b border-border' : ''}`}
        >
          <Skeleton width={36} height={36} radius={18} />
          <Box className="ml-3 flex-1 pr-2">
            <Skeleton width="60%" height={14} radius={4} />
            <Box style={{ marginTop: 6 }}>
              <Skeleton width="45%" height={12} radius={4} />
            </Box>
            <Box style={{ marginTop: 6 }}>
              <Skeleton width="30%" height={11} radius={4} />
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
