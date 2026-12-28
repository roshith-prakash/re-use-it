"use client";

import { cn } from "@/lib/utils";
import { type ChangeEventHandler, useEffect, useState } from "react";
import { TiTick } from "react-icons/ti";

const Checkbox = ({
  value,
  name,
  id,
  onChange,
  checked: controlledChecked = false,
  className,
  disabled,
}: {
  value?: string;
  name?: string;
  id?: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  checked?: boolean;
  className?: string;
  disabled?: boolean;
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
        disabled={disabled}
        type="checkbox"
        className="hidden"
        value={value}
        name={name}
        checked={checked}
        onChange={onChange}
      />
      <button
        type="button"
        disabled={disabled}
        role="checkbox"
        aria-checked={checked}
        onClick={handleChange}
        className={cn(
          "border-darkbg disabled:text-darkbg disabled:bg-grey dark:border-darkmodetext bg-cta mx-2 h-5 w-5 cursor-pointer rounded border-2 text-white disabled:cursor-default",
          !checked && "bg-transparent text-transparent",
          className,
        )}
      >
        {checked && <TiTick />}
      </button>
    </div>
  );
};

export default Checkbox;
