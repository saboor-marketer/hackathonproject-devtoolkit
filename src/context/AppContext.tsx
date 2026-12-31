import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { cn } from "../utils/cn";

export type Theme = "dark" | "light";
type ToastType = "success" | "error" | "info";

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => boolean;
  isFavorite: (id: string) => boolean;
  notify: (message: string, type?: ToastType) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const TOAST_ICON = {
  success: CheckCircle2,
  error: AlertTriangle,
  info: Info,
} as const;

const TOAST_STYLE: Record<ToastType, string> = {
  success: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
  error: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
  info: "bg-brand-500/12 text-brand-600 dark:text-brand-400",
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>("devtoolkit:theme", "dark");
  const [favorites, setFavorites] = useLocalStorage<string[]>("devtoolkit:favorites", []);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", theme === "dark" ? "#101827" : "#f3f6fc");
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, [setTheme]);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const toggleFavorite = useCallback(
    (id: string) => {
      const added = !favorites.includes(id);
      setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
      return added;
    },
    [favorites, setFavorites],
  );

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, type: ToastType = "success") => {
      const id = Date.now() + Math.random();
      setToasts((current) => [...current.slice(-2), { id, message, type }]);
      window.setTimeout(() => dismissToast(id), 2800);
    },
    [dismissToast],
  );

  const value = useMemo<AppContextValue>(
    () => ({ theme, toggleTheme, favorites, toggleFavorite, isFavorite, notify }),
    [theme, toggleTheme, favorites, toggleFavorite, isFavorite, notify],
  );

  return (
    <AppContext.Provider value={value}>
      {children}

      {/* Notification viewport */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[120] flex flex-col items-center gap-2.5 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:items-end sm:px-6"
      >
        {toasts.map((toast) => {
          const Icon = TOAST_ICON[toast.type];
          return (
            <div
              key={toast.id}
              role="status"
              className="pointer-events-auto flex w-full max-w-sm animate-toast-in items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 shadow-[0_24px_60px_-18px_rgba(2,6,23,0.55)]"
            >
              <span className={cn("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full", TOAST_STYLE[toast.type])}>
                <Icon size={15} strokeWidth={2.4} />
              </span>
              <p className="flex-1 pt-0.5 text-[13.5px] font-medium leading-snug text-ink">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="-mr-1 rounded-md p-1 text-faint transition-colors hover:bg-surface-2 hover:text-ink focus-ring"
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
