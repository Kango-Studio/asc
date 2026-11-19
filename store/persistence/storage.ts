import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Thin AsyncStorage wrapper — the only place in the app that talks to
 * device storage directly. Every read/write is best-effort: a storage
 * failure must never throw into a caller (appInitialization treats it as
 * "nothing persisted" and falls back to a safe default), since losing a
 * persisted preference is recoverable but crashing boot is not.
 */
export async function getItem<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw === null ? null : (JSON.parse(raw) as T);
  } catch {
    return null;
  }
}

export async function setItem<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Best-effort — the in-memory value the caller already holds remains
    // correct for the rest of this session even if the write failed.
  }
}

export async function removeItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    // Best-effort, same rationale as setItem.
  }
}
