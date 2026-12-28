"use client";

import { cn } from "@/lib/utils";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

const Modal = ({
  isOpen,
  onClose,
  children,
  className,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}) => {
  const [isClosing, setIsClosing] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startClose = useCallback(() => {
    setIsClosing(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setIsMounted(false);
      setIsClosing(false);
      onClose();
    }, 200);
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setIsMounted(true);
      setIsClosing(false);
    } else if (isMounted) {
      startClose();
    }
  }, [isOpen, isMounted, startClose]);

  // Close on Escape key
  useEffect(() => {
    if (!isMounted) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") startClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMounted, startClose]);

  // Clear pending timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) startClose();
  };

  if (!isMounted) return null;

  return (
    <div
      className={cn(
        "dark:bg-darkbg/80 fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-opacity",
        isClosing ? "opacity-0" : "opacity-100",
      )}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={cn(
          "dark:bg-secondarydarkbg scroller relative max-h-[90%] w-auto max-w-[95%] min-w-xs overflow-y-auto rounded-xl border border-zinc-200 bg-white p-6 shadow-xl md:max-w-2xl md:min-w-sm dark:border-zinc-800",
          isClosing ? "animate-fadeOut" : "animate-fadeIn",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
