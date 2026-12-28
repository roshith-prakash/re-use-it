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
        className="flex w-full cursor-pointer items-center justify-between gap-x-5 rounded-xl border-2 bg-white px-5 py-2 text-left dark:bg-transparent"
      >
        <span>
          {selected
            ? options.find((opt) => opt.value === selected)?.text || selected
            : placeholder}
        </span>
        <IoIosArrowDown
          className={cn("transition-transform", isOpen && "rotate-180")}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="dark:bg-secondarydarkbg absolute top-full left-0 z-10 mt-2 w-full overflow-hidden rounded-xl border-2 bg-white shadow-lg"
        >
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={selected === option.value}
              key={option.value}
              className={cn(
                "dark:hover:bg-darkbg block w-full cursor-pointer px-4 py-2 text-left hover:bg-gray-100",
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
