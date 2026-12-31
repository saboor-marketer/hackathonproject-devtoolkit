import type { LucideIcon } from "lucide-react";
import {
  Braces,
  Fingerprint,
  KeyRound,
  Link2,
  Binary,
  QrCode,
  Clock3,
  Minimize2,
} from "lucide-react";

export type ToolCategory = "Formatters" | "Generators" | "Encoders" | "Converters";

export interface ToolMeta {
  id: string;
  name: string;
  /** Short card description */
  tagline: string;
  /** Longer workspace description */
  description: string;
  category: ToolCategory;
  icon: LucideIcon;
  /** Brand accent hex for the tool */
  accent: string;
  popular?: boolean;
  keywords: string[];
}

export const CATEGORY_FILTERS: Array<"All" | ToolCategory> = [
  "All",
  "Formatters",
  "Generators",
  "Encoders",
  "Converters",
];

export const TOOLS: ToolMeta[] = [
  {
    id: "json-formatter",
    name: "JSON Formatter & Validator",
    tagline: "Format, validate, and beautify JSON with precise error reporting.",
    description:
      "Paste any JSON to instantly format it with consistent indentation, minify it for production, or validate it with exact line and column error details.",
    category: "Formatters",
    icon: Braces,
    accent: "#F59E0B",
    popular: true,
    keywords: ["json", "format", "formatter", "validate", "validator", "beautify", "minify", "parser", "lint", "braces"],
  },
  {
    id: "uuid-generator",
    name: "UUID Generator",
    tagline: "Generate cryptographically secure UUID v4 identifiers in bulk.",
    description:
      "Create RFC 4122 version 4 universally unique identifiers using your browser's cryptographic random source. Generate up to 100 at once and copy them anywhere.",
    category: "Generators",
    icon: Fingerprint,
    accent: "#10B981",
    popular: true,
    keywords: ["uuid", "guid", "id", "identifier", "unique", "random", "v4", "crypto"],
  },
  {
    id: "password-generator",
    name: "Password Generator",
    tagline: "Create strong, random passwords with fully configurable rules.",
    description:
      "Generate cryptographically secure passwords with configurable length and character sets, real-time entropy analysis, and a strength meter — all locally in your browser.",
    category: "Generators",
    icon: KeyRound,
    accent: "#F43F5E",
    popular: true,
    keywords: ["password", "generator", "strong", "security", "random", "key", "passphrase", "entropy"],
  },
  {
    id: "url-encoder",
    name: "URL Encoder / Decoder",
    tagline: "Encode special characters for URLs or decode percent-encoded strings.",
    description:
      "Convert text into safe percent-encoding for URLs and query strings, or decode encoded URLs back to readable text. Includes a query parameter inspector.",
    category: "Encoders",
    icon: Link2,
    accent: "#0EA5E9",
    keywords: ["url", "encoder", "decoder", "percent", "uri", "query", "escape", "unescape", "link", "params"],
  },
  {
    id: "base64",
    name: "Base64 Encoder / Decoder",
    tagline: "Encode text to Base64 or decode Base64 to text with UTF-8 support.",
    description:
      "Encode strings to Base64 and decode Base64 payloads back to text with full Unicode and UTF-8 safety — no mangled accents or multibyte characters.",
    category: "Encoders",
    icon: Binary,
    accent: "#06B6D4",
    keywords: ["base64", "b64", "encode", "decode", "binary", "atob", "btoa", "encoding"],
  },
  {
    id: "qr-code",
    name: "QR Code Generator",
    tagline: "Create custom QR codes for links and text — download as PNG or SVG.",
    description:
      "Design high-resolution QR codes for URLs, plain text, and more. Customize colors, size, margin, and error correction, then export as PNG or scalable SVG.",
    category: "Generators",
    icon: QrCode,
    accent: "#8B5CF6",
    popular: true,
    keywords: ["qr", "qr code", "qrcode", "scan", "barcode", "generator", "png", "svg"],
  },
  {
    id: "timestamp",
    name: "Timestamp Converter",
    tagline: "Convert Unix timestamps to human dates and back, seconds or milliseconds.",
    description:
      "Convert Unix epoch timestamps to readable local and UTC dates, turn any date into a timestamp, and watch the current epoch clock tick in real time.",
    category: "Converters",
    icon: Clock3,
    accent: "#3B82F6",
    keywords: ["timestamp", "unix", "epoch", "date", "time", "convert", "converter", "clock", "utc", "timezone"],
  },
  {
    id: "minifier",
    name: "HTML / CSS / JavaScript Minifier",
    tagline: "Compress HTML, CSS, and JavaScript to reduce payload size.",
    description:
      "Remove comments, collapse whitespace, and tighten syntax for HTML, CSS, and JavaScript. Compare original and minified sizes with live savings statistics.",
    category: "Formatters",
    icon: Minimize2,
    accent: "#F97316",
    keywords: ["minify", "minifier", "compress", "compression", "html", "css", "javascript", "js", "optimize", "size"],
  },
];

export const POPULAR_TOOLS = TOOLS.filter((tool) => tool.popular);

export function getTool(id?: string | null): ToolMeta | undefined {
  return TOOLS.find((tool) => tool.id === id);
}

export function searchTools(query: string, category: "All" | ToolCategory = "All"): ToolMeta[] {
  const q = query.trim().toLowerCase();
  return TOOLS.filter((tool) => {
    const matchesCategory = category === "All" || tool.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [tool.name, tool.tagline, tool.category, ...tool.keywords]
      .join(" ")
      .toLowerCase();
    return q.split(/\s+/).every((token) => haystack.includes(token));
  });
}
