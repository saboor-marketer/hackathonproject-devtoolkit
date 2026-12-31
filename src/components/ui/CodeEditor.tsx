import { useRef, type TextareaHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

interface CodeEditorProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  value: string;
  onValueChange?: (value: string) => void;
  showLineNumbers?: boolean;
  minHeight?: number;
}

/** Mono code input with synchronized line-number gutter. */
export function CodeEditor({
  value,
  onValueChange,
  showLineNumbers = true,
  minHeight = 320,
  className,
  ...rest
}: CodeEditorProps) {
  const gutterRef = useRef<HTMLDivElement>(null);
  const lineCount = value.split("\n").length;

  return (
    <div
      className={cn(
        "code-surface relative flex overflow-hidden rounded-xl border border-white/10 transition-all duration-200 focus-within:border-brand-500/60 focus-within:ring-4 focus-within:ring-brand-500/15",
        className,
      )}
    >
      {showLineNumbers ? (
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="hidden w-12 shrink-0 select-none overflow-hidden border-r border-white/[0.07] bg-white/[0.025] py-3.5 sm:block"
        >
          <div className="px-2.5 text-right font-mono text-[12.5px] leading-[1.75] text-slate-600">
            {Array.from({ length: lineCount }, (_, index) => (
              <div key={index}>{index + 1}</div>
            ))}
          </div>
        </div>
      ) : null}
      <textarea
        value={value}
        onChange={(event) => onValueChange?.(event.target.value)}
        onScroll={(event) => {
          if (gutterRef.current) gutterRef.current.scrollTop = event.currentTarget.scrollTop;
        }}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        wrap="off"
        aria-label={(rest["aria-label"] as string | undefined) ?? "Code editor"}
        className="w-full flex-1 resize-y overflow-auto whitespace-pre bg-transparent px-4 py-3.5 font-mono text-[12.5px] leading-[1.75] text-slate-200 outline-none placeholder:text-slate-600"
        style={{ minHeight }}
        {...rest}
      />
    </div>
  );
}
