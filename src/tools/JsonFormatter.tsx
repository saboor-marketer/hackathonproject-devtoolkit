import { useMemo, useState } from "react";
import {
  Wand2,
  Minimize2,
  Trash2,
  Sparkles,
  ClipboardPaste,
  Download,
  AlertCircle,
  Braces,
  CheckCircle2,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Panel, PanelHeader, PanelBody } from "../components/ui/Panel";
import { CodeEditor } from "../components/ui/CodeEditor";
import { CodeOutput } from "../components/ui/CodeOutput";
import { CopyButton } from "../components/ui/CopyButton";
import { Select } from "../components/ui/controls";
import { useApp } from "../context/AppContext";
import { downloadText } from "../utils/download";

const SAMPLE_JSON = `{
  "name": "DevToolkit",
  "tagline": "One Toolkit. Every Developer's Need.",
  "version": "1.0.0",
  "free": true,
  "privacy": "100% client-side",
  "tools": [
    "JSON Formatter & Validator",
    "UUID Generator",
    "Password Generator",
    "QR Code Generator"
  ],
  "metrics": { "utilities": 8, "rating": 4.9, "activeDevelopers": 12840 },
  "links": { "home": "https://devtoolkit.app", "docs": null }
}`;

interface JsonError {
  message: string;
  line?: number;
  col?: number;
}

function describeJsonError(error: unknown, text: string): JsonError {
  const raw = error instanceof Error ? error.message : "Invalid JSON";
  const positionMatch = raw.match(/position (\d+)/i);
  if (positionMatch) {
    const position = Number(positionMatch[1]);
    const before = text.slice(0, position);
    const lines = before.split("\n");
    const line = lines.length;
    const col = lines[lines.length - 1].length + 1;
    const shortMessage = raw.split(" in JSON")[0] ?? raw;
    return { message: shortMessage, line, col };
  }
  const lineColMatch = raw.match(/line (\d+) column (\d+)/i);
  if (lineColMatch) {
    return { message: raw, line: Number(lineColMatch[1]), col: Number(lineColMatch[2]) };
  }
  return { message: raw };
}

type Indent = "2" | "4" | "tab";

export default function JsonFormatter() {
  const { notify } = useApp();
  const [input, setInput] = useState(SAMPLE_JSON);
  const [output, setOutput] = useState("");
  const [indent, setIndent] = useState<Indent>("2");

  const validation = useMemo<
    { status: "empty" } | { status: "valid" } | { status: "invalid"; error: JsonError }
  >(() => {
    if (!input.trim()) return { status: "empty" };
    try {
      JSON.parse(input);
      return { status: "valid" };
    } catch (error) {
      return { status: "invalid", error: describeJsonError(error, input) };
    }
  }, [input]);

  const stats = useMemo(() => {
    const chars = input.length;
    const lines = input ? input.split("\n").length : 0;
    const bytes = new TextEncoder().encode(input).length;
    return { chars, lines, bytes };
  }, [input]);

  const indentString = indent === "tab" ? "\t" : Number(indent);

  const handleFormat = () => {
    if (!input.trim()) {
      notify("Paste some JSON first", "info");
      return;
    }
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, indentString));
      notify("JSON is valid — formatted successfully");
    } catch (error) {
      const details = describeJsonError(error, input);
      setOutput("");
      notify(
        details.line ? `Invalid JSON at line ${details.line}, column ${details.col}` : "Invalid JSON",
        "error",
      );
    }
  };

  const handleMinify = () => {
    if (!input.trim()) {
      notify("Paste some JSON first", "info");
      return;
    }
    try {
      setOutput(JSON.stringify(JSON.parse(input)));
      notify("JSON minified");
    } catch (error) {
      const details = describeJsonError(error, input);
      notify(details.line ? `Invalid JSON at line ${details.line}, column ${details.col}` : "Invalid JSON", "error");
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (!text) {
        notify("Clipboard is empty", "info");
        return;
      }
      setInput(text);
      notify("Pasted from clipboard");
    } catch {
      notify("Browser blocked clipboard access — paste with Ctrl/⌘ + V", "error");
    }
  };

  return (
    <div className="space-y-5">
      {/* Action toolbar */}
      <div className="flex flex-wrap items-center gap-2.5">
        <Button size="lg" onClick={handleFormat}>
          <Wand2 size={17} strokeWidth={2.4} />
          Format &amp; Validate
        </Button>
        <Button size="lg" variant="secondary" onClick={handleMinify}>
          <Minimize2 size={16} strokeWidth={2.4} />
          Minify
        </Button>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handlePaste}>
            <ClipboardPaste size={15} />
            <span className="hidden sm:inline">Paste</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setInput(SAMPLE_JSON);
              notify("Sample JSON loaded", "info");
            }}
          >
            <Sparkles size={15} />
            <span className="hidden sm:inline">Sample</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setInput("");
              setOutput("");
            }}
          >
            <Trash2 size={15} />
            <span className="hidden sm:inline">Clear</span>
          </Button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {/* Input */}
        <Panel>
          <PanelHeader
            title="Input JSON"
            icon={Braces}
            actions={
              <Select
                value={indent}
                onChange={(event) => setIndent(event.target.value as Indent)}
                className="h-9 w-[132px] py-1 text-[12.5px]"
                aria-label="Indentation style"
              >
                <option value="2">2 spaces</option>
                <option value="4">4 spaces</option>
                <option value="tab">Tab</option>
              </Select>
            }
          />
          <PanelBody>
            <CodeEditor
              value={input}
              onValueChange={setInput}
              minHeight={384}
              placeholder='Paste JSON here…  e.g. { "hello": "world" }'
              onKeyDown={(event) => {
                if ((event.metaKey || event.ctrlKey) && event.key === "Enter") handleFormat();
              }}
            />
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] font-semibold">
              {validation.status === "valid" ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={14} strokeWidth={2.5} />
                  Valid JSON
                </span>
              ) : null}
              {validation.status === "invalid" ? (
                <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
                  <AlertCircle size={14} strokeWidth={2.5} />
                  {validation.error.line
                    ? `Error at line ${validation.error.line}, column ${validation.error.col}`
                    : "Invalid JSON"}
                </span>
              ) : null}
              {validation.status === "empty" ? <span className="text-faint">Waiting for input…</span> : null}
              <span className="ml-auto font-mono font-medium text-faint">
                {stats.lines} ln · {stats.chars} ch · {stats.bytes} B
              </span>
            </div>
            {validation.status === "invalid" ? (
              <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-rose-500/25 bg-rose-500/[0.08] px-3.5 py-2.5 text-[12.5px] font-medium leading-relaxed text-rose-700 dark:text-rose-300">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                {validation.error.message}
              </div>
            ) : null}
          </PanelBody>
        </Panel>

        {/* Output */}
        <Panel>
          <PanelHeader
            title="Formatted Output"
            icon={Wand2}
            actions={
              <>
                <CopyButton text={output} label="Copy" />
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    if (!output) {
                      notify("Format some JSON first", "info");
                      return;
                    }
                    downloadText("devtoolkit-formatted.json", output, "application/json");
                    notify("JSON file downloaded");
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
              language="json"
              minHeight={384}
              placeholder="Your beautified, syntax-highlighted JSON will appear here. Press ⌘/Ctrl + Enter to format instantly."
            />
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}
