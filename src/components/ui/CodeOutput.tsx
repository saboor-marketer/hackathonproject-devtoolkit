import { useMemo, type ReactNode } from "react";
import { Terminal } from "lucide-react";
import { cn } from "../../utils/cn";

const JSON_TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;

/** Lightweight, React-safe JSON syntax highlighter. */
export function highlightJson(json: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  JSON_TOKEN.lastIndex = 0;

  while ((match = JSON_TOKEN.exec(json)) !== null) {
    if (match.index > lastIndex) nodes.push(json.slice(lastIndex, match.index));

    if (match[1] !== undefined) {
      const isKey = match[2] !== undefined;
      nodes.push(
        <span key={`s-${key++}`} className={isKey ? "text-[#93c5fd]" : "text-[#86efac]"}>
          {match[1]}
        </span>,
      );
      if (match[2]) {
        nodes.push(
          <span key={`p-${key++}`} className="text-slate-400">
            {match[2]}
          </span>,
        );
      }
    } else if (match[3] !== undefined) {
      nodes.push(
        <span key={`k-${key++}`} className="text-[#c4b5fd]">
          {match[0]}
        </span>,
      );
    } else {
      nodes.push(
        <span key={`n-${key++}`} className="text-[#fbbf24]">
          {match[0]}
        </span>,
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < json.length) nodes.push(json.slice(lastIndex));
  return nodes;
}

interface CodeOutputProps {
  code: string;
  language?: "json" | "text";
  placeholder?: string;
  minHeight?: number;
  maxHeight?: number;
  className?: string;
}

export function CodeOutput({
  code,
  language = "text",
  placeholder = "Results will appear here…",
  minHeight = 320,
  maxHeight = 560,
  className,
}: CodeOutputProps) {
  const content = useMemo(
    () => (language === "json" && code ? highlightJson(code) : code),
    [code, language],
  );

  return (
    <div
      className={cn(
        "code-surface relative overflow-auto rounded-xl border border-white/10 px-4 py-3.5 font-mono text-[12.5px] leading-[1.75]",
        className,
      )}
      style={{ minHeight, maxHeight }}
    >
      {code ? (
        <pre className="whitespace-pre-wrap break-words text-slate-200">{content}</pre>
      ) : (
        <div className="flex min-h-[220px] h-full flex-col items-center justify-center gap-3 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-dashed border-white/15 text-slate-600">
            <Terminal size={20} />
          </span>
          <p className="max-w-[250px] text-[13px] leading-relaxed text-slate-600">{placeholder}</p>
        </div>
      )}
    </div>
  );
}
