import React from 'react';
import { Pressable, Text, type PressableProps } from 'react-native';

// DESIGN.md "Buttons": rounded.md, brand-primary fill, one primary button per screen/section.
const SIZE_CLASS: Record<'sm' | 'default', string> = {
  sm: 'px-4 py-2.5 min-h-[40px]',
  default: 'px-5 py-3.5 min-h-[48px]',
};

export type ButtonProps = PressableProps & {
  className?: string;
  size?: 'sm' | 'default';
};

export const Button = React.forwardRef<React.ElementRef<typeof Pressable>, ButtonProps>(
  function Button({ className, size = 'default', ...props }, ref) {
    return (
      <Pressable
        ref={ref}
        accessibilityRole="button"
        className={[
          'flex-row items-center justify-center rounded-md bg-brand active:bg-brand-deep',
          SIZE_CLASS[size],
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
    );
  }
);

export function ButtonText({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Text className={['text-brand-foreground font-semibold text-sm', className].filter(Boolean).join(' ')}>
      {children}
    </Text>
  );
}
