import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const Card = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "dark:bg-secondarydarkbg overflow-hidden rounded-xl border border-zinc-200 bg-white p-5 shadow-xs transition-shadow duration-200 hover:shadow-md dark:border-zinc-800",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Card;
