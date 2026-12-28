import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { RxCross2 } from "react-icons/rx";

const Drawer = ({
  isOpen,
  children,
  onClose,
  direction = "right",
  className,
}: {
  isOpen: boolean;
  children: ReactNode;
  onClose: () => void;
  direction?: "top" | "bottom" | "left" | "right";
  className?: string;
}) => {
  const positionClasses =
    direction === "left"
      ? "inset-y-0 left-0 h-full border-r"
      : direction === "top"
        ? "inset-x-0 top-0 w-full border-b"
        : direction === "bottom"
          ? "inset-x-0 bottom-0 w-full border-t"
          : "inset-y-0 right-0 h-full border-l";

  const closedTranslate =
    direction === "top"
      ? "-translate-y-full"
      : direction === "bottom"
        ? "translate-y-full"
        : direction === "left"
          ? "-translate-x-full"
          : "translate-x-full";

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity"
          aria-hidden="true"
        />
      )}
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "dark:bg-darkbg fixed z-50 overflow-y-auto border-zinc-200 bg-white p-5 shadow-xl transition-transform duration-300 ease-out dark:border-zinc-800",
          positionClasses,
          isOpen ? "translate-x-0 translate-y-0" : closedTranslate,
          className,
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close drawer"
          className="absolute top-3.5 right-3.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
        >
          <RxCross2 className="text-base" />
        </button>
        {children}
      </div>
    </>
  );
};

export default Drawer;
