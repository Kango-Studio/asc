import { getItem, setItem } from '@/store/persistence/storage';
import { STORAGE_KEYS } from '@/store/persistence/keys';

/**
 * First-run onboarding seam. The flag is device-level (not per user): the
 * welcome carousel explains the app itself, so it shows once per install,
 * before Login, and never again unless the client reopens it from
 * Conta > "Conhecer o aplicativo". Storage failures resolve to "not seen",
 * which at worst shows the carousel once more — never blocks boot.
 */
export async function restoreOnboardingSeen(): Promise<boolean> {
  return (await getItem<boolean>(STORAGE_KEYS.onboardingSeen)) === true;
}

export async function markOnboardingSeen(): Promise<void> {
  await setItem(STORAGE_KEYS.onboardingSeen, true);
}
