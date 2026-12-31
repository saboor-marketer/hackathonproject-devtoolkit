import { useCallback, useEffect, useState } from "react";
import { Fingerprint, RefreshCw, Download, Copy } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Panel, PanelHeader, PanelBody } from "../components/ui/Panel";
import { CopyButton, copyText } from "../components/ui/CopyButton";
import { SliderRow, Toggle } from "../components/ui/controls";
import { useApp } from "../context/AppContext";
import { downloadText } from "../utils/download";
import { cn } from "../utils/cn";

/** RFC 4122 version 4 UUID with a getRandomValues fallback for non-secure contexts. */
function uuidv4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    try {
      return crypto.randomUUID();
    } catch {
      /* fall through to manual construction */
    }
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"));
  return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex
    .slice(6, 8)
    .join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10, 16).join("")}`;
}

function buildUuid(uppercase: boolean, hyphens: boolean): string {
  let id = uuidv4();
  if (!hyphens) id = id.replace(/-/g, "");
  if (uppercase) id = id.toUpperCase();
  return id;
}

const QUICK_COUNTS = [1, 5, 10, 25, 50];

export default function UuidGenerator() {
  const { notify } = useApp();
  const [count, setCount] = useState(8);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [ids, setIds] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generate = useCallback(
    (amount = count, upper = uppercase, dashes = hyphens) => {
      setIds(Array.from({ length: amount }, () => buildUuid(upper, dashes)));
    },
    [count, uppercase, hyphens],
  );

  // Generate an initial batch on mount
  useEffect(() => {
    generate(8, false, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyOne = async (id: string, index: number) => {
    const ok = await copyText(id);
    if (ok) {
      setCopiedIndex(index);
      notify("UUID copied to clipboard");
      window.setTimeout(() => setCopiedIndex((current) => (current === index ? null : current)), 1400);
    } else {
      notify("Copy failed", "error");
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-5">
      {/* Options */}
      <Panel className="lg:col-span-2">
        <PanelHeader title="Generator Options" icon={Fingerprint} />
        <PanelBody className="space-y-7">
          <SliderRow label="Number of UUIDs" value={count} min={1} max={100} onChange={setCount} />

          <div className="flex flex-wrap gap-2">
            {QUICK_COUNTS.map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => {
                  setCount(quick);
                  generate(quick, uppercase, hyphens);
                }}
                className={cn(
                  "h-8 rounded-lg border px-3 text-[12.5px] font-bold transition-all duration-200 focus-ring active:scale-95",
                  count === quick
                    ? "border-brand-600 bg-brand-600/12 text-link"
                    : "border-line bg-surface-2 text-muted hover:border-line-strong hover:text-ink",
                )}
              >
                {quick}
              </button>
            ))}
          </div>

          <div className="space-y-4 border-t border-line pt-6">
            <Toggle
              id="uuid-uppercase"
              label="Uppercase"
              description="Render hex characters A–F in uppercase."
              checked={uppercase}
              onChange={(value) => {
                setUppercase(value);
                generate(count, value, hyphens);
              }}
            />
            <Toggle
              id="uuid-hyphens"
              label="Include hyphens"
              description="Standard 8-4-4-4-12 grouping, or a raw 32-character string."
              checked={hyphens}
              onChange={(value) => {
                setHyphens(value);
                generate(count, uppercase, value);
              }}
            />
          </div>

          <Button size="lg" className="w-full" onClick={() => generate()}>
            <RefreshCw size={17} strokeWidth={2.5} />
            Generate {count} UUID{count === 1 ? "" : "s"}
          </Button>

          <p className="rounded-xl border border-line bg-app-deep/50 px-3.5 py-3 text-[12px] leading-relaxed text-faint">
            UUIDs are produced with the Web Crypto API on your device. Nothing is sent to a server.
          </p>
        </PanelBody>
      </Panel>

      {/* Results */}
      <Panel className="lg:col-span-3">
        <PanelHeader
          title={`Generated UUIDs · ${ids.length}`}
          icon={Copy}
          actions={
            <>
              <CopyButton
                text={ids.join("\n")}
                label="Copy All"
                message={`Copied ${ids.length} UUID${ids.length === 1 ? "" : "s"}`}
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  if (ids.length === 0) {
                    notify("Generate some UUIDs first", "info");
                    return;
                  }
                  downloadText("devtoolkit-uuids.txt", ids.join("\n"));
                  notify("UUID list downloaded");
                }}
              >
                <Download size={15} />
                <span className="hidden sm:inline">Export</span>
              </Button>
            </>
          }
        />
        <PanelBody>
          <div className="max-h-[560px] space-y-2 overflow-y-auto pr-1">
            {ids.map((id, index) => (
              <div
                key={`${id}-${index}`}
                className="group flex animate-fade-up items-center gap-3 rounded-xl border border-line bg-app-deep/45 px-3.5 py-2.5 transition-colors duration-200 hover:border-brand-500/35 hover:bg-brand-500/[0.06]"
                style={{ animationDelay: `${Math.min(index, 12) * 28}ms` }}
              >
                <span className="hidden w-7 shrink-0 text-right font-mono text-[11px] font-bold text-faint sm:block">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <code className="min-w-0 flex-1 truncate font-mono text-[12.5px] font-medium text-ink sm:text-[13px]">
                  {id}
                </code>
                <button
                  type="button"
                  onClick={() => copyOne(id, index)}
                  aria-label={`Copy UUID ${index + 1}`}
                  className={cn(
                    "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-[12px] font-bold transition-all duration-200 focus-ring active:scale-95",
                    copiedIndex === index
                      ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                      : "border-line bg-surface text-muted hover:border-brand-500/40 hover:text-link",
                  )}
                >
                  {copiedIndex === index ? (
                    <>
                      <Copy size={13} className="animate-pop" />
                      <span className="hidden md:inline">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span className="hidden md:inline">Copy</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </PanelBody>
      </Panel>
    </div>
  );
}
