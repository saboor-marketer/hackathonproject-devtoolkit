import { useEffect, useState } from "react";

/**
 * State synced to window.localStorage with JSON serialization.
 * Falls back gracefully when storage is unavailable (private mode, file://).
 */
export function useLocalStorage<T>(key: string, initialValue: T | (() => T)) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw) as T;
    } catch {
      /* storage unavailable or corrupted — use initial value */
    }
    return typeof initialValue === "function" ? (initialValue as () => T)() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* persistence is best-effort */
    }
  }, [key, value]);

  return [value, setValue] as const;
}
