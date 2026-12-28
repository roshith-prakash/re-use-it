import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  text: string | ReactNode;
  disabledText?: string;
};

const PrimaryButton = ({
  text,
  className,
  disabled,
  disabledText = "",
  type = "button",
  ...props
}: PrimaryButtonProps) => {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={cn(
        "bg-cta hover:bg-hovercta focus-visible:ring-cta/30 inline-flex h-10 w-fit min-w-14 cursor-pointer items-center justify-center rounded-lg px-4 text-sm font-medium text-white shadow-xs transition-colors focus:outline-hidden focus-visible:ring-2 disabled:cursor-not-allowed disabled:bg-zinc-400 disabled:hover:bg-zinc-400 dark:disabled:bg-zinc-700",
        className,
      )}
    >
      {disabled ? (disabledText.length > 0 ? disabledText : text) : text}
    </button>
  );
};

export default PrimaryButton;
