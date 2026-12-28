"use client";

import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { LuCheck, LuCopy } from "react-icons/lu";
import { type ContextValue, useDarkMode } from "@/context/DarkModeContext";

const languageMap: Record<string, string> = {
  js: "javascript",
  ts: "typescript",
  sh: "bash",
  shell: "bash",
  yml: "yaml",
  html: "markup",
};

const CodeBlock = ({ code, language }: { code: string; language: string }) => {
  const { isDarkMode } = useDarkMode() as ContextValue;
  const [copied, setCopied] = useState(false);

  const normalizedLang = languageMap[language.toLowerCase()] ?? language.toLowerCase();
  const trimmedCode = code.replace(/\n$/, "");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(trimmedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="group relative my-4 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute top-2.5 right-2.5 z-10 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-zinc-200 bg-white/90 text-zinc-500 opacity-80 transition-all hover:bg-zinc-100 hover:text-zinc-900 group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
        aria-label="Copy code"
        title={copied ? "Copied" : "Copy code"}
      >
        {copied ? (
          <LuCheck className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
        ) : (
          <LuCopy className="h-3.5 w-3.5" />
        )}
      </button>

      <Highlight
        theme={isDarkMode ? themes.oneDark : themes.github}
        code={trimmedCode}
        language={normalizedLang}
      >
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className="scroller overflow-x-auto px-4 py-3.5 pr-12 font-mono text-[13px] leading-relaxed"
            style={{ ...style, backgroundColor: "transparent", margin: 0 }}
          >
            <code className="block font-mono">
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
    </div>
  );
};

export default CodeBlock;
