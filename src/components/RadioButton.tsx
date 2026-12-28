"use client";

import { type ChangeEventHandler, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const RadioButton = ({
  value,
  id,
  onChange,
  checked: controlledChecked = false,
  className,
}: {
  value: string;
  id?: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  checked?: boolean;
  className?: string;
}) => {
  const [checked, setChecked] = useState<boolean>(controlledChecked);

  useEffect(() => {
    setChecked(controlledChecked);
  }, [controlledChecked]);

  const handleChange = () => {
    const newCheckedState = !checked;
    setChecked(newCheckedState);
    onChange({
      target: { value, checked: newCheckedState },
    } as React.ChangeEvent<HTMLInputElement>);
  };

  return (
    <div className="inline-block">
      <input
        id={id}
        type="radio"
        className="hidden"
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <button
        type="button"
        role="radio"
        aria-checked={checked}
        onClick={handleChange}
        className={cn(
          "border-cta dark:border-darkmodeCTA mx-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border-2 text-white transition-all",
          !checked && "bg-transparent",
          className,
        )}
      >
        {checked && (
          <div className="bg-cta dark:bg-darkmodeCTA rounded-xl p-1.5 transition-all" />
        )}
      </button>
    </div>
  );
};

export default RadioButton;
