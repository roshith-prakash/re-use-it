"use client";

import { cn } from "@/lib/utils";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const AlertModal = ({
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

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!isMounted) return null;

  return (
    <div
      className={cn(
        "bg-darkbg/80 fixed inset-0 z-50 flex items-center justify-center transition-opacity",
        isClosing ? "opacity-0" : "opacity-100",
      )}
      role="alertdialog"
      aria-modal="true"
    >
      <div
        className={cn(
          "dark:bg-secondarydarkbg scroller relative max-h-[90%] w-auto max-w-[95%] min-w-xs overflow-y-auto rounded-xl border border-zinc-200 bg-white p-6 shadow-xl md:min-w-sm dark:border-zinc-800",
          isClosing ? "animate-fadeOut" : "animate-fadeIn",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
};

export default AlertModal;
