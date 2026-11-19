import React from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { FONT_FAMILY } from '@/lib/typography';

// DESIGN.md Typography hierarchy, mapped to concrete sizes/weights.
// Conceptually: sm≈headingMD, md≈headingLG, lg≈headingXL, xl≈display.
const SIZE_CLASS: Record<string, string> = {
  sm: 'text-[20px] leading-[26px] font-semibold', // Headline
  md: 'text-[22px] leading-[28px] font-bold',
  lg: 'text-[24px] leading-[30px] font-bold',
  xl: 'text-[28px] leading-[34px] font-bold', // Display
};

// Mirrors each size's Tailwind font-weight utility above — see lib/typography.ts.
const FAMILY_BY_SIZE: Record<string, string | undefined> = {
  sm: FONT_FAMILY.medium,
  md: FONT_FAMILY.bold,
  lg: FONT_FAMILY.bold,
  xl: FONT_FAMILY.bold,
};

export type HeadingProps = RNTextProps & {
  className?: string;
  size?: keyof typeof SIZE_CLASS;
};

export const Heading = React.forwardRef<RNText, HeadingProps>(function Heading(
  { className, size = 'md', style, ...props },
  ref
) {
  const classes = [SIZE_CLASS[size], className].filter(Boolean).join(' ');
  return (
    <RNText
      ref={ref}
      accessibilityRole="header"
      className={classes}
      style={[{ fontFamily: FAMILY_BY_SIZE[size] }, style]}
      {...props}
    />
  );
});
