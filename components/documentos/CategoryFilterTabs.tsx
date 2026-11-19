import { ScrollView } from '@/components/ui/scroll-view';
import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import type { DocumentCategoryFilter } from '@/lib/documentCategory';

const OPTIONS: { key: DocumentCategoryFilter; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'recentes', label: 'Recentes' },
  { key: 'contratos', label: 'Contratos' },
  { key: 'comprovantes', label: 'Comprovantes' },
  { key: 'guias', label: 'Guias' },
  { key: 'outros', label: 'Outros' },
];

/**
 * Categories as filters over one list, never folders — kept visually light
 * (small chips, muted by default) so they never outweigh the documents
 * themselves. Todos and Recentes always render first and stay on-screen
 * without scrolling; the rest may require a horizontal scroll.
 */
export function CategoryFilterTabs({
  value,
  onChange,
}: {
  value: DocumentCategoryFilter;
  onChange: (filter: DocumentCategoryFilter) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
    >
      {OPTIONS.map((option) => {
        const isActive = option.key === value;
        return (
          <Pressable
            key={option.key}
            onPress={() => onChange(option.key)}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={option.label}
            className={`items-center justify-center rounded-full px-3.5 min-h-[40px] ${
              isActive ? 'bg-brand-soft' : 'bg-surface-secondary'
            }`}
          >
            <Text size="xs" bold={isActive} className={isActive ? 'text-brand' : 'text-ink-muted'}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
      {/* Trailing spacer so the last chip clears the screen edge with the same margin as the leading one. */}
      <Box className="w-2" />
    </ScrollView>
  );
}
