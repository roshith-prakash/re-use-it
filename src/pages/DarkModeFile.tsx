import { useEffect, useState } from "react";
import { CodeBlock } from "@/components";
import { FrameworkTabs } from "@/usedComponents";

const DarkModeContextCode = `"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ContextValue = {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
};

const DarkModeContext = createContext<null | ContextValue>(null);

export const DarkModeProvider = ({ children }: { children: ReactNode }) => {
  // Initialize to false for SSR safety (avoids localStorage ReferenceError & hydration mismatch)
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Sync saved preference once mounted on the client
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setIsDarkMode(true);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode, hydrated]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useDarkMode = () => {
  return useContext(DarkModeContext);
};`;

const usingViteCode = `import { DarkModeProvider } from "@/context/DarkModeContext";

const App = () => {
  return (
    <DarkModeProvider>
      {/* Wrap your app with DarkModeProvider */}
    </DarkModeProvider>
  );
};`;

const usingNextCode = `import { DarkModeProvider } from "@/context/DarkModeContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <DarkModeProvider>{children}</DarkModeProvider>
      </body>
    </html>
  );
}`;

const usingDarkMode = `"use client";

import { useDarkMode, type ContextValue } from "@/context/DarkModeContext";

const ThemeToggle = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode() as ContextValue;
  return (
    <button type="button" onClick={toggleDarkMode}>
      {isDarkMode ? "Light Mode" : "Dark Mode"}
    </button>
  );
};`;

const DarkModeFile = () => {
  const [framework, setFramework] = useState<"vite" | "next">("vite");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "Dark Mode Context | Re-Use-it!";
  }, []);

  return (
    <div className="dark:bg-darkbg min-h-screen p-10 dark:text-white">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-4xl font-medium">Dark Mode Context</h1>
        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          SSR-safe
        </span>
      </div>
      <h2 className="py-5">
        Context to manage dark mode safely across Vite and Next.js App Router
        without hydration mismatches or <code>localStorage</code> errors on the
        server.
      </h2>

      <h3 className="py-4 pl-1 italic">src/context/DarkModeContext.tsx</h3>
      <CodeBlock code={DarkModeContextCode} language="tsx" />

      <FrameworkTabs
        value={framework}
        onChange={setFramework}
        className="mt-8 mb-6"
      />

      <h3 className="py-2 pl-1 italic">
        {framework === "vite" ? "src/App.tsx" : "src/app/layout.tsx"}
      </h3>
      <CodeBlock
        code={framework === "vite" ? usingViteCode : usingNextCode}
        language="tsx"
      />

      <h3 className="mt-8 py-2 pl-1 italic">ThemeToggle.tsx</h3>
      <CodeBlock code={usingDarkMode} language="tsx" />
    </div>
  );
};

export default DarkModeFile;
