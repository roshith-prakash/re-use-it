"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

const DatePicker = ({
  value,
  onDateSelect,
  className,
  calendarClassName,
  placeholder = "Select a date",
  minDate,
  maxDate,
}: {
  value?: Date | null;
  onDateSelect: (date: Date | null) => void;
  className?: string;
  calendarClassName?: string;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(value ?? null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() =>
    (value ?? new Date()).getMonth(),
  );
  const [currentYear, setCurrentYear] = useState(() =>
    (value ?? new Date()).getFullYear(),
  );
  const [scrollYear, setScrollYear] = useState(() =>
    (value ?? new Date()).getFullYear(),
  );
  const [isYearPickerOpen, setIsYearPickerOpen] = useState(false);
  const [isMonthPickerOpen, setIsMonthPickerOpen] = useState(false);

  const ref = useRef<HTMLDivElement | null>(null);
  const currentYearRef = useRef(currentYear);
  currentYearRef.current = currentYear;

  // Sync controlled value changes from parent
  useEffect(() => {
    if (value !== undefined) {
      setSelectedDate(value);
      if (value) {
        setCurrentMonth(value.getMonth());
        setCurrentYear(value.getFullYear());
        setScrollYear(value.getFullYear());
      }
    }
  }, [value]);

  // Close dropdown on outside click (uses ref to avoid stale currentYear closure)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
        setIsMonthPickerOpen(false);
        setIsYearPickerOpen(false);
        setScrollYear(currentYearRef.current);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCalendarOpen(false);
        setIsMonthPickerOpen(false);
        setIsYearPickerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isDateDisabled = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    if (minDate && date < new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate())) {
      return true;
    }
    if (maxDate && date > new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate())) {
      return true;
    }
    return false;
  };

  const handleDateClick = (day: number) => {
    if (isDateDisabled(day)) return;
    const newSelectedDate = new Date(currentYear, currentMonth, day);
    setSelectedDate(newSelectedDate);
    setIsCalendarOpen(false);
    onDateSelect(newSelectedDate);
  };

  const handleArrowClick = (direction: "prev" | "next") => {
    if (isYearPickerOpen) {
      setScrollYear((prev) => (direction === "next" ? prev + 12 : prev - 12));
    } else if (direction === "next") {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear((prev) => prev + 1);
      } else {
        setCurrentMonth((prev) => prev + 1);
      }
    } else {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear((prev) => prev - 1);
      } else {
        setCurrentMonth((prev) => prev - 1);
      }
    }
  };

  const getCalendarDays = (): (number | null)[] => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    return [
      ...Array<null>(firstDay).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
  };

  const today = new Date();
  const isToday = (day: number) =>
    today.getDate() === day &&
    today.getMonth() === currentMonth &&
    today.getFullYear() === currentYear;

  return (
    <div ref={ref} className="relative">
      <div className="relative flex items-center">
        <input
          type="text"
          readOnly
          value={selectedDate ? selectedDate.toLocaleDateString() : ""}
          onClick={() => setIsCalendarOpen((prev) => !prev)}
          placeholder={placeholder}
          aria-expanded={isCalendarOpen}
          className={cn(
            "focus-visible:border-cta focus-visible:ring-cta/25 h-10 w-full cursor-pointer rounded-lg border border-zinc-200 bg-white px-3.5 pr-9 text-sm text-zinc-900 shadow-xs transition-colors placeholder:text-zinc-400 focus:outline-hidden focus-visible:ring-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500",
            className,
          )}
        />
        {selectedDate && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedDate(null);
              onDateSelect(null);
            }}
            aria-label="Clear date"
            className="absolute right-2.5 cursor-pointer rounded px-1 text-xs text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            ✕
          </button>
        )}
      </div>

      {isCalendarOpen && (
        <div
          className={cn(
            "dark:bg-secondarydarkbg absolute z-20 mt-2 w-72 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800",
            calendarClassName,
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm font-medium dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => handleArrowClick("prev")}
              aria-label="Previous"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-zinc-600 hover:bg-zinc-200/70 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <MdKeyboardArrowLeft className="text-lg" />
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setIsMonthPickerOpen((prev) => !prev);
                  setIsYearPickerOpen(false);
                }}
                className="cursor-pointer rounded-md px-2 py-1 hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
              >
                {new Date(currentYear, currentMonth).toLocaleString("default", {
                  month: "long",
                })}
              </button>
              <button
                type="button"
                onClick={() => {
                  setScrollYear(currentYear);
                  setIsYearPickerOpen((prev) => !prev);
                  setIsMonthPickerOpen(false);
                }}
                className="cursor-pointer rounded-md px-2 py-1 hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
              >
                {currentYear}
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleArrowClick("next")}
              aria-label="Next"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-zinc-600 hover:bg-zinc-200/70 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <MdKeyboardArrowRight className="text-lg" />
            </button>
          </div>

          {/* Year picker */}
          {isYearPickerOpen && (
            <div className="grid grid-cols-3 gap-1.5 p-3">
              {Array.from({ length: 12 }, (_, index) => {
                const yearOption = scrollYear - 6 + index;
                return (
                  <button
                    key={yearOption}
                    type="button"
                    onClick={() => {
                      setCurrentYear(yearOption);
                      setIsYearPickerOpen(false);
                    }}
                    className={cn(
                      "cursor-pointer rounded-md py-1.5 text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800",
                      currentYear === yearOption &&
                        "bg-cta hover:bg-cta dark:bg-darkmodeCTA text-white dark:text-zinc-950",
                    )}
                  >
                    {yearOption}
                  </button>
                );
              })}
            </div>
          )}

          {/* Month picker */}
          {isMonthPickerOpen && (
            <div className="grid grid-cols-3 gap-1.5 p-3">
              {[
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
              ].map((month, index) => (
                <button
                  key={month}
                  type="button"
                  onClick={() => {
                    setCurrentMonth(index);
                    setIsMonthPickerOpen(false);
                  }}
                  className={cn(
                    "cursor-pointer rounded-md py-1.5 text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800",
                    currentMonth === index &&
                      "bg-cta hover:bg-cta dark:bg-darkmodeCTA text-white dark:text-zinc-950",
                  )}
                >
                  {month}
                </button>
              ))}
            </div>
          )}

          {/* Days grid */}
          {!isYearPickerOpen && !isMonthPickerOpen && (
            <div className="grid grid-cols-7 gap-1 p-3">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <div
                  key={day}
                  className="pb-1 text-center text-xs font-medium text-zinc-500 dark:text-zinc-400"
                >
                  {day}
                </div>
              ))}
              {getCalendarDays().map((day, index) => {
                if (day === null) return <div key={`empty-${index}`} />;
                const disabled = isDateDisabled(day);
                const selected =
                  selectedDate?.getDate() === day &&
                  selectedDate.getMonth() === currentMonth &&
                  selectedDate.getFullYear() === currentYear;
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleDateClick(day)}
                    className={cn(
                      "h-8 w-full cursor-pointer rounded-md text-center text-sm transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-35 dark:hover:bg-zinc-800",
                      isToday(day) &&
                        !selected &&
                        "font-semibold ring-1 ring-zinc-300 dark:ring-zinc-600",
                      selected &&
                        "bg-cta hover:bg-cta dark:bg-darkmodeCTA font-medium text-white dark:text-zinc-950",
                    )}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DatePicker;
