import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { ToolMeta } from "../../data/tools";
import { FavoriteButton } from "./FavoriteButton";
import { Reveal } from "../ui/Reveal";

interface ToolCardProps {
  tool: ToolMeta;
  index?: number;
}

export function ToolCard({ tool, index = 0 }: ToolCardProps) {
  const Icon = tool.icon;

  return (
    <Reveal delay={(index % 4) * 70} className="h-full">
      <article
        className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[color:var(--accent-border)] hover:shadow-[0_28px_58px_-26px_var(--accent-glow)]"
        style={
          {
            "--accent": tool.accent,
            "--accent-border": `${tool.accent}70`,
            "--accent-glow": `${tool.accent}59`,
          } as React.CSSProperties
        }
      >
        {/* Whole-card click target (stretched link) */}
        <Link
          to={`/tools/${tool.id}`}
          aria-label={`Open ${tool.name}`}
          className="absolute inset-0 z-0 rounded-2xl focus-ring"
        />

        <div className="pointer-events-none relative z-10 flex items-start justify-between">
          <span
            className="grid h-12 w-12 place-items-center rounded-xl transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110"
            style={{
              color: tool.accent,
              backgroundColor: `${tool.accent}1c`,
              boxShadow: `inset 0 0 0 1px ${tool.accent}30`,
            }}
          >
            <Icon size={22} strokeWidth={2.1} />
          </span>
          <FavoriteButton toolId={tool.id} className="pointer-events-auto" />
        </div>

        <div className="pointer-events-none relative z-10 mt-4 flex flex-1 flex-col">
          <h3 className="text-[15.5px] font-bold leading-snug text-heading transition-colors duration-200 group-hover:text-link">
            {tool.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-muted">
            {tool.tagline}
          </p>
          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            <span
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-bold"
              style={{ color: tool.accent, backgroundColor: `${tool.accent}16` }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tool.accent }} />
              {tool.category}
            </span>
            <span className="inline-flex -translate-x-1 items-center gap-0.5 text-[13px] font-bold text-link opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              Open Tool
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
