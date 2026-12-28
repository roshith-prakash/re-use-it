import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaGithub } from "react-icons/fa6";
import { RiNpmjsLine } from "react-icons/ri";
import {
  LuMenu,
  LuMoon,
  LuSearch,
  LuSun,
  LuX,
} from "react-icons/lu";
import { type ContextValue, useDarkMode } from "@/context/DarkModeContext";
import {
  componentsNav,
  gettingStartedNav,
  snippetsNav,
} from "@/data/navigation";
import CommandPalette from "./CommandPalette";

const Navbar = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode() as ContextValue;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavigate = (to: string) => {
    navigate(to);
    setMobileOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors ${
      isActive
        ? "font-medium text-zinc-950 dark:text-zinc-50"
        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand + Primary Links */}
          <div className="flex items-center gap-7">
            <Link
              to="/"
              className="font-exo text-lg font-semibold tracking-tight text-zinc-950 italic transition-opacity hover:opacity-80 dark:text-zinc-50"
            >
              Re-Use-it!
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              <NavLink to="/components/getting-started" className={navLinkClass}>
                Docs
              </NavLink>
              <NavLink to="/components/accordion" className={navLinkClass}>
                Components
              </NavLink>
              <NavLink to="/code-snippets" className={navLinkClass}>
                Snippets
              </NavLink>
            </nav>
          </div>

          {/* Right: Search Trigger + Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-8 w-52 cursor-pointer items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs text-zinc-500 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-800 sm:flex lg:w-64 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-200"
              aria-label="Search documentation"
            >
              <span className="flex items-center gap-2">
                <LuSearch className="h-3.5 w-3.5" />
                <span>Search docs...</span>
              </span>
              <kbd className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 sm:hidden dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              aria-label="Search documentation"
            >
              <LuSearch className="h-4 w-4" />
            </button>

            <div className="mx-1 hidden h-4 w-px bg-zinc-200 sm:block dark:bg-zinc-800" />

            <a
              href="https://www.npmjs.com/package/reuseit"
              target="_blank"
              rel="noreferrer"
              className="hidden h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 sm:flex dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              aria-label="Re-use-it CLI on npm"
            >
              <RiNpmjsLine className="h-5 w-5" />
            </a>

            <a
              href="https://github.com/roshith-prakash/re-use-it"
              target="_blank"
              rel="noreferrer"
              className="hidden h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 sm:flex dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              aria-label="GitHub repository"
            >
              <FaGithub className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={toggleDarkMode}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              aria-label="Toggle color theme"
            >
              {isDarkMode ? (
                <LuSun className="h-4 w-4" />
              ) : (
                <LuMoon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              aria-label="Open menu"
            >
              <LuMenu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-200 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Panel */}
        <div
          className={`fixed top-0 right-0 flex h-full w-full max-w-xs flex-col border-l border-zinc-200 bg-white shadow-xl transition-transform duration-300 ease-out dark:border-zinc-800 dark:bg-zinc-950 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-14 items-center justify-between border-b border-zinc-200 px-5 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => handleNavigate("/")}
              className="font-exo cursor-pointer text-base font-semibold text-zinc-950 italic dark:text-zinc-50"
            >
              Re-Use-it!
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              aria-label="Close menu"
            >
              <LuX className="h-4 w-4" />
            </button>
          </div>

          <div className="scroller flex-1 space-y-6 overflow-y-auto px-4 py-5">
            <div>
              <p className="mb-2 px-2 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Getting Started
              </p>
              <div className="space-y-0.5">
                {gettingStartedNav.map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => handleNavigate(item.to)}
                    className="block w-full cursor-pointer rounded-md px-2 py-1.5 text-left text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-50"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 px-2 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Components ({componentsNav.length})
              </p>
              <div className="space-y-0.5">
                {componentsNav.map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => handleNavigate(item.to)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-left text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-50"
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="bg-cta/10 text-cta dark:bg-darkmodeCTA/15 dark:text-darkmodeCTA rounded-full px-1.5 py-0.5 text-[10px] font-medium">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 px-2 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Code Snippets ({snippetsNav.length})
              </p>
              <div className="space-y-0.5">
                {snippetsNav.map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => handleNavigate(item.to)}
                    className="block w-full cursor-pointer rounded-md px-2 py-1.5 text-left text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-50"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
            <a
              href="https://github.com/roshith-prakash/re-use-it"
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              <FaGithub className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href="https://www.npmjs.com/package/reuseit"
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              <RiNpmjsLine className="h-4 w-4" />
              npm CLI
            </a>
          </div>
        </div>
      </div>

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
};

export default Navbar;
