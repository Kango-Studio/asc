import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import {
  Bell,
  Building2,
  Compass,
  FileText,
  HelpCircle,
  Info,
  Lock,
  LogOut,
  MessageCircle,
  Moon,
  ScanFace,
  Shield,
  User,
} from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';
import { GroupedSection } from '@/components/shared/GroupedSection';
import { IdentityCard } from '@/components/conta/IdentityCard';
import { SettingsRow } from '@/components/conta/SettingsRow';
import { SettingsSwitchRow } from '@/components/conta/SettingsSwitchRow';
import { getContaData, type ContaData } from '@/services/contaService';
import { signOut } from '@/services/sessionService';
import { useTheme } from '@/lib/theme/ThemeContext';

export default function ContaScreen() {
  const { colors } = useTheme();
  const [data, setData] = useState<ContaData | null>(null);
  const [error, setError] = useState(false);
  const [biometryEnabled, setBiometryEnabled] = useState(false);

  const load = useCallback(() => {
    setError(false);
    getContaData()
      .then(setData)
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const activeCompany = useMemo(
    () => data?.companies.find((c) => c.id === data.activeCompanyId) ?? null,
    [data]
  );

  const handleSignOut = useCallback(() => {
    Alert.alert('Sair da conta', 'Tem certeza de que deseja sair da sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          router.replace('/login');
        },
      },
    ]);
  }, []);

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-surface-sunken items-center justify-center px-6">
        <Text className="text-ink text-center" bold>
          Não foi possível carregar sua conta agora.
        </Text>
        <Pressable onPress={load} accessibilityRole="button" hitSlop={8} className="mt-3">
          <Text size="sm" bold className="text-brand">
            Tentar novamente
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (!data || !activeCompany) {
    // Sourced from already-restored, in-memory session state — visible for
    // a fraction of a frame at most, no skeleton warranted (see PRODUCT.md
    // "Loading UX": Conta's data is local, not remote).
    return <SafeAreaView className="flex-1 bg-surface-sunken" />;
  }

  return (
    <SafeAreaView className="flex-1 bg-surface-sunken" edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Box className="px-4 pt-3">
          <Heading size="lg" className="text-ink">
            Conta
          </Heading>
        </Box>

        <IdentityCard
          name={data.clientName}
          email={data.clientEmail}
          companyName={activeCompany.name}
        />

        <GroupedSection title="Minha conta">
          <SettingsRow
            icon={User}
            label="Dados pessoais"
            onPress={() => router.push('/conta/dados-pessoais')}
          />
          <SettingsRow
            icon={Building2}
            label={data.companies.length > 1 ? 'Minhas empresas' : 'Minha empresa'}
            onPress={() => router.push('/conta/empresas')}
          />
        </GroupedSection>

        <GroupedSection title="Segurança">
          <SettingsRow icon={Lock} label="Alterar senha" onPress={() => router.push('/conta/senha')} />
          <SettingsSwitchRow
            icon={ScanFace}
            label="Acesso por biometria"
            helper="Use Face ID ou biometria para entrar mais rápido"
            value={biometryEnabled}
            onValueChange={setBiometryEnabled}
          />
        </GroupedSection>

        <GroupedSection title="Ajuda e suporte">
          <SettingsRow
            icon={HelpCircle}
            label="Central de ajuda"
            helper="Dúvidas frequentes e orientações"
            onPress={() => router.push('/conta/central-ajuda')}
          />
          <SettingsRow
            icon={Compass}
            label="Conhecer o aplicativo"
            helper="Rever a apresentação de boas-vindas"
            onPress={() => router.push('/onboarding?replay=1')}
          />
          <SettingsRow
            icon={MessageCircle}
            label="Falar com a ASC"
            helper="Entre em contato com nossa equipe"
            onPress={() => router.push('/conta/falar-com-asc')}
          />
        </GroupedSection>

        <GroupedSection title="Geral">
          <SettingsRow
            icon={Moon}
            label="Aparência"
            onPress={() => router.push('/conta/aparencia')}
          />
          <SettingsRow
            icon={Bell}
            label="Notificações"
            onPress={() => router.push('/conta/notificacoes')}
          />
          <SettingsRow icon={Info} label="Sobre o aplicativo" onPress={() => router.push('/conta/sobre')} />
        </GroupedSection>

        <GroupedSection title="Privacidade e legal">
          <SettingsRow
            icon={Shield}
            label="Política de Privacidade"
            onPress={() => router.push('/conta/privacidade')}
          />
          <SettingsRow icon={FileText} label="Termos de Uso" onPress={() => router.push('/conta/termos')} />
        </GroupedSection>

        {/* Kept outside every card — a destructive action never lives among regular settings. */}
        <Pressable
          onPress={handleSignOut}
          accessibilityRole="button"
          accessibilityLabel="Sair da conta"
          className="mx-4 mt-8 flex-row items-center justify-center py-3.5 min-h-[52px]"
        >
          <LogOut size={18} color={colors.danger} />
          <Text size="sm" bold className="text-danger ml-2">
            Sair da conta
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
