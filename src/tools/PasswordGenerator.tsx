import { useCallback, useEffect, useMemo, useState } from "react";
import {
  KeyRound,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  ShieldHalf,
  Timer,
  History,
  Dices,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Panel, PanelHeader, PanelBody } from "../components/ui/Panel";
import { CopyButton } from "../components/ui/CopyButton";
import { SliderRow, Toggle } from "../components/ui/controls";
import { useApp } from "../context/AppContext";
import { cn } from "../utils/cn";

interface PasswordOptions {
  length: number;
  upper: boolean;
  lower: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

const DEFAULT_OPTIONS: PasswordOptions = {
  length: 18,
  upper: true,
  lower: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

const CHAR_SETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/~",
};
const AMBIGUOUS_CHARS = "Il1O0o`'\"|";

/** Uniformly distributed random integer via rejection sampling. */
function secureRandomInt(max: number): number {
  const buffer = new Uint32Array(1);
  const limit = Math.floor(4294967296 / max) * max;
  let value = 0;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % max;
}

function buildPassword(options: PasswordOptions): string {
  const sets: string[] = [];
  if (options.lower) sets.push(CHAR_SETS.lower);
  if (options.upper) sets.push(CHAR_SETS.upper);
  if (options.numbers) sets.push(CHAR_SETS.numbers);
  if (options.symbols) sets.push(CHAR_SETS.symbols);

  const cleaned = options.excludeAmbiguous
    ? sets.map((set) =>
        set
          .split("")
          .filter((char) => !AMBIGUOUS_CHARS.includes(char))
          .join(""),
      )
    : sets;

  const all = cleaned.join("");
  // Guarantee at least one character from every selected set
  const chars: string[] = cleaned.map((set) => set[secureRandomInt(set.length)]);
  while (chars.length < options.length) chars.push(all[secureRandomInt(all.length)]);

  // Cryptographic Fisher–Yates shuffle
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = secureRandomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.slice(0, options.length).join("");
}

function estimateCrackTime(entropyBits: number): string {
  const guessesPerSecond = 1e10; // fast offline attack (e.g. GPU bcrypt-ish upper bound)
  const seconds = Math.pow(2, entropyBits) / guessesPerSecond;
  if (!Number.isFinite(seconds)) return "centuries";
  if (seconds < 1) return "instant";
  const years = seconds / 31_536_000;
  if (years > 1_000_000) return `≈ 10^${Math.floor(Math.log10(years))} years`;
  const units: Array<[number, string]> = [
    [31_536_000, "years"],
    [86_400, "days"],
    [3_600, "hours"],
    [60, "minutes"],
    [1, "seconds"],
  ];
  for (const [unitSeconds, label] of units) {
    if (seconds >= unitSeconds) {
      const value = seconds / unitSeconds;
      return `${value >= 100 ? Math.round(value) : value.toFixed(1)} ${label}`;
    }
  }
  return "instant";
}

const STRENGTH_META = [
  { label: "Weak", color: "#F43F5E", icon: ShieldAlert, width: "25%" },
  { label: "Fair", color: "#F59E0B", icon: ShieldHalf, width: "50%" },
  { label: "Strong", color: "#10B981", icon: ShieldCheck, width: "75%" },
  { label: "Very Strong", color: "#2563EB", icon: ShieldCheck, width: "100%" },
] as const;

export default function PasswordGenerator() {
  const { notify } = useApp();
  const [options, setOptions] = useState<PasswordOptions>(DEFAULT_OPTIONS);
  const [password, setPassword] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  const activeSetCount =
    Number(options.lower) + Number(options.upper) + Number(options.numbers) + Number(options.symbols);

  const regenerate = useCallback(
    (next?: PasswordOptions) => {
      const resolved = next ?? options;
      const sets =
        Number(resolved.lower) +
        Number(resolved.upper) +
        Number(resolved.numbers) +
        Number(resolved.symbols);
      if (sets === 0) {
        notify("Select at least one character set", "error");
        return;
      }
      const generated = buildPassword(resolved);
      setPassword(generated);
      setHistory((current) => [generated, ...current.filter((item) => item !== generated)].slice(0, 6));
    },
    [options, notify],
  );

  useEffect(() => {
    const initial = buildPassword(DEFAULT_OPTIONS);
    setPassword(initial);
    setHistory([initial]);
  }, []);

  // Entropy derived from the character classes actually present in the password
  const entropy = useMemo(() => {
    let poolSize = 0;
    if (/[a-z]/.test(password)) poolSize += 26;
    if (/[A-Z]/.test(password)) poolSize += 26;
    if (/[0-9]/.test(password)) poolSize += 10;
    if (/[^A-Za-z0-9]/.test(password)) poolSize += 28;
    return Math.round(password.length * Math.log2(poolSize || 1));
  }, [password]);

  const strengthIndex = entropy < 42 ? 0 : entropy < 62 ? 1 : entropy < 90 ? 2 : 3;
  const strength = STRENGTH_META[strengthIndex];
  const StrengthIcon = strength.icon;

  const update = <K extends keyof PasswordOptions>(key: K, value: PasswordOptions[K]) => {
    setOptions((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="grid gap-5 lg:grid-cols-5">
      {/* Configuration */}
      <Panel className="order-2 lg:order-1 lg:col-span-3">
        <PanelHeader title="Password Options" icon={KeyRound} />
        <PanelBody className="space-y-7">
          <SliderRow
            label={`Password length · ${options.length} characters`}
            value={options.length}
            min={8}
            max={64}
            onChange={(value) => update("length", value)}
          />

          <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            <Toggle
              id="pw-upper"
              label="Uppercase (A–Z)"
              checked={options.upper}
              onChange={(value) => update("upper", value)}
            />
            <Toggle
              id="pw-lower"
              label="Lowercase (a–z)"
              checked={options.lower}
              onChange={(value) => update("lower", value)}
            />
            <Toggle
              id="pw-numbers"
              label="Numbers (0–9)"
              checked={options.numbers}
              onChange={(value) => update("numbers", value)}
            />
            <Toggle
              id="pw-symbols"
              label="Symbols (!@#$…)"
              checked={options.symbols}
              onChange={(value) => update("symbols", value)}
            />
          </div>

          <Toggle
            id="pw-ambiguous"
            label="Exclude ambiguous characters"
            description="Avoid characters that are easy to confuse: I, l, 1, O, 0."
            checked={options.excludeAmbiguous}
            onChange={(value) => update("excludeAmbiguous", value)}
          />

          {activeSetCount === 0 ? (
            <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-[12.5px] font-bold text-rose-600 dark:text-rose-400">
              Select at least one character set to generate a password.
            </p>
          ) : null}

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button size="lg" className="flex-1" onClick={() => regenerate()}>
              <Dices size={18} strokeWidth={2.4} />
              Generate Password
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => {
                setOptions(DEFAULT_OPTIONS);
                regenerate(DEFAULT_OPTIONS);
              }}
            >
              <RefreshCw size={16} />
              Reset
            </Button>
          </div>
          <p className="text-[12px] leading-relaxed text-faint">
            Passwords are generated locally with the Web Crypto API and are never stored or transmitted.
          </p>
        </PanelBody>
      </Panel>

      {/* Result + history */}
      <div className="order-1 space-y-5 lg:order-2 lg:col-span-2">
        <Panel className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand-500 via-accent-500 to-fuchsia-500" />
          <PanelBody className="p-6 sm:p-7">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-faint">
              Your secure password
            </p>
            <p className="mt-3 min-h-[3.5rem] select-all break-all font-mono text-[20px] font-semibold leading-[1.5] tracking-[0.02em] text-heading sm:text-[22px]">
              {password}
            </p>

            {/* Strength meter */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-3">
                <span
                  className="inline-flex items-center gap-1.5 text-[13px] font-extrabold"
                  style={{ color: strength.color }}
                >
                  <StrengthIcon size={16} strokeWidth={2.5} />
                  {strength.label}
                </span>
                <span className="font-mono text-[11.5px] font-bold text-faint">{entropy} bits entropy</span>
              </div>
              <div className="mt-2.5 flex gap-1.5">
                {[0, 1, 2, 3].map((segment) => (
                  <span
                    key={segment}
                    className="h-1.5 flex-1 rounded-full transition-all duration-500"
                    style={{
                      backgroundColor: segment <= strengthIndex ? strength.color : "var(--surface-3)",
                      boxShadow: segment <= strengthIndex ? `0 0 12px -2px ${strength.color}90` : "none",
                    }}
                  />
                ))}
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[12px] font-medium text-muted">
                <Timer size={13} className="text-faint" />
                Est. offline crack time:
                <span className="font-bold text-ink">{estimateCrackTime(entropy)}</span>
              </p>
            </div>

            <div className="mt-6 flex gap-2.5">
              <CopyButton
                text={password}
                label="Copy Password"
                copiedLabel="Password Copied"
                message="Password copied to clipboard"
                size="lg"
                className="flex-1"
              />
              <Button
                size="lg"
                variant="secondary"
                className="px-4"
                aria-label="Regenerate password"
                onClick={() => regenerate()}
              >
                <RefreshCw size={17} strokeWidth={2.4} />
              </Button>
            </div>
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader title="Session History" icon={History} />
          <PanelBody className="space-y-2">
            {history.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors",
                  index === 0
                    ? "border-brand-500/30 bg-brand-500/[0.07]"
                    : "border-line bg-app-deep/40 hover:border-line-strong",
                )}
              >
                <code className="min-w-0 flex-1 truncate font-mono text-[12px] font-medium text-muted">
                  {item}
                </code>
                <CopyButton text={item} size="sm" variant="ghost" className="h-8 shrink-0 px-2" label="" />
              </div>
            ))}
            <p className="pt-1 text-center text-[11px] font-medium text-faint">
              History lives only in this tab and disappears on refresh.
            </p>
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}
