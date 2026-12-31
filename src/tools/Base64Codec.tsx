import { useMemo, useState } from "react";
import { Binary, ArrowRight, ArrowLeft, ArrowRightLeft, Trash2, Sparkles, Languages, AlertTriangle } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Panel, PanelHeader, PanelBody } from "../components/ui/Panel";
import { CodeEditor } from "../components/ui/CodeEditor";
import { CodeOutput } from "../components/ui/CodeOutput";
import { CopyButton } from "../components/ui/CopyButton";
import { SegmentedControl, Toggle } from "../components/ui/controls";
import { useApp } from "../context/AppContext";

type Mode = "encode" | "decode";

const SAMPLES: Record<Mode, string> = {
  encode: "DevToolkit — One Toolkit. Every Developer's Need. 🚀\nUTF-8 works: café, naïve, 日本語, emoji.",
  decode: "RGV2VG9vbGtpdCArI0FQMTUxOyBPbmUgVG9vbGtpdC4gRXZlcnkgRGV2ZWxvcCdzIE5lZWQu",
};

function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

function decodeBase64Utf8(base64: string): string {
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
}

export default function Base64Codec() {
  const { notify } = useApp();
  const [mode, setMode] = useState<Mode>("encode");
  const [input, setInput] = useState(SAMPLES.encode);
  const [urlSafe, setUrlSafe] = useState(false);

  const result = useMemo<{ output: string; error: string | null }>(() => {
    if (!input) return { output: "", error: null };
    try {
      if (mode === "encode") {
        let encoded = encodeBase64Utf8(input);
        if (urlSafe) {
          encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
        }
        return { output: encoded, error: null };
      }
      let cleaned = input.replace(/\s+/g, "");
      if (urlSafe) {
        cleaned = cleaned.replace(/-/g, "+").replace(/_/g, "/");
        while (cleaned.length % 4 !== 0) cleaned += "=";
      }
      return { output: decodeBase64Utf8(cleaned), error: null };
    } catch {
      return {
        output: "",
        error:
          "This is not valid Base64. Check the length and alphabet (A–Z, a–z, 0–9, + /) or enable URL-safe mode for - and _ characters.",
      };
    }
  }, [input, mode, urlSafe]);

  const inputBytes = useMemo(() => new TextEncoder().encode(input).length, [input]);
  const outputBytes = useMemo(
    () => (result.output ? new TextEncoder().encode(result.output).length : 0),
    [result.output],
  );

  const switchMode = (next: Mode) => {
    setMode(next);
    setInput(next === "encode" ? SAMPLES.encode : SAMPLES.decode);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <SegmentedControl<Mode>
          ariaLabel="Base64 mode"
          value={mode}
          onChange={switchMode}
          options={[
            { value: "encode", label: "Encode", icon: ArrowRight },
            { value: "decode", label: "Decode", icon: ArrowLeft },
          ]}
        />
        <div className="min-w-[230px] flex-1 sm:max-w-[280px]">
          <Toggle
            id="b64-urlsafe"
            label="URL-safe alphabet"
            description="Use - and _ instead of + and /, without padding."
            checked={urlSafe}
            onChange={setUrlSafe}
          />
        </div>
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
          <Button variant="ghost" size="sm" onClick={() => setInput("")}>
            <Trash2 size={15} />
            Clear
          </Button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel>
          <PanelHeader
            title={mode === "encode" ? "Plain text to encode" : "Base64 to decode"}
            icon={mode === "encode" ? Binary : Languages}
            subtitle={`${input.length} chars · ${inputBytes} bytes`}
          />
          <PanelBody>
            <CodeEditor
              value={input}
              onValueChange={setInput}
              minHeight={300}
              placeholder={mode === "encode" ? "Type text, including Unicode and emoji…" : "Paste a Base64 string here…"}
            />
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader
            title={mode === "encode" ? "Base64 output" : "Decoded text"}
            icon={ArrowRightLeft}
            subtitle={result.output ? `${result.output.length} chars · ${outputBytes} bytes` : undefined}
            actions={<CopyButton text={result.output} />}
          />
          <PanelBody className="space-y-3">
            <CodeOutput
              code={result.output}
              language="text"
              minHeight={300}
              placeholder="The converted result appears here instantly."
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

      <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface/70 px-5 py-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cyan-500/12 text-cyan-600 dark:text-cyan-400">
          <Languages size={17} />
        </span>
        <p className="text-[13px] leading-relaxed text-muted">
          <span className="font-bold text-ink">UTF-8 safe by design.</span> Unlike basic{" "}
          <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-link">btoa()</code>{" "}
          wrappers, DevToolkit converts through a UTF-8 byte layer, so accented characters, CJK scripts,
          and emoji encode and decode correctly. Everything runs locally.
        </p>
      </div>
    </div>
  );
}
