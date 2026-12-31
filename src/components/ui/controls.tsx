import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { cn } from "../../utils/cn";

/* ---------------------------------- Icon button --------------------------------- */

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { className, label, type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "inline-grid h-10 w-10 place-items-center rounded-xl text-muted transition-all duration-200 focus-ring hover:bg-surface-2 hover:text-ink active:scale-95",
        className,
      )}
      {...props}
    />
  );
});

/* -------------------------------------- Field ------------------------------------ */

interface FieldProps {
  label?: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, hint, className, children }: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {label ? (
        <label htmlFor={htmlFor} className="block text-[13px] font-bold text-ink">
          {label}
        </label>
      ) : null}
      {children}
      {hint ? <p className="text-xs leading-relaxed text-faint">{hint}</p> : null}
    </div>
  );
}

/* -------------------------------------- Toggle ----------------------------------- */

interface ToggleProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
}

export function Toggle({ id, checked, onChange, label, description }: ToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-0.5">
      <label htmlFor={id} className="min-w-0 cursor-pointer select-none">
        <span className="block text-[13.5px] font-semibold text-ink">{label}</span>
        {description ? <span className="mt-0.5 block text-xs leading-relaxed text-muted">{description}</span> : null}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 focus-ring",
          checked ? "bg-brand-600 shadow-[0_4px_14px_-4px_rgba(37,99,235,0.8)]" : "border border-line-strong bg-surface-3",
        )}
      >
        <span
          className={cn(
            "absolute left-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-white shadow-md transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            checked && "translate-x-5",
          )}
        />
      </button>
    </div>
  );
}

/* --------------------------------- Segmented control ----------------------------- */

export interface SegmentOption<T extends string> {
  value: T;
  label: ReactNode;
  icon?: LucideIcon;
}

interface SegmentedControlProps<T extends string> {
  options: Array<SegmentOption<T>>;
  value: T;
  onChange: (value: T) => void;
  className?: string;
  ariaLabel?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
  ariaLabel,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn("inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-line bg-app-deep/70 p-1", className)}
    >
      {options.map((option) => {
        const active = option.value === value;
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex h-8 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 text-[13px] font-bold transition-all duration-200 focus-ring sm:flex-none",
              active
                ? "bg-brand-600 text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.85)]"
                : "text-muted hover:bg-surface-2 hover:text-ink",
            )}
          >
            {Icon ? <Icon size={14} strokeWidth={2.4} /> : null}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------- Select ----------------------------------- */

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ className, children, ...props }, ref) {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn("input-base cursor-pointer appearance-none pr-10 font-medium", className)}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-faint"
        />
      </div>
    );
  },
);

/* ------------------------------------- Slider row -------------------------------- */

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  format?: (value: number) => string;
}

export function SliderRow({ label, value, min, max, step = 1, onChange, format }: SliderRowProps) {
  const progress = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <span className="text-[13px] font-bold text-ink">{label}</span>
        <span className="min-w-[3rem] rounded-md border border-line bg-surface-2 px-2 py-0.5 text-center font-mono text-[12px] font-bold text-link">
          {format ? format(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full outline-none focus-ring"
        style={{
          background: `linear-gradient(to right, #2563eb 0%, #8b5cf6 ${progress}%, var(--surface-3) ${progress}%, var(--surface-3) 100%)`,
        }}
        aria-label={label}
      />
    </div>
  );
}
