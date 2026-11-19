import { Tabs } from 'expo-router';
import { FileText, Home, Receipt, User } from 'lucide-react-native';

import { useTheme } from '@/lib/theme/ThemeContext';

// DESIGN.md "Navigation": native tab bar, active in brand-primary (identical
// in both themes), inactive in ink-muted (theme-reactive — must stay
// perceptible against the dark tab bar too, see PRODUCT.md "Dark Mode" item 19).
export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.surface },
        headerTitleStyle: { color: colors.ink, fontWeight: '700' },
        headerShadowVisible: false,
        tabBarActiveTintColor: colors.brandPrimary,
        tabBarInactiveTintColor: colors.inkMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          // Home builds its own greeting-led header — a second native "Início"
          // title would just compete with it for the same vertical space.
          headerShown: false,
          tabBarLabel: 'Início',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="guias"
        options={{
          // Guias builds its own "Guias" heading + company chip in-content,
          // same pattern as Home — no second native title on top of it.
          headerShown: false,
          tabBarLabel: 'Guias',
          tabBarIcon: ({ color, size }) => <Receipt color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="documentos"
        options={{
          // Documentos builds its own "Documentos" heading + company chip
          // in-content, same pattern as Home and Guias.
          headerShown: false,
          tabBarLabel: 'Documentos',
          tabBarIcon: ({ color, size }) => <FileText color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="conta"
        options={{
          // Conta builds its own "Conta" heading in-content, same pattern
          // as the other tabs — no second native title on top of it.
          headerShown: false,
          tabBarLabel: 'Conta',
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
