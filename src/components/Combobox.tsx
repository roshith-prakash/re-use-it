"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { IoIosArrowDown, IoIosSearch } from "react-icons/io";
import useDebounce from "@/utils/useDebounce";
import { cn } from "@/lib/utils";

const Combobox = ({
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
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 200);
  const [selected, setSelected] = useState<string | null>(null);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const ref = useRef<HTMLDivElement>(null);

  // Match against both label text and value
  const displayOptions = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    if (!q) return options;
    return options.filter((item) =>
      (item.text ?? item.value).toLowerCase().includes(q),
    );
  }, [debouncedSearch, options]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [displayOptions.length, isOpen]);

  const handleSelect = (value: string) => {
    if (value !== selected) {
      setSelected(value);
      onChange(value);
    }
    setSearch("");
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;
    if (e.key === "Escape") {
      setIsOpen(false);
      setSearch("");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        displayOptions.length ? (prev + 1) % displayOptions.length : 0,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        displayOptions.length
          ? (prev - 1 + displayOptions.length) % displayOptions.length
          : 0,
      );
    } else if (e.key === "Enter" && displayOptions[highlightedIndex]) {
      e.preventDefault();
      handleSelect(displayOptions[highlightedIndex].value);
    }
  };

  const selectedLabel = selected
    ? options.find((opt) => opt.value === selected)?.text || selected
    : placeholder;

  return (
    <div
      ref={ref}
      onKeyDown={handleKeyDown}
      className={cn("relative min-w-3xs", className)}
    >
      <button
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((prev) => !prev)}
        className="focus-visible:border-cta focus-visible:ring-cta/25 flex h-10 w-full cursor-pointer items-center justify-between gap-x-4 rounded-lg border border-zinc-200 bg-white px-3.5 text-left text-sm text-zinc-900 shadow-xs transition-colors focus:outline-hidden focus-visible:ring-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
      >
        <span className={cn(!selected && "text-zinc-400 dark:text-zinc-500")}>
          {selectedLabel}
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
          className="dark:bg-secondarydarkbg absolute top-full left-0 z-20 mt-1.5 w-full overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-lg dark:border-zinc-800"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative flex items-center border-b border-zinc-200 px-3 dark:border-zinc-800">
            <IoIosSearch className="h-4 w-4 shrink-0 text-zinc-400" />
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="h-9 w-full bg-transparent pl-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-hidden dark:text-zinc-100"
            />
          </div>

          <div role="listbox" className="max-h-60 overflow-y-auto p-1">
            {displayOptions.length === 0 ? (
              <p className="py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
                No results found.
              </p>
            ) : (
              displayOptions.map((option, index) => (
                <button
                  type="button"
                  role="option"
                  aria-selected={selected === option.value}
                  key={option.value}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={cn(
                    "block w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm transition-colors",
                    index === highlightedIndex
                      ? "bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50"
                      : "text-zinc-700 dark:text-zinc-300",
                    selected === option.value && "font-medium",
                    optionClassName,
                  )}
                  onClick={() => handleSelect(option.value)}
                >
                  {option.text || option.value}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Combobox;
