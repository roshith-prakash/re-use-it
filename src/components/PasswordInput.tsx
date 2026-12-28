"use client";

import { cn } from "@/lib/utils";
import { type InputHTMLAttributes, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

const PasswordInput = ({
  className,
  disabled,
  ...props
}: PasswordInputProps) => {
  const [display, setDisplay] = useState(false);

  return (
    <div className="relative w-full">
      <input
        {...props}
        disabled={disabled}
        type={display ? "text" : "password"}
        className={cn(
          "focus-visible:border-cta focus-visible:ring-cta/25 h-10 w-full rounded-lg border border-zinc-200 bg-white px-3.5 pr-10 text-sm text-zinc-900 shadow-xs transition-colors placeholder:text-zinc-400 focus:outline-hidden focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500",
          className,
        )}
      />
      <button
        type="button"
        disabled={disabled}
        aria-label={display ? "Hide password" : "Show password"}
        onClick={() => setDisplay((prev) => !prev)}
        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-zinc-400 transition-colors hover:text-zinc-700 disabled:cursor-not-allowed dark:hover:text-zinc-200"
      >
        {display ? <FaEye /> : <FaEyeSlash />}
      </button>
    </div>
  );
};

export default PasswordInput;
