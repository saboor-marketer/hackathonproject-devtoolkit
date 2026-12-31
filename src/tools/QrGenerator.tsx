import { useEffect, useState } from "react";
import QRCode from "qrcode";
import {
  QrCode as QrIcon,
  Download,
  FileCode2,
  Copy as CopyIcon,
  Check,
  Link2,
  Type,
  Wifi,
  RotateCcw,
  ScanLine,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Panel, PanelHeader, PanelBody } from "../components/ui/Panel";
import { SegmentedControl, SliderRow, Field } from "../components/ui/controls";
import { useApp } from "../context/AppContext";
import { copyText } from "../components/ui/CopyButton";
import { downloadText } from "../utils/download";
import { cn } from "../utils/cn";

type ErrorLevel = "L" | "M" | "Q" | "H";

const EXAMPLES = [
  { label: "Website", icon: Link2, value: "https://devtoolkit.app" },
  { label: "Plain text", icon: Type, value: "Hello from DevToolkit — One Toolkit. Every Developer's Need." },
  { label: "Wi-Fi", icon: Wifi, value: "WIFI:T:WPA;S:DevToolkit_Guest;P:developer123;;" },
];

export default function QrGenerator() {
  const { notify } = useApp();
  const [content, setContent] = useState(EXAMPLES[0].value);
  const [size, setSize] = useState(512);
  const [margin, setMargin] = useState(2);
  const [level, setLevel] = useState<ErrorLevel>("M");
  const [foreground, setForeground] = useState("#0f172a");
  const [background, setBackground] = useState("#ffffff");
  const [dataUrl, setDataUrl] = useState("");
  const [svgMarkup, setSvgMarkup] = useState("");
  const [copiedImage, setCopiedImage] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!content.trim()) {
      setDataUrl("");
      setSvgMarkup("");
      return;
    }
    const options = {
      width: size,
      margin,
      errorCorrectionLevel: level,
      color: { dark: foreground, light: background },
    };
    QRCode.toDataURL(content, options)
      .then((url) => {
        if (!cancelled) setDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setDataUrl("");
      });
    QRCode.toString(content, { ...options, type: "svg" })
      .then((svg) => {
        if (!cancelled) setSvgMarkup(svg);
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup("");
      });
    return () => {
      cancelled = true;
    };
  }, [content, size, margin, level, foreground, background]);

  const downloadPng = () => {
    if (!dataUrl) {
      notify("Enter content to generate a QR code first", "info");
      return;
    }
    const anchor = document.createElement("a");
    anchor.href = dataUrl;
    anchor.download = "devtoolkit-qr-code.png";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    notify("PNG QR code downloaded");
  };

  const downloadSvg = () => {
    if (!svgMarkup) {
      notify("Enter content to generate a QR code first", "info");
      return;
    }
    downloadText("devtoolkit-qr-code.svg", svgMarkup, "image/svg+xml");
    notify("SVG QR code downloaded");
  };

  const copyPng = async () => {
    if (!dataUrl) {
      notify("Generate a QR code first", "info");
      return;
    }
    try {
      const blob = await (await fetch(dataUrl)).blob();
      if (!navigator.clipboard || typeof ClipboardItem === "undefined") {
        throw new Error("Clipboard images unsupported");
      }
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopiedImage(true);
      notify("QR image copied to clipboard");
      window.setTimeout(() => setCopiedImage(false), 1600);
    } catch {
      const ok = await copyText(content);
      notify(ok ? "Image copy unsupported here — content copied instead" : "Copying images is not supported in this browser", "error");
    }
  };

  const resetStyle = () => {
    setSize(512);
    setMargin(2);
    setLevel("M");
    setForeground("#0f172a");
    setBackground("#ffffff");
    notify("QR options reset to defaults", "info");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-5">
      {/* Configuration */}
      <Panel className="lg:col-span-3">
        <PanelHeader
          title="QR Content &amp; Style"
          icon={QrIcon}
          actions={
            <Button variant="ghost" size="sm" onClick={resetStyle}>
              <RotateCcw size={14} />
              Reset
            </Button>
          }
        />
        <PanelBody className="space-y-6">
          <Field label="Content — URL, text, Wi-Fi, vCard…">
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={3}
              spellCheck={false}
              placeholder="Enter a URL or any text to encode…"
              className="input-base resize-y font-mono text-[13px] leading-relaxed"
            />
          </Field>

          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((example) => (
              <button
                key={example.label}
                type="button"
                onClick={() => setContent(example.value)}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3.5 text-[12.5px] font-bold transition-all duration-200 focus-ring active:scale-95",
                  content === example.value
                    ? "border-accent-500/50 bg-accent-500/12 text-accent-600 dark:text-accent-300"
                    : "border-line bg-surface-2 text-muted hover:border-line-strong hover:text-ink",
                )}
              >
                <example.icon size={14} />
                {example.label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <SliderRow label="Export resolution" value={size} min={256} max={1024} step={64} onChange={setSize} format={(v) => `${v}px`} />
            <SliderRow label="Quiet zone margin" value={margin} min={0} max={8} onChange={setMargin} format={(v) => `${v} modules`} />
          </div>

          <Field label="Error correction level" hint="Higher levels add redundancy so the code stays scannable after damage or occlusion.">
            <SegmentedControl<ErrorLevel>
              ariaLabel="Error correction level"
              value={level}
              onChange={setLevel}
              className="w-full"
              options={[
                { value: "L", label: "L · 7%" },
                { value: "M", label: "M · 15%" },
                { value: "Q", label: "Q · 25%" },
                { value: "H", label: "H · 30%" },
              ]}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Foreground color">
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  value={foreground}
                  onChange={(event) => setForeground(event.target.value)}
                  aria-label="Foreground color"
                  className="h-11 w-14 shrink-0 cursor-pointer rounded-xl border border-line bg-field p-1.5 transition hover:border-line-strong focus-ring"
                />
                <input
                  type="text"
                  value={foreground}
                  onChange={(event) => setForeground(event.target.value)}
                  aria-label="Foreground hex value"
                  className="input-base h-11 font-mono text-[13px] uppercase"
                />
              </div>
            </Field>
            <Field label="Background color">
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  value={background}
                  onChange={(event) => setBackground(event.target.value)}
                  aria-label="Background color"
                  className="h-11 w-14 shrink-0 cursor-pointer rounded-xl border border-line bg-field p-1.5 transition hover:border-line-strong focus-ring"
                />
                <input
                  type="text"
                  value={background}
                  onChange={(event) => setBackground(event.target.value)}
                  aria-label="Background hex value"
                  className="input-base h-11 font-mono text-[13px] uppercase"
                />
              </div>
            </Field>
          </div>
        </PanelBody>
      </Panel>

      {/* Preview & export */}
      <div className="lg:col-span-2">
        <Panel className="lg:sticky lg:top-24">
          <PanelHeader title="Live Preview" icon={ScanLine} />
          <PanelBody className="space-y-5">
            <div className="relative mx-auto w-full max-w-[280px]">
              <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-brand-500/20 via-transparent to-accent-500/20 blur-xl" aria-hidden />
              {dataUrl ? (
                <div className="relative rounded-2xl bg-white p-4 shadow-[0_24px_60px_-20px_rgba(2,6,23,0.65)] ring-1 ring-black/5">
                  <img src={dataUrl} alt="Generated QR code" className="h-auto w-full" width={256} height={256} />
                </div>
              ) : (
                <div className="grid aspect-square place-items-center rounded-2xl border-2 border-dashed border-line-strong bg-surface-2/50 text-center">
                  <div className="px-6">
                    <QrIcon size={34} className="mx-auto text-faint" />
                    <p className="mt-3 text-[13px] font-semibold text-muted">Enter content to generate your QR code</p>
                  </div>
                </div>
              )}
            </div>

            <p className="text-center text-[12px] leading-relaxed text-faint">
              Point your phone camera at the preview to test scanning. Keep strong contrast between colors.
            </p>

            <div className="space-y-2.5">
              <Button size="lg" className="w-full" onClick={downloadPng} disabled={!dataUrl}>
                <Download size={17} strokeWidth={2.5} />
                Download PNG · {size}px
              </Button>
              <div className="grid grid-cols-2 gap-2.5">
                <Button variant="secondary" onClick={downloadSvg} disabled={!svgMarkup}>
                  <FileCode2 size={16} />
                  SVG
                </Button>
                <Button variant="secondary" onClick={copyPng} disabled={!dataUrl}>
                  {copiedImage ? <Check size={16} strokeWidth={2.8} className="text-emerald-500" /> : <CopyIcon size={16} />}
                  {copiedImage ? "Copied" : "Copy Image"}
                </Button>
              </div>
            </div>
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}
