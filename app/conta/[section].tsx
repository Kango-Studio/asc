import { useLocalSearchParams } from 'expo-router';

import { PlaceholderScreen } from '@/components/shared/PlaceholderScreen';

const TITLE_BY_SECTION: Record<string, string> = {
  'dados-pessoais': 'Dados pessoais',
  senha: 'Alterar senha',
  'central-ajuda': 'Central de ajuda',
  'falar-com-asc': 'Falar com a ASC',
  notificacoes: 'Notificações',
  sobre: 'Sobre o aplicativo',
  privacidade: 'Política de Privacidade',
  termos: 'Termos de Uso',
};

const DESCRIPTION_BY_SECTION: Record<string, string> = {
  'dados-pessoais': 'A edição de dados pessoais ainda será implementada.',
  senha: 'A troca de senha ainda será implementada.',
  'central-ajuda': 'A central de ajuda com perguntas frequentes ainda será implementada.',
  'falar-com-asc': 'O contato direto com a ASC ainda será implementado.',
  notificacoes: 'As preferências de notificações ainda serão implementadas.',
  sobre: 'Informações sobre o aplicativo ainda serão implementadas.',
  privacidade: 'A política de privacidade ainda será implementada.',
  termos: 'Os termos de uso ainda serão implementados.',
};

/**
 * Shared placeholder for every Account sub-screen — keeps every row a real,
 * non-dead-end destination without designing each internal flow yet.
 *
 * "Central de ajuda" already accepts an optional `artigo` param so a future
 * contextual-help affordance (e.g. "O que é competência?") can deep-link
 * straight into the matching article without any route changes later.
 */
export default function ContaSectionScreen() {
  const { section, artigo } = useLocalSearchParams<{ section: string; artigo?: string }>();

  const title = TITLE_BY_SECTION[section] ?? 'Conta';
  const baseDescription = DESCRIPTION_BY_SECTION[section] ?? 'Esta tela ainda será implementada.';
  const description = artigo ? `${baseDescription} (artigo: ${artigo})` : baseDescription;

  return <PlaceholderScreen title={title} description={description} />;
}
