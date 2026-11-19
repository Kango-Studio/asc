/**
 * AsyncStorage key constants — versioned suffix so a future shape change
 * can be introduced without needing a migration for the old key.
 */
export const STORAGE_KEYS = {
  session: 'asc.session.v1',
  selectedCompanyId: 'asc.selectedCompanyId.v1',
  themePreference: 'asc.themePreference.v1',
  onboardingSeen: 'asc.onboardingSeen.v1',
} as const;
