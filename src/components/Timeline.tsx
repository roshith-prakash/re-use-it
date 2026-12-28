import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const Timeline = ({
  isLast,
  isFilled,
  children,
  className,
  lineClassName,
}: {
  isLast: boolean;
  isFilled: boolean;
  children: ReactNode;
  className?: string;
  lineClassName?: string;
}) => {
  return (
    <div className="flex gap-x-4">
      {/* Marker & connector */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            "border-cta dark:border-darkmodeCTA mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 transition-colors",
            isFilled ? "bg-cta dark:bg-darkmodeCTA" : "bg-white dark:bg-zinc-950",
            className,
          )}
        />
        {!isLast && (
          <div
            className={cn(
              "mt-1.5 min-h-8 w-px flex-1 bg-zinc-200 dark:bg-zinc-800",
              lineClassName,
            )}
          />
        )}
      </div>
      {/* Content */}
      <div className="pb-6">{children}</div>
    </div>
  );
};

export default Timeline;
