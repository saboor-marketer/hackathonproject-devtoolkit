import { Braces, CheckCircle2, Copy, Fingerprint, QrCode, Zap, ShieldCheck } from "lucide-react";

/** Pure-CSS product mock used in the homepage hero. */
export function HeroPreview() {
  return (
    <div className="relative mx-auto mt-16 max-w-4xl sm:mt-20">
      <div
        aria-hidden
        className="absolute -inset-x-6 -top-10 bottom-0 rounded-[44px] bg-gradient-to-b from-brand-500/25 via-accent-500/10 to-transparent blur-2xl sm:-inset-x-10"
      />

      <div className="relative animate-fade-up overflow-hidden rounded-2xl border border-line-strong bg-surface/90 text-left shadow-[0_50px_120px_-44px_rgba(2,6,23,0.95)] backdrop-blur-xl" style={{ animationDelay: "220ms" }}>
        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-line bg-surface-2/70 px-4 py-3">
          <div className="flex shrink-0 gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
            <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          </div>
          <div className="mx-auto flex h-7 w-full max-w-[280px] items-center justify-center gap-1.5 rounded-lg border border-line bg-app-deep/70 px-3 font-mono text-[10.5px] font-medium text-faint sm:max-w-sm sm:text-[11px]">
            <Braces size={11} className="shrink-0 text-amber-400" />
            <span className="truncate">devtoolkit.app/tools/json-formatter</span>
          </div>
          <span className="hidden shrink-0 items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Valid
          </span>
        </div>

        <div className="grid md:grid-cols-2">
          {/* Mock code pane */}
          <div className="border-b border-line p-5 sm:p-6 md:border-b-0 md:border-r">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-faint">input.json</p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={12} strokeWidth={2.6} />
                Formatted
              </span>
            </div>
            <pre className="overflow-hidden font-mono text-[11.5px] leading-[1.95] sm:text-[12.5px]">
              <code>
                <span className="text-slate-500">{"{"}</span>
                {"\n  "}
                <span className="text-[#93c5fd]">"toolkit"</span>
                <span className="text-slate-400">: </span>
                <span className="text-[#86efac]">"DevToolkit"</span>
                <span className="text-slate-400">,</span>
                {"\n  "}
                <span className="text-[#93c5fd]">"tools"</span>
                <span className="text-slate-400">: [</span>
                <span className="text-[#86efac]">"JSON"</span>
                <span className="text-slate-400">, </span>
                <span className="text-[#86efac]">"UUID"</span>
                <span className="text-slate-400">, </span>
                <span className="text-[#86efac]">"QR"</span>
                <span className="text-slate-400">],</span>
                {"\n  "}
                <span className="text-[#93c5fd]">"free"</span>
                <span className="text-slate-400">: </span>
                <span className="text-[#c4b5fd]">true</span>
                <span className="text-slate-400">,</span>
                {"\n  "}
                <span className="text-[#93c5fd]">"speed"</span>
                <span className="text-slate-400">: </span>
                <span className="text-[#fbbf24]">0.42</span>
                <span className="text-slate-400">,</span>
                {"\n  "}
                <span className="text-[#93c5fd]">"privacy"</span>
                <span className="text-slate-400">: </span>
                <span className="text-[#86efac]">"100% local"</span>
                {"\n"}
                <span className="text-slate-500">{"}"}</span>
              </code>
            </pre>
          </div>

          {/* Mock side pane */}
          <div className="space-y-3 bg-app-deep/35 p-5 sm:p-6">
            <div className="flex gap-2">
              <span className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 text-[12.5px] font-bold text-white shadow-[0_12px_26px_-10px_rgba(37,99,235,0.9)]">
                <Zap size={14} strokeWidth={2.5} />
                Format &amp; Validate
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-muted">
                <Copy size={15} />
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-500/15 text-emerald-500">
                <Fingerprint size={15} />
              </span>
              <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-muted">
                550e8400-e29b-41d4-a716-446655440000
              </span>
              <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent-500/15 text-accent-500">
                <QrCode size={15} />
              </span>
              <span className="min-w-0 flex-1 truncate text-[11.5px] font-semibold text-muted">
                QR code rendered · 512px PNG / SVG
              </span>
              <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
            </div>

            <div className="rounded-xl border border-line bg-surface p-3.5">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-muted">Password strength</span>
                <span className="text-emerald-500">Very strong</span>
              </div>
              <div className="mt-2.5 flex gap-1.5">
                {[0, 1, 2, 3].map((segment) => (
                  <span
                    key={segment}
                    className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-emerald-500 to-brand-500"
                    style={{ opacity: 0.35 + segment * 0.2 }}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-2.5 text-[11.5px] font-bold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck size={15} />
              Processed locally — zero uploads
            </div>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div className="absolute -left-5 top-24 hidden animate-float items-center gap-2.5 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-[0_24px_60px_-20px_rgba(2,6,23,0.8)] backdrop-blur lg:flex">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500/15 text-emerald-500">
          <Fingerprint size={17} />
        </span>
        <span>
          <span className="block text-[12px] font-extrabold text-heading">UUID generated</span>
          <span className="block font-mono text-[10.5px] font-medium text-faint">in 3 ms · crypto secure</span>
        </span>
      </div>

      <div className="absolute -right-5 bottom-20 hidden animate-float-slow items-center gap-2.5 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-[0_24px_60px_-20px_rgba(2,6,23,0.8)] backdrop-blur lg:flex">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-500/15 text-accent-500">
          <QrCode size={17} />
        </span>
        <span>
          <span className="block text-[12px] font-extrabold text-heading">QR exported</span>
          <span className="block font-mono text-[10.5px] font-medium text-faint">PNG · SVG · copy</span>
        </span>
      </div>
    </div>
  );
}
