import React from 'react';
import { Pressable as RNPressable, type PressableProps as RNPressableProps } from 'react-native';

export type PressableProps = RNPressableProps & { className?: string };

export const Pressable = React.forwardRef<React.ElementRef<typeof RNPressable>, PressableProps>(
  function Pressable({ className, ...props }, ref) {
    return <RNPressable ref={ref} className={className} {...props} />;
  }
);
