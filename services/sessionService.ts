import type { AuthUser, Company } from './types';
import { mockCompanies, mockCurrentUserId, mockUsers } from './mock/mockData';
import { getItem, removeItem, setItem } from '@/store/persistence/storage';
import { STORAGE_KEYS } from '@/store/persistence/keys';

/**
 * Session/identity seam — the single source of truth for "who is logged in,
 * which companies they're authorized to see, and which one is currently
 * selected." Every *Service.ts that needs company/user context reads it from
 * here instead of pulling mock constants directly.
 *
 * No real backend exists yet, so "signing in" just persists which mock user
 * (mockCurrentUserId — see mockData.ts) is active; everything is kept async
 * and state-restoration-shaped so swapping in real auth later doesn't change
 * any call site. This is also what app/_layout.tsx's boot sequence
 * (services/appInitialization.ts → restoreSession) depends on to decide
 * Login vs. the app before the splash screen hides — see that file for why
 * this must resolve before anything renders.
 */
let currentUser: AuthUser | null = null;
let authorizedCompanies: Company[] = [];
let selectedCompanyId = '';

function resolveUser(userId: string): AuthUser | null {
  return mockUsers.find((u) => u.id === userId) ?? null;
}

function companiesFor(user: AuthUser): Company[] {
  return user.companyIds
    .map((id) => mockCompanies.find((c) => c.id === id))
    .filter((c): c is Company => Boolean(c));
}

/**
 * Restores session + selected/authorized company from persisted storage.
 * Called once, during app initialization, before any screen renders — see
 * services/appInitialization.ts. If the persisted selectedCompanyId no
 * longer belongs to the restored user's authorized companies (e.g. their
 * access changed), it's discarded in favor of their first authorized
 * company, and storage is corrected to match.
 */
export async function restoreSession(): Promise<{ hasSession: boolean }> {
  const persistedUserId = await getItem<string>(STORAGE_KEYS.session);
  const user = persistedUserId ? resolveUser(persistedUserId) : null;

  if (!user) {
    currentUser = null;
    authorizedCompanies = [];
    selectedCompanyId = '';
    return { hasSession: false };
  }

  currentUser = user;
  authorizedCompanies = companiesFor(user);

  const persistedCompanyId = await getItem<string>(STORAGE_KEYS.selectedCompanyId);
  const isPersistedCompanyValid =
    persistedCompanyId !== null && authorizedCompanies.some((c) => c.id === persistedCompanyId);

  selectedCompanyId = isPersistedCompanyValid ? (persistedCompanyId as string) : (authorizedCompanies[0]?.id ?? '');

  if (!isPersistedCompanyValid && selectedCompanyId) {
    await setItem(STORAGE_KEYS.selectedCompanyId, selectedCompanyId);
  }

  return { hasSession: true };
}

/** Mock sign-in — always signs in as mockCurrentUserId. Real auth replaces this body later. */
export async function signIn(): Promise<void> {
  await setItem(STORAGE_KEYS.session, mockCurrentUserId);
  await restoreSession();
}

export async function signOut(): Promise<void> {
  await removeItem(STORAGE_KEYS.session);
  await removeItem(STORAGE_KEYS.selectedCompanyId);
  currentUser = null;
  authorizedCompanies = [];
  selectedCompanyId = '';
}

export async function getCurrentUser(): Promise<{ name: string; email: string } | null> {
  return currentUser ? { name: currentUser.name, email: currentUser.email } : null;
}

/** The companies this user is authorized to see — length drives every single/multi-company UX decision. */
export async function getAuthorizedCompanies(): Promise<Company[]> {
  return authorizedCompanies;
}

export async function getSelectedCompanyId(): Promise<string> {
  return selectedCompanyId;
}

export async function setSelectedCompanyId(companyId: string): Promise<void> {
  if (authorizedCompanies.some((c) => c.id === companyId)) {
    selectedCompanyId = companyId;
    await setItem(STORAGE_KEYS.selectedCompanyId, companyId);
  }
}
