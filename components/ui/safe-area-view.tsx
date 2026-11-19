import { cssInterop } from 'nativewind';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';

// Third-party component — needs an explicit className -> style interop under NativeWind v4.
cssInterop(RNSafeAreaView, { className: 'style' });

export const SafeAreaView = RNSafeAreaView;
