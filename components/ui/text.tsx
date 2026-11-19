import React from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { FONT_FAMILY } from '@/lib/typography';

const SIZE_CLASS: Record<string, string> = {
  '2xs': 'text-[10px]', // caption
  xs: 'text-xs', // label
  sm: 'text-sm', // bodyMedium
  md: 'text-base', // body
  lg: 'text-lg', // title
  xl: 'text-xl',
};

export type TextProps = RNTextProps & {
  className?: string;
  size?: keyof typeof SIZE_CLASS;
  bold?: boolean;
};

export const Text = React.forwardRef<RNText, TextProps>(function Text(
  { className, size = 'md', bold, style, ...props },
  ref
) {
  const classes = [SIZE_CLASS[size], bold ? 'font-semibold' : undefined, className]
    .filter(Boolean)
    .join(' ');

  // Mirrors the font-semibold/regular split above — see lib/typography.ts.
  const fontFamily = bold ? FONT_FAMILY.medium : FONT_FAMILY.regular;

  return <RNText ref={ref} className={classes} style={[{ fontFamily }, style]} {...props} />;
});
