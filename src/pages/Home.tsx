import { useMemo, useState, type CSSProperties, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ArrowRight,
  Flame,
  Sparkles,
  Gift,
  UserX,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { TOOLS, POPULAR_TOOLS, CATEGORY_FILTERS, type ToolCategory } from "../data/tools";
import { ToolCard } from "../components/tools/ToolCard";
import { Reveal, CountUp } from "../components/ui/Reveal";
import { buttonClass } from "../components/ui/Button";
import { HeroPreview } from "../components/home/HeroPreview";
import { cn } from "../utils/cn";

const BENEFITS = [
  {
    icon: Gift,
    title: "Free to Use",
    description:
      "Every utility is completely free with no hidden limits, trials, or paywalls — for hobbyists, students, and professional teams alike.",
    accent: "#2563EB",
  },
  {
    icon: UserX,
    title: "No Registration Required",
    description:
      "No accounts, emails, or passwords. Open a tool and start working immediately with zero onboarding friction.",
    accent: "#8B5CF6",
  },
  {
    icon: Zap,
    title: "Fast Processing",
    description:
      "Tools run directly in your browser with instant feedback and no server round-trips or waiting queues.",
    accent: "#F59E0B",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-Focused",
    description:
      "Your input never leaves your device. All processing is client-side by design, so sensitive data stays yours.",
    accent: "#10B981",
  },
];

const STATS = [
  { value: 8, suffix: "", label: "Developer utilities" },
  { value: 100, suffix: "%", label: "Client-side processing" },
  { value: 0, suffix: "", label: "Registrations required" },
  { value: 24, suffix: "/7", label: "Available anytime" },
];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ToolCategory>("All");

  const visibleTools = useMemo(
    () => (category === "All" ? TOOLS : TOOLS.filter((tool) => tool.category === category)),
    [category],
  );

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(`/tools?q=${encodeURIComponent(query.trim())}`);
  };

  const scrollToPopular = () => {
    document.getElementById("popular")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* ================================ HERO ================================ */}
      <section className="relative overflow-hidden">
        <div className="container-app relative pb-8 pt-14 text-center sm:pt-20 lg:pb-12 lg:pt-24">
          <Reveal>
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface/70 py-1.5 pl-2 pr-4 text-[11.5px] font-bold text-muted shadow-sm backdrop-blur sm:text-[12px]">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-brand-600 to-accent-600 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                <Sparkles size={10.5} strokeWidth={2.6} />
                New
              </span>
              <span className="truncate">8 developer utilities · Free forever · No sign-up</span>
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mx-auto mt-6 max-w-4xl text-balance text-[38px] font-black leading-[1.06] tracking-[-0.035em] text-heading sm:text-6xl lg:text-[72px]">
              Your Developer Workflow,
              <span className="gradient-text mt-1 block sm:mt-2">Simplified.</span>
            </h1>
          </Reveal>

          <Reveal delay={170}>
            <p className="mx-auto mt-6 max-w-2xl text-balance text-[15.5px] leading-[1.75] text-muted sm:text-[17.5px]">
              Powerful developer utilities, all in one place. Format, convert, generate, and optimize
              without switching between multiple tools.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <form onSubmit={submitSearch} className="relative mx-auto mt-9 max-w-2xl" role="search">
              <Search
                size={19}
                className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-faint"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                aria-label="Search developer tools"
                placeholder="Search 8 tools… e.g. JSON, QR, Base64"
                className="h-[58px] w-full rounded-2xl border border-line-strong bg-surface/85 pl-[52px] pr-[104px] text-[15px] font-medium text-ink shadow-[0_24px_60px_-24px_rgba(2,6,23,0.65)] outline-none backdrop-blur transition-all duration-200 placeholder:text-faint focus:border-brand-500/60 focus:ring-4 focus:ring-brand-500/15 sm:h-[64px] sm:pr-[152px]"
              />
              <button
                type="submit"
                className={cn(
                  buttonClass("primary", "md"),
                  "absolute right-2 top-1/2 h-11 -translate-y-1/2 px-4 sm:h-12 sm:px-5",
                )}
              >
                <Search size={16} strokeWidth={2.5} className="sm:hidden" />
                <span className="hidden sm:inline">Search Tools</span>
              </button>
            </form>
          </Reveal>

          <Reveal delay={310}>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate("/tools")}
                className={buttonClass("primary", "lg", "w-full sm:w-auto")}
              >
                Explore All Tools
                <ArrowRight size={17} strokeWidth={2.6} />
              </button>
              <button
                type="button"
                onClick={scrollToPopular}
                className={buttonClass("secondary", "lg", "w-full sm:w-auto")}
              >
                <Flame size={17} className="text-orange-500" strokeWidth={2.4} />
                Discover Popular Tools
              </button>
            </div>
          </Reveal>

          <Reveal delay={360}>
            <HeroPreview />
          </Reveal>

          <Reveal delay={120}>
            <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="card-surface rounded-2xl px-4 py-5 text-center transition-transform duration-300 hover:-translate-y-1"
                >
                  <dd className="text-[26px] font-black tracking-tight text-heading sm:text-[32px]">
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </dd>
                  <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.09em] text-muted sm:text-[12px]">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ============================== POPULAR ============================== */}
      <section id="popular" className="scroll-mt-24 py-14 lg:py-20">
        <div className="container-app">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.24em] text-orange-500">
                  <Flame size={14} strokeWidth={2.5} />
                  Popular now
                </p>
                <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-heading sm:text-4xl">
                  Most-used developer tools
                </h2>
                <p className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-muted">
                  Jump straight into the utilities developers reach for every single day.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/tools")}
                className="group inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13.5px] font-bold text-link transition-all duration-200 hover:gap-2.5 focus-ring"
              >
                View all {TOOLS.length} tools
                <ArrowRight size={15} strokeWidth={2.6} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {POPULAR_TOOLS.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================== ALL TOOLS ============================== */}
      <section id="all-tools" className="scroll-mt-24 py-14 lg:py-20">
        <div className="container-app">
          <Reveal>
            <div className="mb-7 text-center">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-brand-600 dark:text-brand-400">
                The complete toolkit
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-heading sm:text-4xl">
                All Developer Tools
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-muted">
                Eight focused utilities with one consistent workspace. Filter by category to find exactly
                what you need.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div
              className="mb-9 flex flex-wrap justify-center gap-2"
              role="tablist"
              aria-label="Filter tools by category"
            >
              {CATEGORY_FILTERS.map((filter) => {
                const active = category === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(filter)}
                    className={cn(
                      "h-10 rounded-full border px-5 text-[13.5px] font-bold transition-all duration-200 focus-ring active:scale-95",
                      active
                        ? "border-transparent bg-gradient-to-r from-brand-600 to-accent-600 text-white shadow-[0_12px_26px_-10px_rgba(37,99,235,0.9)]"
                        : "border-line bg-surface text-muted hover:-translate-y-0.5 hover:border-line-strong hover:text-ink",
                    )}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div key={category} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleTools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================ WHY ================================ */}
      <section className="py-14 lg:py-20">
        <div className="container-app">
          <Reveal>
            <div className="mb-11 text-center">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-accent-600 dark:text-accent-300">
                Why DevToolkit?
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-heading sm:text-4xl">
                Built for speed, privacy &amp; simplicity
              </h2>
              <p className="mx-auto mt-2.5 max-w-2xl text-[14.5px] leading-relaxed text-muted">
                No accounts. No waiting rooms. No tracking. Just fast, reliable utilities that respect
                your workflow and your data.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title} delay={index * 90} className="h-full">
                  <div
                    className="group h-full rounded-2xl border border-line bg-surface p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[color:var(--accent-border)] hover:shadow-[0_28px_58px_-28px_var(--accent-glow)]"
                    style={
                      {
                        "--accent": benefit.accent,
                        "--accent-border": `${benefit.accent}66`,
                        "--accent-glow": `${benefit.accent}55`,
                      } as CSSProperties
                    }
                  >
                    <span
                      className="grid h-12 w-12 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110"
                      style={{
                        color: benefit.accent,
                        backgroundColor: `${benefit.accent}1a`,
                        boxShadow: `inset 0 0 0 1px ${benefit.accent}30`,
                      }}
                    >
                      <Icon size={22} strokeWidth={2.1} />
                    </span>
                    <h3 className="mt-5 text-[16.5px] font-extrabold text-heading">{benefit.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-[1.72] text-muted">{benefit.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* CTA band */}
          <Reveal delay={150}>
            <div className="relative mt-14 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600 px-6 py-12 text-center shadow-[0_44px_90px_-42px_rgba(37,99,235,0.95)] sm:px-12 lg:py-16">
              <div
                aria-hidden
                className="bg-app-grid absolute inset-0 opacity-40"
                style={{ maskImage: "radial-gradient(ellipse at center, black 25%, transparent 72%)" }}
              />
              <div aria-hidden className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
              <div aria-hidden className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-accent-400/30 blur-3xl" />
              <div className="relative">
                <h2 className="mx-auto max-w-2xl text-balance text-2xl font-black tracking-tight text-white sm:text-4xl">
                  One toolkit. Every developer&apos;s need.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-balance text-[14.5px] leading-relaxed text-blue-100/90 sm:text-[16px]">
                  Open a tool and get results in seconds — no installs, no sign-ups, and no data leaving
                  your browser.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => navigate("/tools")}
                    className={buttonClass("white", "lg", "w-full sm:w-auto")}
                  >
                    Explore All Tools
                    <ArrowRight size={17} strokeWidth={2.7} />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/about")}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-[15px] font-bold text-white backdrop-blur transition-all duration-200 hover:bg-white/20 focus-ring active:scale-[0.98] sm:w-auto"
                  >
                    About DevToolkit
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
