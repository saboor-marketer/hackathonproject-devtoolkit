import { Link } from "react-router-dom";
import { Terminal, Heart, ShieldCheck, ArrowUpRight } from "lucide-react";
import { TOOLS, POPULAR_TOOLS, CATEGORY_FILTERS } from "../../data/tools";

const PRODUCT_LINKS = [
  { to: "/", label: "Home" },
  { to: "/tools", label: "All Tools" },
  { to: "/favorites", label: "Favorites" },
  { to: "/about", label: "About DevToolkit" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const categories = CATEGORY_FILTERS.filter((category) => category !== "All");

  return (
    <footer className="relative mt-20 border-t border-line bg-app-deep/45 lg:mt-28">
      <div className="container-app py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link to="/" className="group inline-flex items-center gap-2.5 rounded-xl focus-ring" aria-label="DevToolkit home">
              <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br from-brand-400 via-brand-600 to-accent-600 shadow-[0_10px_22px_-7px_rgba(37,99,235,0.85)] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                <Terminal size={18} strokeWidth={2.6} className="text-white" />
              </span>
              <span className="text-[17.5px] font-extrabold tracking-[-0.03em] text-heading">
                Dev<span className="gradient-text">Toolkit</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[13.5px] leading-[1.75] text-muted">
              An all-in-one developer utility platform. Format, convert, generate, and optimize
              with eight essential tools that run instantly and privately — right in your browser.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["100% Client-side", "No registration", "Free forever"].map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11.5px] font-bold text-muted"
                >
                  <ShieldCheck size={13} strokeWidth={2.5} className="text-emerald-500" />
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Product */}
          <nav className="lg:col-span-2" aria-label="Footer product navigation">
            <h4 className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-faint">Product</h4>
            <ul className="mt-4 space-y-1">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.to + link.label}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 rounded-lg py-1.5 text-[13.5px] font-medium text-muted transition-all duration-200 hover:translate-x-0.5 hover:text-link focus-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Popular tools */}
          <nav className="lg:col-span-3" aria-label="Footer popular tools">
            <h4 className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-faint">Popular Tools</h4>
            <ul className="mt-4 space-y-1">
              {POPULAR_TOOLS.map((tool) => (
                <li key={tool.id}>
                  <Link
                    to={`/tools/${tool.id}`}
                    className="group inline-flex items-center gap-1.5 rounded-lg py-1.5 text-[13.5px] font-medium text-muted transition-all duration-200 hover:text-link focus-ring"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full transition-transform duration-200 group-hover:scale-150"
                      style={{ backgroundColor: tool.accent }}
                    />
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">{tool.name}</span>
                    <ArrowUpRight size={12} className="opacity-0 transition-all duration-200 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav className="lg:col-span-2" aria-label="Footer tool categories">
            <h4 className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-faint">Categories</h4>
            <ul className="mt-4 space-y-1">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    to={`/tools?category=${encodeURIComponent(category)}`}
                    className="inline-flex items-center rounded-lg py-1.5 text-[13.5px] font-medium text-muted transition-all duration-200 hover:translate-x-0.5 hover:text-link focus-ring"
                  >
                    {category}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1 rounded-lg py-1.5 text-[13.5px] font-bold text-link transition-all duration-200 hover:gap-1.5 focus-ring"
                >
                  All {TOOLS.length} tools
                  <ArrowUpRight size={13} strokeWidth={2.5} />
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[12.5px] font-medium text-faint">
            © {year} DevToolkit. One Toolkit. Every Developer&apos;s Need.
          </p>
          <p className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-faint">
            Crafted with
            <Heart size={13} className="animate-pulse-soft fill-rose-500 text-rose-500" />
            for developers · React, Vite &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
