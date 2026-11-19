import React from 'react';
import { View, type ViewProps } from 'react-native';

export type BoxProps = ViewProps & { className?: string };

export const Box = React.forwardRef<View, BoxProps>(function Box(props, ref) {
  return <View ref={ref} {...props} />;
});
