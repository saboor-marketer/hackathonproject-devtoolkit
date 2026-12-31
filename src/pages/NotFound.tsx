import { Link } from "react-router-dom";
import { Terminal, Home, LayoutGrid } from "lucide-react";
import { buttonClass } from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-app flex min-h-[68vh] flex-col items-center justify-center py-20 text-center">
      <div className="relative animate-scale-in">
        <div
          aria-hidden
          className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-brand-500/30 to-accent-500/30 blur-2xl"
        />
        <span className="relative grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-brand-500 via-brand-600 to-accent-600 shadow-[0_24px_60px_-18px_rgba(37,99,235,0.9)]">
          <Terminal size={38} strokeWidth={2.4} className="text-white" />
        </span>
      </div>

      <p className="mt-9 font-mono text-[12px] font-bold uppercase tracking-[0.34em] text-brand-600 dark:text-brand-400">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-black tracking-[-0.03em] text-heading sm:text-[52px]">
        Command not found
      </h1>
      <p className="mt-4 max-w-md text-balance text-[15px] leading-[1.75] text-muted">
        The page or tool you opened doesn&apos;t exist or may have been moved. Let&apos;s get you back to
        the toolkit.
      </p>

      <div className="mt-9 flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:flex-row">
        <Link to="/" className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
          <Home size={17} strokeWidth={2.4} />
          Back to Home
        </Link>
        <Link to="/tools" className={buttonClass("secondary", "lg", "w-full sm:w-auto")}>
          <LayoutGrid size={17} />
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}
