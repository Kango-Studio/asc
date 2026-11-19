import { Box } from '@/components/ui/box';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';
import { AppHeader } from '@/components/shared/AppHeader';

type Props = {
  title: string;
  description: string;
};

/** Minimal navigation-shell placeholder — this screen is intentionally not implemented yet. */
export function PlaceholderScreen({ title, description }: Props) {
  return (
    <SafeAreaView className="flex-1 bg-surface-sunken" edges={['bottom']}>
      <AppHeader title={title} />
      <Box className="flex-1 items-center justify-center px-6">
        <Text className="text-ink-muted text-center" size="sm">
          {description}
        </Text>
      </Box>
    </SafeAreaView>
  );
}
