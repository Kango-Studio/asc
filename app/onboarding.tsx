import { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  Linking,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Bell, CalendarClock, FileCheck2, KeyRound, Smartphone } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/lib/theme/ThemeContext';
import { markOnboardingSeen } from '@/services/onboardingService';

type Slide = {
  id: string;
  icon: LucideIcon;
  title: string;
  body: string;
};

// Plain language on purpose (PRODUCT.md: client may have no accounting or
// tech familiarity). One idea per slide, and the order follows the client's
// own questions: what is this → what do I owe → what did ASC send → how will
// I know → how do I get in.
const SLIDES: Slide[] = [
  {
    id: 'welcome',
    icon: Smartphone,
    title: 'Bem-vindo à ASC Mobile',
    body: 'Tudo o que é importante do seu escritório de contabilidade, organizado no seu celular.',
  },
  {
    id: 'guides',
    icon: CalendarClock,
    title: 'Guias e vencimentos',
    body: 'Veja o que precisa pagar, quando vence e baixe a guia na hora, sem pedir por e-mail ou WhatsApp.',
  },
  {
    id: 'documents',
    icon: FileCheck2,
    title: 'Documentos sempre à mão',
    body: 'Contratos e documentos enviados pela ASC ficam guardados aqui. Ao abrir um documento, fica registrado que você o recebeu.',
  },
  {
    id: 'notifications',
    icon: Bell,
    title: 'Fique por dentro',
    body: 'Você será avisado quando chegar uma guia ou documento novo e quando um vencimento estiver perto.',
  },
  {
    id: 'first-access',
    icon: KeyRound,
    title: 'Primeiro acesso',
    body: 'Entre com o e-mail, CPF ou CNPJ cadastrado na ASC e a senha informada pelo escritório.',
  },
];

const ASC_CONTACT_URL = 'https://asc.srv.br/contato';

/**
 * First-run welcome carousel, shown once before Login (see app/_layout.tsx
 * and services/onboardingService.ts) and reopenable from Conta with
 * ?replay=1, where finishing returns to the previous screen instead of
 * going to Login.
 *
 * DESIGN.md: flat surfaces, brand green only for identity/primary action,
 * no decorative illustration — each slide uses a single icon on a brand-soft
 * disc instead.
 */
export default function OnboardingScreen() {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const { replay } = useLocalSearchParams<{ replay?: string }>();
  const isReplay = replay === '1';

  const listRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);
  const isLast = index === SLIDES.length - 1;

  const finish = useCallback(async () => {
    if (isReplay) {
      router.back();
      return;
    }
    await markOnboardingSeen();
    router.replace('/login');
  }, [isReplay]);

  const handleNext = useCallback(() => {
    if (isLast) {
      void finish();
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
  }, [finish, index, isLast]);

  const handleScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const next = Math.round(e.nativeEvent.contentOffset.x / width);
      setIndex(Math.min(Math.max(next, 0), SLIDES.length - 1));
    },
    [width]
  );

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'bottom']}>
      {/* Pular stays reachable on every slide except the last, where the
          primary button already completes the flow. The slot keeps its
          height so the carousel never jumps. */}
      <Box className="h-12 flex-row items-center justify-end px-4">
        {!isLast ? (
          <Pressable
            onPress={() => void finish()}
            accessibilityRole="button"
            accessibilityLabel="Pular apresentação"
            hitSlop={12}
            className="min-h-[44px] justify-center px-2"
          >
            <Text size="sm" bold className="text-ink-muted">
              Pular
            </Text>
          </Pressable>
        ) : null}
      </Box>

      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(s) => s.id}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        renderItem={({ item }) => {
          const Icon = item.icon;
          return (
            <Box style={{ width }} className="flex-1 items-center justify-center px-8">
              <Box className="h-36 w-36 items-center justify-center rounded-full bg-brand-soft">
                <Icon size={56} color={colors.brandDeep} strokeWidth={1.75} />
              </Box>
              <Heading size="xl" className="text-ink mt-10 text-center">
                {item.title}
              </Heading>
              <Text className="text-ink-secondary mt-3 text-center leading-[24px]">{item.body}</Text>
            </Box>
          );
        }}
      />

      <Box className="px-6 pb-4">
        <Box
          className="flex-row items-center justify-center py-5"
          accessible
          accessibilityLabel={`Etapa ${index + 1} de ${SLIDES.length}`}
        >
          {SLIDES.map((s, i) => (
            <Box
              key={s.id}
              className={[
                'mx-1 h-2 rounded-full',
                i === index ? 'w-6 bg-brand' : 'w-2 bg-border-strong',
              ].join(' ')}
            />
          ))}
        </Box>

        <Button className="w-full rounded-full" onPress={handleNext}>
          <ButtonText>{isLast ? (isReplay ? 'Concluir' : 'Entrar') : 'Próximo'}</ButtonText>
        </Button>

        {/* Reserved slot on every slide so the button never shifts; only the
            last slide fills it. */}
        <Box className="h-12 items-center justify-center">
          {isLast && !isReplay ? (
            <Pressable
              onPress={() => void Linking.openURL(ASC_CONTACT_URL)}
              accessibilityRole="link"
              accessibilityLabel="Ainda não é cliente? Fale com a ASC"
              hitSlop={8}
              className="min-h-[44px] justify-center"
            >
              <Text size="sm" className="text-ink-muted">
                Ainda não é cliente?{' '}
                <Text size="sm" bold className="text-brand">
                  Fale com a ASC
                </Text>
              </Text>
            </Pressable>
          ) : null}
        </Box>
      </Box>
    </SafeAreaView>
  );
}
