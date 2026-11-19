import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';

// Mirrors StatusCard.tsx's own container exactly so the skeleton→content
// swap produces no layout shift.
const CARD_SHADOW = {
  boxShadow: '0px 4px 12px rgba(15, 17, 21, 0.08)',
  elevation: 3,
};

/** Placeholder for Home's status card — same footprint as the "pendências" variant, its richest shape. */
export function HomeStatusCardSkeleton() {
  return (
    <Box className="mx-4 -mt-8 rounded-lg border border-border bg-surface p-3.5" style={CARD_SHADOW}>
      <Skeleton width="78%" height={18} radius={5} />
      <Box style={{ marginTop: 8 }}>
        <Skeleton width="58%" height={26} radius={6} />
      </Box>
      <Box style={{ marginTop: 6 }}>
        <Skeleton width="46%" height={14} radius={4} />
      </Box>
      <Box style={{ marginTop: 12 }}>
        <Skeleton width={148} height={32} radius={16} />
      </Box>

      <Box className="mt-3 pt-3 border-t border-border flex-row">
        {[0, 1, 2].map((i) => (
          <Box key={i} className={`flex-1 items-center py-2.5 ${i > 0 ? 'border-l border-border' : ''}`}>
            <Skeleton width={22} height={18} radius={4} />
            <Box style={{ marginTop: 6 }}>
              <Skeleton width={54} height={10} radius={4} />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
