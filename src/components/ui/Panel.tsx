import type { HTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../utils/cn";

export function Panel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("card-surface overflow-hidden rounded-2xl", className)} {...props} />;
}

interface PanelHeaderProps {
  title: ReactNode;
  icon?: LucideIcon;
  actions?: ReactNode;
  subtitle?: ReactNode;
  className?: string;
}

export function PanelHeader({ title, icon: Icon, actions, subtitle, className }: PanelHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        {Icon ? (
          <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-lg bg-brand-500/12 text-brand-600 dark:text-brand-400">
            <Icon size={15} strokeWidth={2.4} />
          </span>
        ) : null}
        <div className="min-w-0">
          <h3 className="truncate text-[13px] font-extrabold uppercase tracking-[0.09em] text-ink">
            {title}
          </h3>
          {subtitle ? <p className="mt-0.5 text-xs font-normal normal-case tracking-normal text-muted">{subtitle}</p> : null}
        </div>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function PanelBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4 sm:p-5", className)} {...props} />;
}
