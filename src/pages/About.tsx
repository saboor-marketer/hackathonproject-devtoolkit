import { Link } from "react-router-dom";
import {
  Terminal,
  ArrowRight,
  ShieldCheck,
  Gauge,
  Boxes,
  HeartHandshake,
  Code2,
  Layers,
  Lock,
  Rocket,
} from "lucide-react";
import { TOOLS } from "../data/tools";
import { Reveal } from "../components/ui/Reveal";
import { buttonClass } from "../components/ui/Button";

const VALUES = [
  {
    icon: Gauge,
    title: "Speed as a feature",
    text: "Every interaction is designed to feel instant. No loading spinners for tasks your device can do in milliseconds.",
    accent: "#2563EB",
  },
  {
    icon: Lock,
    title: "Privacy by architecture",
    text: "Tools execute client-side. There is no backend collecting your JSON, passwords, URLs, or generated codes.",
    accent: "#10B981",
  },
  {
    icon: Boxes,
    title: "One consistent workspace",
    text: "Learn one layout — editor, actions, output — and it works the same across all eight utilities.",
    accent: "#8B5CF6",
  },
  {
    icon: HeartHandshake,
    title: "Built for real developers",
    text: "Opinionated defaults, keyboard-friendly flows, honest feedback, and export options instead of lock-in.",
    accent: "#F43F5E",
  },
];

const STACK = [
  "React 19",
  "TypeScript",
  "Vite",
  "Tailwind CSS v4",
  "React Router",
  "Lucide Icons",
  "Web Crypto API",
  "qrcode",
];

export default function About() {
  return (
    <div className="container-app py-12 lg:py-16">
      {/* Intro */}
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-accent-600 shadow-[0_22px_50px_-18px_rgba(37,99,235,0.9)]">
            <Terminal size={30} strokeWidth={2.4} className="text-white" />
          </span>
          <p className="mt-7 text-[11px] font-extrabold uppercase tracking-[0.28em] text-brand-600 dark:text-brand-400">
            About DevToolkit
          </p>
          <h1 className="mt-3 text-balance text-3xl font-black leading-[1.12] tracking-[-0.03em] text-heading sm:text-[46px]">
            Developer tools should be <span className="gradient-text">instant, private &amp; beautiful.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-[15.5px] leading-[1.8] text-muted">
            DevToolkit is an all-in-one utility platform for developers, programmers, students, and
            freelancers. We bundle the everyday helpers you constantly switch tabs for — formatters,
            generators, encoders, converters, and optimizers — into a single, focused workspace.
          </p>
        </div>
      </Reveal>

      {/* Story + mission */}
      <div className="mt-14 grid items-stretch gap-5 lg:mt-20 lg:grid-cols-2">
        <Reveal className="h-full">
          <div className="card-surface flex h-full flex-col rounded-3xl p-7 sm:p-9">
            <h2 className="text-xl font-extrabold tracking-tight text-heading sm:text-2xl">Our story</h2>
            <div className="mt-5 space-y-4 text-[14.5px] leading-[1.85] text-muted">
              <p>
                DevToolkit started with a simple frustration: formatting JSON in one tab, generating UUIDs
                in another, encoding Base64 in a third — each site covered in ads, cookie banners, and
                unpredictable layouts.
              </p>
              <p>
                We believe the small, repetitive tasks of development deserve a home that respects your
                time and your data. Every tool here is built as a dedicated, maintainable module with a
                consistent interface, so new utilities can be added and tested independently.
              </p>
              <p>
                Whether you are debugging a payload at 2 AM, preparing a class demo, or shipping a
                freelance project, DevToolkit aims to be the first place you open — and the last tab you
                need.
              </p>
            </div>
            <div className="mt-auto flex flex-wrap gap-2.5 pt-7">
              <Link to="/tools" className={buttonClass("primary", "lg")}>
                <Rocket size={17} />
                Open the toolkit
              </Link>
              <Link to="/favorites" className={buttonClass("secondary", "lg")}>
                <HeartHandshake size={17} />
                Your favorites
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="h-full">
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600 p-7 shadow-[0_44px_90px_-42px_rgba(37,99,235,0.95)] sm:p-9">
            <div
              aria-hidden
              className="bg-app-grid absolute inset-0 opacity-35"
              style={{ maskImage: "radial-gradient(ellipse at top right, black 20%, transparent 70%)" }}
            />
            <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
            <div className="relative">
              <p className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.24em] text-blue-100">
                <ShieldCheck size={15} />
                Our commitment
              </p>
              <h2 className="mt-4 text-2xl font-black leading-snug tracking-tight text-white sm:text-[28px]">
                Your data stays on your device. Always.
              </h2>
              <ul className="mt-7 space-y-4">
                {[
                  "No accounts, no sign-up, no personal data collected.",
                  "No server-side processing of your inputs or generated secrets.",
                  "Favorites and theme preferences live in your browser's local storage.",
                  "Transparent, modular code — each utility is isolated for easy review.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14.5px] font-medium leading-relaxed text-blue-50">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/20">
                      <ShieldCheck size={14} strokeWidth={2.8} className="text-white" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Values */}
      <div className="mt-16 lg:mt-24">
        <Reveal>
          <div className="mb-9 text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-accent-600 dark:text-accent-300">
              What we value
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-heading sm:text-4xl">
              Principles behind every pixel
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal key={value.title} delay={index * 80} className="h-full">
                <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[color:var(--accent-border)] hover:shadow-[0_28px_58px_-28px_var(--accent-glow)]"
                  style={
                    {
                      "--accent": value.accent,
                      "--accent-border": `${value.accent}66`,
                      "--accent-glow": `${value.accent}55`,
                    } as React.CSSProperties
                  }
                >
                  <span
                    className="grid h-12 w-12 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110"
                    style={{ color: value.accent, backgroundColor: `${value.accent}1a`, boxShadow: `inset 0 0 0 1px ${value.accent}30` }}
                  >
                    <Icon size={22} strokeWidth={2.1} />
                  </span>
                  <h3 className="mt-5 text-[16.5px] font-extrabold text-heading">{value.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.72] text-muted">{value.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Stack + tools index */}
      <div className="mt-16 grid gap-5 lg:mt-24 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="card-surface h-full rounded-3xl p-7 sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500/12 text-brand-600 dark:text-brand-400">
              <Layers size={22} />
            </span>
            <h2 className="mt-5 text-xl font-extrabold tracking-tight text-heading">Built with a modern stack</h2>
            <p className="mt-2.5 text-[14px] leading-[1.75] text-muted">
              A fast, type-safe, component-driven front end with all processing on the client.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-[12.5px] font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Code2 size={13} className="text-brand-500 dark:text-brand-400" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-3">
          <div className="card-surface h-full rounded-3xl p-7 sm:p-8">
            <h2 className="text-xl font-extrabold tracking-tight text-heading">Inside the toolkit</h2>
            <p className="mt-2.5 text-[14px] leading-[1.75] text-muted">
              Eight dedicated workspaces, each implemented as its own isolated module.
            </p>
            <ul className="mt-5 divide-y divide-line">
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <li key={tool.id}>
                    <Link
                      to={`/tools/${tool.id}`}
                      className="group flex items-center gap-4 py-3.5 transition-colors"
                    >
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-110"
                        style={{ color: tool.accent, backgroundColor: `${tool.accent}18`, boxShadow: `inset 0 0 0 1px ${tool.accent}2e` }}
                      >
                        <Icon size={18} strokeWidth={2.2} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14px] font-bold text-ink transition-colors group-hover:text-link">
                          {tool.name}
                        </span>
                        <span className="block truncate text-[12.5px] text-muted">{tool.category}</span>
                      </span>
                      <ArrowRight
                        size={16}
                        className="shrink-0 text-faint transition-all duration-200 group-hover:translate-x-1 group-hover:text-link"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* Final CTA */}
      <Reveal>
        <div className="mt-16 flex flex-col items-center gap-5 rounded-3xl border border-line bg-surface px-6 py-12 text-center lg:mt-24">
          <h2 className="max-w-2xl text-balance text-2xl font-black tracking-tight text-heading sm:text-3xl">
            Ready to simplify your daily development?
          </h2>
          <p className="max-w-xl text-[14.5px] leading-relaxed text-muted">
            Jump into the complete toolkit — every utility is free, private, and ready the moment the page
            loads.
          </p>
          <Link to="/tools" className={buttonClass("primary", "lg", "mt-1")}>
            Explore All Tools
            <ArrowRight size={17} strokeWidth={2.6} />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
