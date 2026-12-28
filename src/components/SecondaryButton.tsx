import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type SecondaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  text: string | ReactNode;
  disabledText?: string;
};

const SecondaryButton = ({
  text,
  className,
  disabled,
  disabledText = "",
  type = "button",
  ...props
}: SecondaryButtonProps) => {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={cn(
        "focus-visible:ring-cta/30 inline-flex h-10 w-fit min-w-14 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-900 shadow-xs transition-colors hover:bg-zinc-50 focus:outline-hidden focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900",
        className,
      )}
    >
      {disabled ? (disabledText.length > 0 ? disabledText : text) : text}
    </button>
  );
};

export default SecondaryButton;
