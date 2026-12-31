import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X, SearchX, LayoutGrid } from "lucide-react";
import { CATEGORY_FILTERS, TOOLS, searchTools, type ToolCategory } from "../data/tools";
import { ToolCard } from "../components/tools/ToolCard";
import { Reveal } from "../components/ui/Reveal";
import { buttonClass } from "../components/ui/Button";
import { cn } from "../utils/cn";

type CategoryFilter = "All" | ToolCategory;

export default function ToolsDirectory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const urlCategory = (searchParams.get("category") as CategoryFilter | null) ?? "All";

  const [query, setQuery] = useState(urlQuery);
  const [category, setCategory] = useState<CategoryFilter>(
    CATEGORY_FILTERS.includes(urlCategory) ? urlCategory : "All",
  );

  // Respond when navigation changes the query string (footer category links, hero search)
  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setCategory(CATEGORY_FILTERS.includes(urlCategory) ? urlCategory : "All");
  }, [urlCategory]);

  const results = useMemo(() => searchTools(query, category), [query, category]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: TOOLS.length };
    for (const tool of TOOLS) {
      counts[tool.category] = (counts[tool.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const syncUrl = (nextQuery: string, nextCategory: CategoryFilter) => {
    const params: Record<string, string> = {};
    if (nextQuery.trim()) params.q = nextQuery.trim();
    if (nextCategory !== "All") params.category = nextCategory;
    setSearchParams(params, { replace: true });
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="container-app py-10 lg:py-14">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.24em] text-brand-600 dark:text-brand-400">
            <LayoutGrid size={14} />
            Tool Directory
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-[-0.03em] text-heading sm:text-[44px] sm:leading-[1.1]">
            Every tool you need to <span className="gradient-text">ship faster</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance text-[15px] leading-[1.75] text-muted">
            Search the complete DevToolkit collection or browse by category. Every utility runs entirely
            in your browser.
          </p>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="relative mx-auto mt-8 max-w-2xl">
          <Search
            size={19}
            className="pointer-events-none absolute left-[18px] top-1/2 -translate-y-1/2 text-faint"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              const next = event.target.value;
              setQuery(next);
              syncUrl(next, category);
            }}
            aria-label="Search all developer tools"
            placeholder="Search tools — try “json”, “encode”, “uuid” or “qr”…"
            className="h-[54px] w-full rounded-2xl border border-line-strong bg-surface pl-[50px] pr-12 text-[15px] font-medium text-ink shadow-[var(--shadow-card)] outline-none transition-all duration-200 placeholder:text-faint focus:border-brand-500/60 focus:ring-4 focus:ring-brand-500/15"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                syncUrl("", category);
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-faint transition-colors hover:bg-surface-2 hover:text-ink focus-ring"
            >
              <X size={16} />
            </button>
          ) : null}
        </div>
      </Reveal>

      <Reveal delay={180}>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Filter tools by category">
          {CATEGORY_FILTERS.map((filter) => {
            const active = category === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(filter);
                  syncUrl(query, filter);
                }}
                className={cn(
                  "inline-flex h-10 items-center rounded-full border px-5 text-[13.5px] font-bold transition-all duration-200 focus-ring active:scale-95",
                  active
                    ? "border-transparent bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-[0_12px_26px_-10px_rgba(37,99,235,0.9)]"
                    : "border-line bg-surface text-muted hover:-translate-y-0.5 hover:border-line-strong hover:text-ink",
                )}
              >
                {filter}
                <span
                  className={cn(
                    "ml-1.5 rounded-full px-1.5 py-0.5 text-[10.5px] font-extrabold tabular-nums",
                    active ? "bg-white/20 text-white" : "bg-surface-2 text-faint",
                  )}
                >
                  {categoryCounts[filter]}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="mt-9 flex items-center justify-between">
        <p className="text-[13px] font-bold text-faint" aria-live="polite">
          Showing <span className="text-link">{results.length}</span> of {TOOLS.length} tools
          {category !== "All" ? (
            <>
              {" "}
              in <span className="text-ink">{category}</span>
            </>
          ) : null}
          {query.trim() ? (
            <>
              {" "}
              matching <span className="text-ink">“{query.trim()}”</span>
            </>
          ) : null}
        </p>
        {(query || category !== "All") && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-[12.5px] font-bold text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-ring"
          >
            <X size={14} />
            Reset filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div key={`${category}-${query}`} className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((tool, index) => (
            <ToolCard key={tool.id} tool={tool} index={index} />
          ))}
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-dashed border-line-strong bg-surface/60 px-8 py-16 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-surface-2 text-faint">
            <SearchX size={28} />
          </span>
          <h2 className="mt-6 text-xl font-extrabold text-heading">No tools match your filters</h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
            Try a different keyword or clear the category filter to see the complete collection.
          </p>
          <button type="button" onClick={resetFilters} className={buttonClass("primary", "lg", "mt-7")}>
            <LayoutGrid size={17} />
            Show all tools
          </button>
        </div>
      )}
    </div>
  );
}
