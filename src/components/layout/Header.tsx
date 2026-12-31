import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Terminal,
  Home,
  LayoutGrid,
  Heart,
  Info,
  Sun,
  Moon,
  Menu,
  X,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { cn } from "../../utils/cn";
import { IconButton } from "../ui/controls";
import { buttonClass } from "../ui/Button";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/tools", label: "All Tools", icon: LayoutGrid, end: false },
  { to: "/favorites", label: "Favorites", icon: Heart, end: false },
  { to: "/about", label: "About", icon: Info, end: false },
] as const;

export function Header() {
  const { theme, toggleTheme, favorites } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close the mobile menu on navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  // Stronger header treatment after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-line bg-header/90 shadow-[0_12px_38px_-20px_rgba(2,6,23,0.65)] backdrop-blur-xl"
            : "border-b border-transparent bg-header/55 backdrop-blur-md",
        )}
      >
        <div className="container-app">
          <div className="flex h-16 items-center justify-between gap-3 lg:h-[72px]">
            {/* Brand */}
            <Link to="/" className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-ring" aria-label="DevToolkit — back to home">
              <span className="relative grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br from-brand-400 via-brand-600 to-accent-600 shadow-[0_10px_22px_-7px_rgba(37,99,235,0.85)] transition-transform duration-300 ease-out group-hover:rotate-3 group-hover:scale-105">
                <Terminal size={18} strokeWidth={2.6} className="text-white" />
                <span className="pointer-events-none absolute inset-0 rounded-[11px] ring-1 ring-inset ring-white/25" />
              </span>
              <span className="text-[17.5px] font-extrabold tracking-[-0.03em] text-heading">
                Dev<span className="gradient-text">Toolkit</span>
              </span>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      "relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13.5px] font-semibold transition-all duration-200 focus-ring",
                      isActive
                        ? "bg-surface-2 text-ink shadow-[inset_0_0_0_1px_var(--line)]"
                        : "text-muted hover:bg-surface-2/70 hover:text-ink",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon
                        size={15}
                        strokeWidth={2.4}
                        className={isActive ? "text-brand-600 dark:text-brand-400" : ""}
                      />
                      {item.label}
                      {item.to === "/favorites" && favorites.length > 0 ? (
                        <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-rose-500/15 px-1.5 text-[10.5px] font-extrabold text-rose-600 dark:text-rose-400">
                          {favorites.length}
                        </span>
                      ) : null}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <IconButton
                label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                onClick={toggleTheme}
              >
                <Sun
                  size={18}
                  className={cn(
                    "absolute transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                    theme === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0",
                  )}
                />
                <Moon
                  size={18}
                  className={cn(
                    "absolute transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                    theme === "light" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0",
                  )}
                />
              </IconButton>

              <Link
                to="/tools"
                className={buttonClass("primary", "md", "hidden md:inline-flex")}
              >
                Open Toolkit
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>

              <IconButton
                label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen((open) => !open)}
                className="md:hidden"
              >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
              </IconButton>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden",
          menuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!menuOpen}
      >
        <div
          className={cn(
            "absolute inset-0 bg-app-deep/70 backdrop-blur-sm transition-opacity duration-300",
            menuOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMenuOpen(false)}
        />
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={cn(
            "absolute inset-x-3 top-[70px] origin-top rounded-2xl border border-line bg-surface p-2.5 shadow-[0_30px_70px_-20px_rgba(2,6,23,0.75)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            menuOpen ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-3 scale-[0.98] opacity-0",
          )}
        >
          {NAV_ITEMS.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              tabIndex={menuOpen ? 0 : -1}
              style={{ transitionDelay: menuOpen ? `${70 + index * 45}ms` : "0ms" }}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-bold transition-all duration-300",
                  menuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0",
                  isActive ? "bg-brand-600/12 text-link" : "text-ink hover:bg-surface-2",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors",
                      isActive ? "bg-brand-600 text-white shadow-[0_8px_18px_-6px_rgba(37,99,235,0.9)]" : "bg-surface-2 text-muted",
                    )}
                  >
                    <item.icon size={17} strokeWidth={2.3} />
                  </span>
                  <span className="flex-1">{item.label}</span>
                  {item.to === "/favorites" && favorites.length > 0 ? (
                    <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-rose-500/15 px-1.5 text-[10.5px] font-extrabold text-rose-600 dark:text-rose-400">
                      {favorites.length}
                    </span>
                  ) : null}
                  <ChevronRight size={16} className="text-faint" />
                </>
              )}
            </NavLink>
          ))}
          <div className="mt-2 border-t border-line p-1.5">
            <Link to="/tools" tabIndex={menuOpen ? 0 : -1} className={buttonClass("primary", "lg", "w-full")}>
              <LayoutGrid size={17} />
              Browse all tools
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
