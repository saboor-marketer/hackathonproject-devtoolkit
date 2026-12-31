import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Clock3, CalendarClock, Hash, Globe, Timer, Zap } from "lucide-react";
import { Panel, PanelHeader, PanelBody } from "../components/ui/Panel";
import { CopyButton } from "../components/ui/CopyButton";
import { SegmentedControl } from "../components/ui/controls";
import { cn } from "../utils/cn";

type UnitMode = "auto" | "s" | "ms";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function toLocalInputValue(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function relativeTime(target: Date, now: number): string {
  const diffSeconds = (target.getTime() - now) / 1000;
  const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const abs = Math.abs(diffSeconds);
  if (abs < 60) return formatter.format(Math.round(diffSeconds), "second");
  if (abs < 3600) return formatter.format(Math.round(diffSeconds / 60), "minute");
  if (abs < 86400) return formatter.format(Math.round(diffSeconds / 3600), "hour");
  if (abs < 2_592_000) return formatter.format(Math.round(diffSeconds / 86400), "day");
  if (abs < 31_536_000) return formatter.format(Math.round(diffSeconds / 2_592_000), "month");
  return formatter.format(Math.round(diffSeconds / 31_536_000), "year");
}

function ResultRow({
  label,
  value,
  icon,
  mono = true,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-app-deep/45 px-3.5 py-3 transition-colors hover:border-line-strong">
      {icon ? (
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-500/12 text-brand-600 dark:text-brand-400">
          {icon}
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-faint">{label}</p>
        <p className={cn("mt-0.5 truncate text-[13px] font-semibold text-ink", mono && "font-mono")} title={value}>
          {value}
        </p>
      </div>
      <CopyButton text={value} size="sm" variant="ghost" className="h-8 shrink-0 px-2" label="" />
    </div>
  );
}

function EpochTile({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border px-4 py-3.5",
        accent ? "border-brand-500/30 bg-brand-500/[0.08]" : "border-line bg-app-deep/45",
      )}
    >
      <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-faint">{label}</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className={cn("truncate font-mono text-[17px] font-bold tabular-nums sm:text-[19px]", accent ? "text-link" : "text-heading")}>
          {value}
        </p>
        <CopyButton text={value} size="sm" variant="ghost" className="h-8 w-8 shrink-0 px-0" label="" />
      </div>
    </div>
  );
}

export default function TimestampConverter() {
  const [now, setNow] = useState(() => Date.now());
  const [timestampInput, setTimestampInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [unit, setUnit] = useState<UnitMode>("auto");
  const [dateInput, setDateInput] = useState(() => toLocalInputValue(new Date()));

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const timestampResult = useMemo<{ error?: string; date?: Date }>(() => {
    const raw = timestampInput.trim();
    if (!raw) return { error: "Enter a timestamp to convert." };
    if (!/^-?\d+$/.test(raw)) {
      return { error: "Timestamps are whole numbers only (negative values work for dates before 1970)." };
    }
    let milliseconds = Number(raw);
    if (unit === "s") milliseconds *= 1000;
    else if (unit === "auto" && Math.abs(milliseconds) < 1e12) milliseconds *= 1000;
    const date = new Date(milliseconds);
    if (Number.isNaN(date.getTime())) return { error: "That value falls outside the representable date range." };
    return { date };
  }, [timestampInput, unit]);

  const dateResult = useMemo<{ error?: string; milliseconds?: number; seconds?: number }>(() => {
    const milliseconds = new Date(dateInput).getTime();
    if (Number.isNaN(milliseconds)) return { error: "Choose a valid date and time." };
    return { milliseconds, seconds: Math.floor(milliseconds / 1000) };
  }, [dateInput]);

  return (
    <div className="space-y-5">
      {/* Live epoch clock */}
      <Panel>
        <PanelHeader
          title="Live Epoch Clock"
          icon={Clock3}
          actions={
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Live
            </span>
          }
        />
        <PanelBody>
          <div className="grid gap-3 sm:grid-cols-3">
            <EpochTile label="Unix seconds" value={String(Math.floor(now / 1000))} accent />
            <EpochTile label="Unix milliseconds" value={String(now)} />
            <EpochTile label="Local time" value={new Date(now).toLocaleTimeString()} />
          </div>
        </PanelBody>
      </Panel>

      <div className="grid gap-5 xl:grid-cols-2">
        {/* Timestamp -> date */}
        <Panel>
          <PanelHeader title="Timestamp → Date" icon={Hash} />
          <PanelBody className="space-y-4">
            <div className="space-y-2.5">
              <label htmlFor="ts-input" className="block text-[13px] font-bold text-ink">
                Unix timestamp
              </label>
              <input
                id="ts-input"
                value={timestampInput}
                onChange={(event) => setTimestampInput(event.target.value)}
                inputMode="numeric"
                spellCheck={false}
                placeholder="e.g. 1735689600"
                className="input-base h-12 font-mono text-[15px] font-semibold tracking-wide"
              />
              <SegmentedControl<UnitMode>
                ariaLabel="Timestamp unit"
                value={unit}
                onChange={setUnit}
                options={[
                  { value: "auto", label: "Auto-detect" },
                  { value: "s", label: "Seconds" },
                  { value: "ms", label: "Milliseconds" },
                ]}
              />
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setTimestampInput(String(Math.floor(Date.now() / 1000)))}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 text-[12px] font-bold text-muted transition-all hover:border-brand-500/40 hover:text-link focus-ring active:scale-95"
                >
                  <Zap size={13} />
                  Use current seconds
                </button>
                <button
                  type="button"
                  onClick={() => setTimestampInput(String(Date.now()))}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 text-[12px] font-bold text-muted transition-all hover:border-brand-500/40 hover:text-link focus-ring active:scale-95"
                >
                  <Zap size={13} />
                  Use current ms
                </button>
              </div>
            </div>

            {timestampResult.error ? (
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.08] px-3.5 py-3 text-[12.5px] font-medium leading-relaxed text-rose-700 dark:text-rose-300">
                {timestampResult.error}
              </div>
            ) : null}
            {timestampResult.date ? (
              <div className="space-y-2">
                <ResultRow
                  label="Local date & time"
                  value={timestampResult.date.toLocaleString(undefined, {
                    dateStyle: "full",
                    timeStyle: "long",
                  })}
                  icon={<CalendarClock size={15} />}
                  mono={false}
                />
                <ResultRow label="UTC / GMT" value={timestampResult.date.toUTCString()} icon={<Globe size={15} />} />
                <ResultRow label="ISO 8601" value={timestampResult.date.toISOString()} icon={<Hash size={15} />} />
                <ResultRow
                  label="Relative"
                  value={relativeTime(timestampResult.date, now)}
                  icon={<Timer size={15} />}
                  mono={false}
                />
              </div>
            ) : null}
          </PanelBody>
        </Panel>

        {/* Date -> timestamp */}
        <Panel>
          <PanelHeader title="Date → Timestamp" icon={CalendarClock} />
          <PanelBody className="space-y-4">
            <div className="space-y-2.5">
              <label htmlFor="date-input" className="block text-[13px] font-bold text-ink">
                Date &amp; time — interpreted in your local timezone
              </label>
              <input
                id="date-input"
                type="datetime-local"
                step="1"
                value={dateInput}
                onChange={(event) => setDateInput(event.target.value)}
                className="input-base h-12 font-mono text-[14px] font-semibold [color-scheme:dark] light:[color-scheme:light]"
              />
              <button
                type="button"
                onClick={() => setDateInput(toLocalInputValue(new Date()))}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 text-[12px] font-bold text-muted transition-all hover:border-brand-500/40 hover:text-link focus-ring active:scale-95"
              >
                <Clock3 size={13} />
                Set to right now
              </button>
            </div>

            {dateResult.error ? (
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.08] px-3.5 py-3 text-[12.5px] font-medium text-rose-700 dark:text-rose-300">
                {dateResult.error}
              </div>
            ) : null}
            {dateResult.seconds !== undefined ? (
              <div className="space-y-2">
                <ResultRow label="Unix timestamp (seconds)" value={String(dateResult.seconds)} icon={<Hash size={15} />} />
                <ResultRow
                  label="Unix timestamp (milliseconds)"
                  value={String(dateResult.milliseconds)}
                  icon={<Hash size={15} />}
                />
                <ResultRow
                  label="UTC / ISO 8601"
                  value={new Date(dateResult.milliseconds ?? 0).toISOString()}
                  icon={<Globe size={15} />}
                />
                <div className="flex items-start gap-2.5 rounded-xl border border-line bg-surface-2/60 px-3.5 py-3 text-[12px] leading-relaxed text-muted">
                  <Globe size={14} className="mt-0.5 shrink-0 text-faint" />
                  Your browser timezone is{" "}
                  <span className="font-bold text-ink">
                    {Intl.DateTimeFormat().resolvedOptions().timeZone ?? "Local"}
                  </span>
                  . Conversion uses the device clock and never contacts a time server.
                </div>
              </div>
            ) : null}
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}
