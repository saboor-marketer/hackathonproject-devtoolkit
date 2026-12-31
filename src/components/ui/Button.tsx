import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "white";
type Size = "sm" | "md" | "lg" | "icon";

const BASE =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-200 focus-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[0_10px_28px_-10px_rgba(37,99,235,0.8),inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-brand-500 hover:shadow-[0_16px_36px_-10px_rgba(37,99,235,0.9)]",
  secondary:
    "border border-line-strong bg-surface-2 text-ink hover:border-[color:var(--line-strong)] hover:bg-surface-3",
  outline: "border border-line-strong bg-transparent text-ink hover:bg-surface-2",
  ghost: "text-muted hover:bg-surface-2 hover:text-ink",
  danger:
    "bg-rose-600 text-white shadow-[0_10px_26px_-10px_rgba(225,29,72,0.7)] hover:bg-rose-500",
  white: "bg-white text-brand-700 shadow-[0_14px_34px_-12px_rgba(2,6,23,0.5)] hover:bg-blue-50",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-[15px]",
  icon: "h-10 w-10",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={buttonClass(variant, size, className)}
      {...props}
    />
  );
});
