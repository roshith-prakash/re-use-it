"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

const Select = ({
  options,
  onChange,
  className,
  optionClassName,
  placeholder = "Select an option",
}: {
  options: { value: string; text?: string }[];
  onChange: (value: string) => void;
  className?: string;
  optionClassName?: string;
  placeholder?: string;
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selected, setSelected] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const handleSelect = (value: string) => {
    setSelected(value);
    onChange(value);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative min-w-3xs", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="focus-visible:border-cta focus-visible:ring-cta/25 flex h-10 w-full cursor-pointer items-center justify-between gap-x-4 rounded-lg border border-zinc-200 bg-white px-3.5 text-left text-sm text-zinc-900 shadow-xs transition-colors focus:outline-hidden focus-visible:ring-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
      >
        <span className={cn(!selected && "text-zinc-400 dark:text-zinc-500")}>
          {selected
            ? options.find((opt) => opt.value === selected)?.text || selected
            : placeholder}
        </span>
        <IoIosArrowDown
          className={cn(
            "shrink-0 text-zinc-400 transition-transform",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="dark:bg-secondarydarkbg absolute top-full left-0 z-20 mt-1.5 w-full overflow-hidden rounded-lg border border-zinc-200 bg-white p-1 shadow-lg dark:border-zinc-800"
        >
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={selected === option.value}
              key={option.value}
              className={cn(
                "block w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
                selected === option.value && "bg-zinc-100 font-medium dark:bg-zinc-800",
                optionClassName,
              )}
              onClick={() => handleSelect(option.value)}
            >
              {option.text || option.value}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Select;
