import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';

/**
 * Mirrors Guide Detail's real section order and spacing (GuideIdentityHeader
 * → AmountStatusHero → PaymentSection → DocumentSection → GuideDetailsSection)
 * so nothing jumps when real data replaces it. Never renders payment/action
 * buttons — we don't yet know which payment methods or files this guide
 * actually has.
 */
export function GuideDetailSkeleton() {
  return (
    <>
      {/* GuideIdentityHeader */}
      <Box className="px-4 pt-3">
        <Skeleton width="70%" height={24} radius={6} />
        <Box style={{ marginTop: 8 }}>
          <Skeleton width="45%" height={18} radius={5} />
        </Box>
        <Box style={{ marginTop: 12 }}>
          <Skeleton width={180} height={32} radius={16} />
        </Box>
      </Box>

      {/* AmountStatusHero */}
      <Box className="mx-4 mt-5">
        <Skeleton width="55%" height={36} radius={8} />
        <Box className="flex-row items-center mt-2">
          <Skeleton width={20} height={20} radius={10} />
          <Box style={{ marginLeft: 8 }}>
            <Skeleton width={110} height={18} radius={5} />
          </Box>
        </Box>
      </Box>

      {/* PaymentSection — a single action-shaped placeholder; real buttons
          only render once we know which payment methods actually exist. */}
      <Box className="mx-4 mt-7">
        <Skeleton width={140} height={16} radius={5} />
        <Box style={{ marginTop: 8 }}>
          <Skeleton width="100%" height={48} radius={12} />
        </Box>
      </Box>

      {/* DocumentSection */}
      <Box className="mx-4 mt-7">
        <Skeleton width={140} height={16} radius={5} />
        <Box style={{ marginTop: 8 }}>
          <Skeleton width="100%" height={48} radius={12} />
        </Box>
        <Box className="flex-row gap-2 mt-2">
          <Skeleton width="100%" height={44} radius={12} style={{ flex: 1 }} />
          <Skeleton width="100%" height={44} radius={12} style={{ flex: 1 }} />
        </Box>
      </Box>

      {/* GuideDetailsSection */}
      <Box className="mx-4 mt-7">
        <Skeleton width={110} height={16} radius={5} />
        <Box className="mt-2 rounded-lg border border-border bg-surface overflow-hidden">
          {[0, 1, 2, 3].map((i) => (
            <Box key={i} className={`px-4 py-3 ${i < 3 ? 'border-b border-border' : ''}`}>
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
