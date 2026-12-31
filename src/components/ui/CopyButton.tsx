import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button, type ButtonProps } from "./Button";
import { useApp } from "../../context/AppContext";
import { cn } from "../../utils/cn";

/** Clipboard copy with a legacy fallback for non-secure contexts (file://). */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* try legacy path below */
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

interface CopyButtonProps extends Omit<ButtonProps, "onClick"> {
  text: string;
  label?: string;
  copiedLabel?: string;
  message?: string;
  onCopied?: () => void;
}

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  message = "Copied to clipboard",
  onCopied,
  className,
  variant = "secondary",
  size = "sm",
  ...props
}: CopyButtonProps) {
  const { notify } = useApp();
  const [copied, setCopied] = useState(false);
  const accessibleName =
    props["aria-label"] ?? (copied ? copiedLabel : label.trim() ? label : "Copy to clipboard");

  return (
    <Button
      variant={copied ? "primary" : variant}
      size={size}
      className={cn(copied && "!border-emerald-500 !bg-emerald-600 hover:!bg-emerald-500", className)}
      onClick={async () => {
        if (!text) {
          notify("There is nothing to copy yet", "info");
          return;
        }
        const ok = await copyText(text);
        if (ok) {
          setCopied(true);
          notify(message);
          onCopied?.();
          window.setTimeout(() => setCopied(false), 1600);
        } else {
          notify("Copy failed — select the text and copy manually", "error");
        }
      }}
      {...props}
      aria-label={accessibleName}
    >
      {copied ? <Check size={15} strokeWidth={2.8} /> : <Copy size={15} />}
      {copied ? copiedLabel : label}
    </Button>
  );
}
