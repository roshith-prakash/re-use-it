import { useEffect, useState } from "react";
import { CodeBlock, OTPInput } from "@/components";

const InputCode = `"use client";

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
          aria-label={\`Digit \${index + 1}\`}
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

export default OTPInput;`;

const usingCode = `import  OTPInput  from "./OTPInput";
import { useState } from "react"

const App = () => {
 const [otp, setOtp] = useState<string>("".padEnd(6, ""));

  return (
  <>
     <OTPInput
          length={6} 
          value={otp} 
          onChange={(value) => setOtp(value)} 
          className="justify-center"
        />
  </> );
}`;

const OTPInputComponent = () => {
  const [otp, setOtp] = useState<string>("".padEnd(6, ""));
  const [codeWindow, setCodeWindow] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "OTP Input | Re-Use-it!";
  }, []);

  return (
    <div className="dark:bg-darkbg min-h-screen p-10 dark:text-white">
      <h1 className="text-4xl font-medium">OTP Input</h1>
      <h2 className="py-5">A styled OTP Input component.</h2>
      <div className="mx-auto my-20 flex flex-col items-center gap-8 rounded-xl px-5 py-10 shadow-lg md:w-fit md:min-w-lg md:px-20 dark:shadow dark:shadow-white">
        <OTPInput
          length={6}
          value={otp}
          onChange={(value) => setOtp(value)}
          className="justify-center"
        />
      </div>

      {/* Installation */}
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
              Copy and save the component as OTPInput.tsx
            </h3>
            <CodeBlock code={InputCode} language="tsx" />
          </div>
        ) : (
          <div>
            <h3 className="py-2 pl-1 italic">
              Add the component using the Re-use-it! CLI.
            </h3>
            <CodeBlock code={`npx reuseit add OTPInput`} language="bash" />
          </div>
        )}
      </div>

      {/* Props */}
      <div className="py-14">
        <p className="text-2xl font-semibold">Props</p>
        <ul className="mt-8 list-disc py-2 pl-8 leading-8">
          <li>
            <b>length (number, required):</b> The length of the OTP (supports 4
            or 6 characters).
          </li>
          <li>
            <b>value (string, required):</b> The full OTP value to be displayed
            in the input fields.
          </li>
          <li>
            <b>onChange (function, required):</b> Callback function to execute
            when the OTP value changes. It receives the updated OTP string as an
            argument.
          </li>
          <li>
            <b>className (string, optional):</b> To override default styles.
          </li>
        </ul>
      </div>

      {/* Usage */}
      <p className="text-2xl font-semibold">Usage</p>
      <h3 className="mt-8 py-2 pl-1 italic">App.tsx</h3>
      <CodeBlock code={usingCode} language="tsx" />
    </div>
  );
};

export default OTPInputComponent;
