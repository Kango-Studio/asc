import { useEffect, useState } from 'react';

/**
 * Returns true only once `active` has been true for at least `delayMs`.
 * Used to gate skeleton visibility so a near-instant load never flashes a
 * placeholder for a handful of milliseconds — never adds delay to the
 * underlying fetch itself, only to the UI's decision to show a loading
 * placeholder for it. The moment `active` goes false (data arrived), this
 * flips back to false immediately — no artificial minimum display time.
 */
export function useDelayedFlag(active: boolean, delayMs = 150): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(true), delayMs);
    return () => clearTimeout(timer);
  }, [active, delayMs]);

  return visible;
}
