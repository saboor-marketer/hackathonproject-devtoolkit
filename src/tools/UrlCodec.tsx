import { useMemo, useState } from "react";
import {
  Percent,
  Link2,
  ArrowRightLeft,
  Trash2,
  Sparkles,
  ListTree,
  AlertTriangle,
  Table2,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Panel, PanelHeader, PanelBody } from "../components/ui/Panel";
import { CodeEditor } from "../components/ui/CodeEditor";
import { CodeOutput } from "../components/ui/CodeOutput";
import { CopyButton } from "../components/ui/CopyButton";
import { SegmentedControl, Toggle } from "../components/ui/controls";
import { useApp } from "../context/AppContext";

type Mode = "encode" | "decode";

const SAMPLES: Record<Mode, string> = {
  encode:
    "https://devtoolkit.app/search?q=hello world&category=developer tools&lang=en&ref=newsletter",
  decode:
    "https%3A%2F%2Fdevtoolkit.app%2Fsearch%3Fq%3Dhello%20world%26category%3Ddeveloper%20tools%26lang%3Den%26ref%3Dnewsletter",
};

interface QueryParam {
  key: string;
  value: string;
}

export default function UrlCodec() {
  const { notify } = useApp();
  const [mode, setMode] = useState<Mode>("encode");
  const [input, setInput] = useState(SAMPLES.encode);
  const [plusAsSpace, setPlusAsSpace] = useState(false);

  const result = useMemo<{ output: string; error: string | null }>(() => {
    if (!input) return { output: "", error: null };
    try {
      if (mode === "encode") {
        return { output: encodeURIComponent(input), error: null };
      }
      const normalized = plusAsSpace ? input.replace(/\+/g, " ") : input;
      return { output: decodeURIComponent(normalized), error: null };
    } catch {
      return {
        output: "",
        error:
          "Malformed percent-encoding detected. Look for incomplete escapes such as “%2” or invalid sequences such as “%ZZ”.",
      };
    }
  }, [input, mode, plusAsSpace]);

  const params = useMemo<QueryParam[]>(() => {
    const source = mode === "decode" ? result.output : input;
    if (!source) return [];
    const queryIndex = source.indexOf("?");
    let query = "";
    if (queryIndex >= 0) {
      query = source.slice(queryIndex + 1);
    } else if (source.includes("=") && !source.includes("://")) {
      query = source;
    }
    if (!query) return [];
    try {
      return Array.from(new URLSearchParams(query).entries()).map(([key, value]) => ({ key, value }));
    } catch {
      return [];
    }
  }, [result.output, mode, input]);

  const switchMode = (next: Mode) => {
    setMode(next);
    setInput(next === "encode" ? SAMPLES.encode : SAMPLES.decode);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2.5">
        <SegmentedControl<Mode>
          ariaLabel="Encoding mode"
          value={mode}
          onChange={switchMode}
          options={[
            { value: "encode", label: "Encode", icon: Percent },
            { value: "decode", label: "Decode", icon: Link2 },
          ]}
        />

        {mode === "decode" ? (
          <div className="min-w-[220px] flex-1 sm:max-w-[260px]">
            <Toggle
              id="url-plus-space"
              label="Treat “+” as spaces"
              checked={plusAsSpace}
              onChange={setPlusAsSpace}
            />
          </div>
        ) : null}

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              if (!result.output) {
                notify("Nothing to swap yet", "info");
                return;
              }
              const nextMode: Mode = mode === "encode" ? "decode" : "encode";
              setInput(result.output);
              setMode(nextMode);
              notify(`Swapped — now in ${nextMode} mode`, "info");
            }}
          >
            <ArrowRightLeft size={14} />
            Swap
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setInput(SAMPLES[mode]);
              notify("Sample loaded", "info");
            }}
          >
            <Sparkles size={15} />
            Sample
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setInput("");
            }}
          >
            <Trash2 size={15} />
            Clear
          </Button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel>
          <PanelHeader
            title={mode === "encode" ? "Text / URL to encode" : "Encoded string to decode"}
            icon={mode === "encode" ? Percent : Link2}
          />
          <PanelBody>
            <CodeEditor
              value={input}
              onValueChange={setInput}
              showLineNumbers={false}
              minHeight={300}
              placeholder={mode === "encode" ? "Type or paste text to percent-encode…" : "Paste a percent-encoded URL or string…"}
            />
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader
            title={mode === "encode" ? "Percent-encoded result" : "Decoded result"}
            icon={ArrowRightLeft}
            actions={<CopyButton text={result.output} />}
          />
          <PanelBody className="space-y-3">
            <CodeOutput
              code={result.output}
              language="text"
              minHeight={300}
              placeholder="The converted result will appear here instantly as you type."
            />
            {result.error ? (
              <div className="flex items-start gap-2 rounded-xl border border-rose-500/25 bg-rose-500/[0.08] px-3.5 py-2.5 text-[12.5px] font-medium leading-relaxed text-rose-700 dark:text-rose-300">
                <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                {result.error}
              </div>
            ) : null}
          </PanelBody>
        </Panel>
      </div>

      {/* Query parameter inspector */}
      <Panel>
        <PanelHeader
          title="Query Parameter Inspector"
          icon={ListTree}
          subtitle={params.length ? `${params.length} parameter${params.length === 1 ? "" : "s"} detected` : "Paste a URL with a query string to break it down"}
        />
        <PanelBody>
          {params.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line-strong px-6 py-10 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-faint">
                <Table2 size={19} />
              </span>
              <p className="max-w-md text-[13px] leading-relaxed text-muted">
                No query parameters found. Paste a full URL such as
                <code className="mx-1 rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-link">
                  https://example.com?name=dev&amp;tool=json
                </code>
                and its parameters will be listed here automatically.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="bg-surface-2/70">
                    <th className="w-[26%] px-4 py-3 text-[11px] font-extrabold uppercase tracking-[0.12em] text-faint">
                      Key
                    </th>
                    <th className="px-4 py-3 text-[11px] font-extrabold uppercase tracking-[0.12em] text-faint">
                      Value
                    </th>
                    <th className="w-[88px] px-4 py-3 text-right text-[11px] font-extrabold uppercase tracking-[0.12em] text-faint">
                      Copy
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {params.map((param, index) => (
                    <tr key={`${param.key}-${index}`} className="border-t border-line transition-colors hover:bg-brand-500/[0.05]">
                      <td className="px-4 py-2.5 align-top">
                        <code className="inline-block break-all rounded-md bg-brand-500/10 px-2 py-1 font-mono text-[12px] font-bold text-link">
                          {param.key}
                        </code>
                      </td>
                      <td className="max-w-[320px] px-4 py-2.5 align-top">
                        <code className="block break-all font-mono text-[12.5px] font-medium text-ink">{param.value}</code>
                      </td>
                      <td className="px-4 py-2.5 text-right align-top">
                        <CopyButton
                          text={`${param.key}=${param.value}`}
                          size="sm"
                          variant="ghost"
                          className="h-8 px-2"
                          label=""
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </PanelBody>
      </Panel>
    </div>
  );
}
