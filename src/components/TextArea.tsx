import { cn } from "@/lib/utils";
import type { TextareaHTMLAttributes } from "react";

const TextArea = ({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  return (
    <textarea
      {...props}
      className={cn(
        "focus-visible:border-cta focus-visible:ring-cta/25 min-h-32 w-full rounded-lg border border-zinc-200 bg-white p-3.5 text-sm text-zinc-900 shadow-xs transition-colors placeholder:text-zinc-400 focus:outline-hidden focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500",
        className,
      )}
    />
  );
};

export default TextArea;
