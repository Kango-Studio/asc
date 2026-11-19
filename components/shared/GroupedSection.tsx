import type { ReactNode } from 'react';
import { Children, isValidElement } from 'react';

import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

type Props = {
  title?: string;
  actionLabel?: string;
  onActionPress?: () => void;
  emptyLabel?: string;
  children?: ReactNode;
};

/**
 * A lightweight, scannable grouped section — DESIGN.md's "Cards / List Rows":
 * rows share one hairline-divided block instead of each becoming its own card.
 * Shared by Home and Guias so grouped lists look identical everywhere.
 */
export function GroupedSection({ title, actionLabel, onActionPress, emptyLabel, children }: Props) {
  const rows = Children.toArray(children).filter(isValidElement);
  const isEmpty = rows.length === 0;

  return (
    <Box className="mx-4 mt-7">
      {title ? (
        <Box className="flex-row items-center justify-between mb-2">
          <Heading size="sm" className="text-ink">
            {title}
          </Heading>
          {actionLabel && onActionPress && !isEmpty ? (
            <Pressable onPress={onActionPress} accessibilityRole="button">
              <Text size="xs" bold className="text-brand">
                {actionLabel}
              </Text>
            </Pressable>
          ) : null}
        </Box>
      ) : null}

      <Box className="rounded-lg border border-border bg-surface overflow-hidden">
        {isEmpty ? (
          <Box className="px-4 py-4">
            <Text size="sm" className="text-ink-muted">
              {emptyLabel ?? 'Nada por aqui no momento.'}
            </Text>
          </Box>
        ) : (
          rows.map((row, index) => (
            <Box
              key={index}
              className={index < rows.length - 1 ? 'border-b border-border' : undefined}
            >
              {row}
            </Box>
          ))
        )}
      </Box>
    </Box>
  );
}
