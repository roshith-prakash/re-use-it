import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuCheck, LuCopy } from "react-icons/lu";
import { componentsNav, snippetsNav } from "@/data/navigation";

const featuredComponents = [
  { name: "Modal", to: "/components/modal", desc: "Animated overlay dialog" },
  { name: "Date Picker", to: "/components/date-picker", desc: "Calendar dropdown input" },
  { name: "Combobox", to: "/components/combobox", desc: "Searchable select menu" },
  { name: "OTP Input", to: "/components/otp-input", desc: "Multi-digit verification" },
  { name: "Table", to: "/components/table", desc: "Responsive data table" },
  { name: "Drawer", to: "/components/drawer", desc: "Slide-over side panel" },
];

const featuredSnippets = [
  { name: "useDebounce", to: "/code-snippets/use-debounce", desc: "Debounce state & inputs" },
  { name: "Express Template", to: "/code-snippets/express-template", desc: "Ready-made server setup" },
  { name: "Regex Functions", to: "/code-snippets/regex", desc: "Common validation helpers" },
];

const Home = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = "Re-Use-it!";
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("npx reuseit add Modal");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
        {/* Hero */}
        <section className="space-y-6">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
            Re-Use-it!
          </h1>
          <p className="max-w-xl text-base leading-7 text-zinc-600 sm:text-lg dark:text-zinc-400">
            A collection of {componentsNav.length} reusable React components and{" "}
            {snippetsNav.length} TypeScript snippets built with Tailwind CSS v4.
            Copy the code, make it yours.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/components/getting-started"
              className="inline-flex h-9 items-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Get Started
            </Link>
            <Link
              to="/components/accordion"
              className="inline-flex h-9 items-center rounded-md border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              Components
            </Link>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-3 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              aria-label="Copy CLI command"
            >
              <span>npx reuseit add Modal</span>
              {copied ? (
                <LuCheck className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <LuCopy className="h-3.5 w-3.5 text-zinc-400" />
              )}
            </button>
          </div>
        </section>

        {/* Minimal Divider */}
        <hr className="my-16 border-zinc-200 dark:border-zinc-800" />

        {/* Components index */}
        <section>
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
              Components
            </h2>
            <Link
              to="/components/accordion"
              className="text-xs text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              View all {componentsNav.length} →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 md:grid-cols-3">
            {featuredComponents.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group block border-b border-zinc-100 pb-4 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:hover:border-zinc-700"
              >
                <p className="text-sm font-medium text-zinc-900 group-hover:underline dark:text-zinc-100">
                  {item.name}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Snippets index */}
        <section className="mt-14">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
              Code Snippets
            </h2>
            <Link
              to="/code-snippets"
              className="text-xs text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              View all {snippetsNav.length} →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-3">
            {featuredSnippets.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group block border-b border-zinc-100 pb-4 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:hover:border-zinc-700"
              >
                <p className="text-sm font-medium text-zinc-900 group-hover:underline dark:text-zinc-100">
                  {item.name}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
