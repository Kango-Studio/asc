import type { LayoutChangeEvent } from 'react-native';
import { CircleHelp, Bell } from 'lucide-react-native';

import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Pressable } from '@/components/ui/pressable';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { CompanyChip } from '@/components/shared/CompanyChip';
import { reportHomeHeaderHeight } from '@/lib/homeHeaderMetrics';
import type { Company } from '@/services/types';

type Props = {
  greeting: string;
  clientFirstName: string;
  activeCompany: Company;
  companies: Company[];
  onSelectCompany: (companyId: string) => void;
  hasUnreadNotifications: boolean;
  onHelpPress: () => void;
  onNotificationsPress: () => void;
};

/**
 * Home's branded green header — the one place in the app allowed stronger
 * branding (Guias/Documentos/Conta stay light). Full-bleed under the status
 * bar; its own SafeAreaView(top) keeps the greeting clear of the notch/clock
 * while the green fill itself runs edge to edge. Extra bottom padding here
 * is what the status card overlaps into.
 */
export function HomeHeader({
  greeting,
  clientFirstName,
  activeCompany,
  companies,
  onSelectCompany,
  hasUnreadNotifications,
  onHelpPress,
  onNotificationsPress,
}: Props) {
  // Purely instrumental — reports the header's real rendered height so
  // AnimatedSplashTransition's startup reveal can end exactly flush with
  // it. See lib/homeHeaderMetrics.ts; no visual or behavioral effect.
  const handleLayout = (event: LayoutChangeEvent) => {
    reportHomeHeaderHeight(event.nativeEvent.layout.height);
  };

  return (
    <Box className="bg-brand" onLayout={handleLayout}>
      <SafeAreaView edges={['top']}>
        <Box className="px-4 pt-3 pb-10">
          <Box className="flex-row items-start justify-between">
            <Heading size="lg" className="text-white flex-1 pr-3" numberOfLines={1}>
              {greeting}, {clientFirstName}
            </Heading>

            <Box className="flex-row items-center gap-4">
              <Pressable
                onPress={onHelpPress}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Ajuda"
              >
                <CircleHelp size={22} color="#FFFFFF" strokeWidth={1.75} />
              </Pressable>

              <Pressable
                onPress={onNotificationsPress}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel={
                  hasUnreadNotifications ? 'Você tem notificações não lidas' : 'Notificações'
                }
                className="relative"
              >
                <Bell size={22} color="#FFFFFF" strokeWidth={1.75} />
                {hasUnreadNotifications ? (
                  <Box className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-danger border border-brand" />
                ) : null}
              </Pressable>
            </Box>
          </Box>

          <CompanyChip
            company={activeCompany}
            companies={companies}
            onSelectCompany={onSelectCompany}
            tone="onBrand"
            className="mt-4"
          />
        </Box>
      </SafeAreaView>
    </Box>
  );
}
