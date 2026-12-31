import { Link } from "react-router-dom";
import { Heart, Sparkles, ArrowLeft, ShieldCheck } from "lucide-react";
import { useApp } from "../context/AppContext";
import { getTool, type ToolMeta } from "../data/tools";
import { ToolCard } from "../components/tools/ToolCard";
import { Reveal } from "../components/ui/Reveal";
import { buttonClass } from "../components/ui/Button";

export default function Favorites() {
  const { favorites } = useApp();
  const tools = favorites
    .map((id) => getTool(id))
    .filter((tool): tool is ToolMeta => Boolean(tool));

  return (
    <div className="container-app py-10 lg:py-14">
      <Reveal>
        <div className="flex flex-wrap items-center gap-5">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-rose-500/12 text-rose-500 shadow-[inset_0_0_0_1px_rgba(244,63,94,0.28)]">
            <Heart size={26} strokeWidth={2.2} className="fill-current" />
          </span>
          <div className="min-w-0">
            <h1 className="text-3xl font-black tracking-[-0.03em] text-heading sm:text-4xl">
              Your Favorites
            </h1>
            <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[14px] text-muted sm:text-[14.5px]">
              Tools you&apos;ve pinned for instant access.
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck size={14} />
                Stored only in this browser
              </span>
            </p>
          </div>
        </div>
      </Reveal>

      {tools.length === 0 ? (
        <Reveal delay={120}>
          <div className="mx-auto mt-14 max-w-xl rounded-3xl border border-dashed border-line-strong bg-surface/60 px-8 py-16 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-surface-2 text-faint">
              <Heart size={28} />
            </span>
            <h2 className="mt-6 text-xl font-extrabold text-heading">No favorites yet</h2>
            <p className="mx-auto mt-2.5 max-w-sm text-[14px] leading-[1.7] text-muted">
              Tap the heart icon on any tool card or workspace and it will appear here for one-click
              launch next time.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
              <Link to="/tools" className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
                <Sparkles size={17} />
                Explore Tools
              </Link>
              <Link to="/" className={buttonClass("secondary", "lg", "w-full sm:w-auto")}>
                <ArrowLeft size={17} />
                Back Home
              </Link>
            </div>
          </div>
        </Reveal>
      ) : (
        <>
          <Reveal delay={80}>
            <p className="mt-9 text-[12.5px] font-extrabold uppercase tracking-[0.16em] text-faint">
              {tools.length} saved tool{tools.length === 1 ? "" : "s"}
            </p>
          </Reveal>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
