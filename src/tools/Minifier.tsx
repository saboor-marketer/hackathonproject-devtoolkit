import { useMemo, useState } from "react";
import {
  FileCode2,
  Palette,
  Braces,
  Sparkles,
  Trash2,
  Download,
  Minimize2,
  TrendingDown,
  HardDrive,
  Percent,
  Info,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Panel, PanelHeader, PanelBody } from "../components/ui/Panel";
import { CodeEditor } from "../components/ui/CodeEditor";
import { CodeOutput } from "../components/ui/CodeOutput";
import { CopyButton } from "../components/ui/CopyButton";
import { SegmentedControl } from "../components/ui/controls";
import { useApp } from "../context/AppContext";
import { downloadText } from "../utils/download";
import {
  MINIFIER_SAMPLES,
  MINIFIER_FILE_EXTENSION,
  minifySource,
  formatByteSize,
  type MinifierLanguage,
} from "./minifiers";

const LANGUAGE_OPTIONS = [
  { value: "html" as const, label: "HTML", icon: FileCode2 },
  { value: "css" as const, label: "CSS", icon: Palette },
  { value: "javascript" as const, label: "JavaScript", icon: Braces },
];

export default function Minifier() {
  const { notify } = useApp();
  const [language, setLanguage] = useState<MinifierLanguage>("javascript");
  const [sources, setSources] = useState<Record<MinifierLanguage, string>>({
    html: MINIFIER_SAMPLES.html,
    css: MINIFIER_SAMPLES.css,
    javascript: MINIFIER_SAMPLES.javascript,
  });

  const input = sources[language];

  const output = useMemo(() => {
    if (!input.trim()) return "";
    try {
      return minifySource(language, input);
    } catch {
      return input;
    }
  }, [input, language]);

  const stats = useMemo(() => {
    const original = new TextEncoder().encode(input).length;
    const minified = new TextEncoder().encode(output).length;
    const saved = original - minified;
    const reduction = original > 0 ? Math.max(0, Math.round((saved / original) * 100)) : 0;
    return { original, minified, saved, reduction };
  }, [input, output]);

  const updateInput = (value: string) => {
    setSources((current) => ({ ...current, [language]: value }));
  };

  const statCards = [
    { label: "Original size", value: formatByteSize(stats.original), icon: HardDrive, tone: "text-muted bg-surface-2" },
    { label: "Minified size", value: formatByteSize(stats.minified), icon: Minimize2, tone: "text-brand-600 dark:text-brand-400 bg-brand-500/12" },
    {
      label: "Bytes saved",
      value: stats.saved > 0 ? formatByteSize(stats.saved) : "0 B",
      icon: TrendingDown,
      tone: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/12",
    },
    { label: "Reduction", value: `${stats.reduction}%`, icon: Percent, tone: "text-accent-600 dark:text-accent-300 bg-accent-500/12" },
  ];

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2.5">
        <SegmentedControl<MinifierLanguage>
          ariaLabel="Minifier language"
          value={language}
          onChange={setLanguage}
          options={LANGUAGE_OPTIONS}
        />
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              updateInput(MINIFIER_SAMPLES[language]);
              notify("Sample code loaded", "info");
            }}
          >
            <Sparkles size={15} />
            Sample
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => updateInput("")}
          >
            <Trash2 size={15} />
            Clear
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="card-surface flex items-center gap-3 rounded-2xl px-4 py-3.5">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${card.tone}`}>
              <card.icon size={18} strokeWidth={2.3} />
            </span>
            <div className="min-w-0">
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.13em] text-faint">{card.label}</p>
              <p className="mt-0.5 truncate font-mono text-[16px] font-extrabold tabular-nums text-heading">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel>
          <PanelHeader title={`Original ${language.toUpperCase()} code`} icon={FileCode2} />
          <PanelBody>
            <CodeEditor
              value={input}
              onValueChange={updateInput}
              minHeight={380}
              placeholder={`Paste your ${language.toUpperCase()} here to minify it…`}
            />
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader
            title="Minified output"
            icon={Minimize2}
            actions={
              <>
                <CopyButton text={output} />
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    if (!output) {
                      notify("Nothing to download yet", "info");
                      return;
                    }
                    downloadText(
                      `devtoolkit-minified.${MINIFIER_FILE_EXTENSION[language]}`,
                      output,
                      language === "html" ? "text/html" : language === "css" ? "text/css" : "application/javascript",
                    );
                    notify("Minified file downloaded");
                  }}
                >
                  <Download size={15} />
                  <span className="hidden sm:inline">Download</span>
                </Button>
              </>
            }
          />
          <PanelBody>
            <CodeOutput
              code={output}
              language="text"
              minHeight={380}
              placeholder="The compressed result appears here instantly as you type."
            />
          </PanelBody>
        </Panel>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface/70 px-5 py-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500/12 text-brand-600 dark:text-brand-400">
          <Info size={17} />
        </span>
        <p className="text-[13px] leading-relaxed text-muted">
          <span className="font-bold text-ink">Safe, instant, client-side compression.</span> This lightweight
          minifier strips comments, collapses whitespace, and tightens punctuation while preserving valid
          syntax — newlines become spaces rather than being removed between words, so JavaScript without
          semicolons stays correct. All processing happens in your browser; a parser-grade optimization engine
          can be plugged into the dedicated <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-link">minifiers.ts</code> module later.
        </p>
      </div>
    </div>
  );
}
