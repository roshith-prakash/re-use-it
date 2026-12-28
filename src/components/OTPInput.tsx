"use client";

import { cn } from "@/lib/utils";
import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";

const OTPInput = ({
  length = 4,
  value = "",
  onChange,
  className,
}: {
  length: 4 | 6;
  value: string;
  onChange: (otp: string) => void;
  className?: string;
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (inputValue: string, index: number) => {
    const char = inputValue.slice(-1);
    const updatedOtp = Array.from({ length }, (_, i) => value[i] || "");
    updatedOtp[index] = char;
    onChange(updatedOtp.join(""));

    if (char && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      const updatedOtp = Array.from({ length }, (_, i) => value[i] || "");
      if (value[index]) {
        updatedOtp[index] = "";
        onChange(updatedOtp.join(""));
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, length).split("");
    const updatedOtp = Array.from({ length }, (_, i) => pasteData[i] || "");
    onChange(updatedOtp.join(""));

    const focusIndex = Math.min(pasteData.length, length - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  return (
    <div className="flex gap-2">
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${index + 1}`}
          maxLength={1}
          value={value[index] || ""}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          className={cn(
            "focus-visible:border-cta focus-visible:ring-cta/25 h-10 w-10 rounded-lg border border-zinc-200 bg-white text-center font-mono text-base font-medium text-zinc-900 shadow-xs transition-colors focus:outline-hidden focus-visible:ring-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100",
            className,
          )}
        />
      ))}
    </div>
  );
};

export default OTPInput;
