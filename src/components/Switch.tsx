import { cn } from "@/lib/utils";
import type { MouseEventHandler } from "react";

const Switch = ({
  checked,
  onChange,
  className,
  disabled,
}: {
  checked: boolean;
  onChange: MouseEventHandler<HTMLButtonElement>;
  className?: string;
  disabled?: boolean;
}) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className={cn(
        "focus-visible:ring-cta/30 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors focus:outline-hidden focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
        checked
          ? "bg-cta dark:bg-darkmodeCTA"
          : "bg-zinc-200 dark:bg-zinc-700",
        className,
      )}
    >
      <span
        className={cn(
          "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-xs transition-transform",
          checked ? "translate-x-5" : "translate-x-0",
        )}
      />
    </button>
  );
};

export default Switch;
