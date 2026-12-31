import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home, LayoutGrid, Flame, ShieldCheck, ArrowRight } from "lucide-react";
import { TOOLS, type ToolMeta } from "../../data/tools";
import { FavoriteButton } from "./FavoriteButton";
import { ToolCard } from "./ToolCard";
import { Reveal } from "../ui/Reveal";

function Breadcrumb({ tool }: { tool: ToolMeta }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1 text-[12.5px] font-semibold text-faint"
    >
      <Link to="/" className="inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 transition-colors hover:text-link focus-ring">
        <Home size={13} />
        Home
      </Link>
      <ChevronRight size={13} className="text-faint/60" />
      <Link to="/tools" className="inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 transition-colors hover:text-link focus-ring">
        <LayoutGrid size={13} />
        All Tools
      </Link>
      <ChevronRight size={13} className="text-faint/60" />
      <span className="max-w-[60vw] truncate px-1 py-0.5 font-bold text-muted" aria-current="page">
        {tool.name}
      </span>
    </nav>
  );
}

interface ToolShellProps {
  tool: ToolMeta;
  children: ReactNode;
}

export function ToolShell({ tool, children }: ToolShellProps) {
  const Icon = tool.icon;
  const sameCategory = TOOLS.filter((item) => item.category === tool.category && item.id !== tool.id);
  const others = TOOLS.filter((item) => item.category !== tool.category && item.id !== tool.id);
  const relatedTools = [...sameCategory, ...others].slice(0, 3);

  return (
    <div className="container-app py-7 sm:py-9 lg:py-10">
      <Reveal>
        <Breadcrumb tool={tool} />

        <header className="mt-6 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <span
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl sm:h-16 sm:w-16"
              style={{
                color: tool.accent,
                background: `linear-gradient(145deg, ${tool.accent}2b, ${tool.accent}0d)`,
                boxShadow: `inset 0 0 0 1px ${tool.accent}3d, 0 18px 40px -20px ${tool.accent}8c`,
              }}
            >
              <Icon size={28} strokeWidth={2.1} />
            </span>
            <div className="min-w-0">
              <h1 className="text-[21px] font-extrabold leading-[1.15] tracking-[-0.025em] text-heading sm:text-[27px] lg:text-[32px]">
                {tool.name}
              </h1>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em]"
                  style={{
                    color: tool.accent,
                    backgroundColor: `${tool.accent}16`,
                    boxShadow: `inset 0 0 0 1px ${tool.accent}30`,
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tool.accent }} />
                  {tool.category}
                </span>
                {tool.popular ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand-600/15 to-accent-500/15 px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-link shadow-[inset_0_0_0_1px_var(--line)]">
                    <Flame size={11} strokeWidth={2.6} />
                    Popular
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-muted shadow-[inset_0_0_0_1px_var(--line)]">
                  <ShieldCheck size={12} strokeWidth={2.5} className="text-emerald-500" />
                  Runs locally
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">
                {tool.description}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 pl-[4.5rem] xl:pl-0">
            <FavoriteButton toolId={tool.id} withLabel />
          </div>
        </header>
      </Reveal>

      <div className="mt-7 lg:mt-9">{children}</div>

      {relatedTools.length > 0 ? (
        <section className="mt-16 lg:mt-24" aria-label="Related tools">
          <Reveal>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-brand-600 dark:text-brand-400">
                  Keep exploring
                </p>
                <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-heading sm:text-2xl">
                  Related Developer Tools
                </h2>
              </div>
              <Link
                to="/tools"
                className="hidden items-center gap-1.5 rounded-lg text-[13.5px] font-bold text-link transition-all duration-200 hover:gap-2.5 focus-ring sm:inline-flex"
              >
                View all tools
                <ArrowRight size={15} strokeWidth={2.5} />
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
