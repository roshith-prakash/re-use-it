import { useEffect, useState } from "react";
import { CodeBlock, Select } from "@/components";

const SelectCode = `"use client";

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

export default Select;`;

const usingCode = `import  Select  from "./Select";
import { useState } from "react"

const App = () => {
  const [selectedOption, setSelectedOption] = useState<string>("");

  return (
    <>
      <Select
        options={[
          { text: "Option A", value: "A" },
          { text: "Option B", value: "B" },
          { text: "Option C", value: "C" },
          { text: "Option D", value: "D" },
          { text: "Option E", value: "E" },
          { text: "Option F", value: "F" },
        ]}
        placeholder="Select your option!"
        onChange={(value) => setSelectedOption(value)}
      />
    </>
  );
}
`;

const SelectComponent = () => {
  const [codeWindow, setCodeWindow] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "Select | Re-Use-it!";
  }, []);

  return (
    <div className="dark:bg-darkbg min-h-screen p-10 dark:text-white">
      <h1 className="text-4xl font-medium">Select</h1>
      <h2 className="py-5">A styled select component.</h2>
      <div className="mx-auto my-20 flex flex-wrap items-center justify-center gap-8 rounded-xl px-5 py-10 shadow-lg md:w-fit md:min-w-lg md:px-20 dark:shadow dark:shadow-white">
        <Select
          options={[
            { text: "Option A", value: "A" },
            { text: "Option B", value: "B" },
            { text: "Option C", value: "C" },
            { text: "Option D", value: "D" },
            { text: "Option E", value: "E" },
            { text: "Option F", value: "F" },
          ]}
          placeholder="Select your option!"
          onChange={(value) => console.log("Selected Option: ", value)}
        />
      </div>

      {/* Installation Section */}
      <div>
        <p className="mt-10 text-2xl font-semibold">Installation</p>
        <div className="my-10 flex gap-5">
          <button
            onClick={() => setCodeWindow(false)}
            className={`${!codeWindow ? "bg-grey dark:bg-white/14" : "bg-transparent"} cursor-pointer rounded px-4 py-2 transition-all`}
          >
            CLI
          </button>
          <button
            onClick={() => setCodeWindow(true)}
            className={`${codeWindow ? "bg-grey dark:bg-white/14" : "bg-transparent"} cursor-pointer rounded px-4 py-2 transition-all`}
          >
            Manual
          </button>
        </div>
        {codeWindow ? (
          <div>
            <h3 className="py-2 pl-1 italic">
              Copy and save the component as Select.tsx
            </h3>
            <CodeBlock code={SelectCode} language="tsx" />
          </div>
        ) : (
          <div>
            <h3 className="py-2 pl-1 italic">
              Add the component using the Re-use-it! CLI.
            </h3>
            <CodeBlock code={`npx reuseit add Select`} language="bash" />
          </div>
        )}
      </div>

      {/* Props Documentation */}
      <div className="py-14">
        <p className="text-2xl font-semibold">Props</p>
        <ul className="mt-8 list-disc py-2 pl-8 leading-8">
          <li>
            <b>
              options (Array {"{value:'SomeValue',text:'SomeText'}"}, required):
            </b>{" "}
            The options to be displayed in the select component.
          </li>
          <li>
            <b>onChange (function, required):</b> The function to be executed
            when the value in the input is selected.
          </li>
          <li>
            <b>placeholder (string, optional):</b> The placeholder text to be
            displayed when an option is not selected.
          </li>
          <li>
            <b>className (string, optional):</b> To override default styles of
            the select component.
          </li>
          <li>
            <b>optionClassName (string, optional):</b> To override default
            styles of the options.
          </li>
        </ul>
      </div>

      {/* Usage Section */}
      <p className="text-2xl font-semibold">Usage</p>
      <h3 className="mt-8 py-2 pl-1 italic">App.tsx</h3>
      <CodeBlock code={usingCode} language="tsx" />
    </div>
  );
};

export default SelectComponent;
