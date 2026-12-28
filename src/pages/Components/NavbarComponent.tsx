import { useEffect, useState } from "react";
import { CodeBlock } from "@/components";
import { FrameworkTabs } from "@/usedComponents";

const NavbarViteCode = `"use client";

import { useState } from "react";
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";
import { IoMoon, IoSunnySharp } from "react-icons/io5";
import { type ContextValue, useDarkMode } from "@/context/DarkModeContext";

const Navbar = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode() as ContextValue;
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (link: string) => {
    navigate(link);
    setOpen(false);
  };

  return (
    <nav className="dark:bg-darkbg relative z-2 flex items-center justify-between bg-white px-10 py-3 font-sans shadow-xl dark:text-white dark:shadow-md dark:shadow-white/30">
      <Link to="/" aria-label="Home">
        <img
          src="https://res.cloudinary.com/do8rpl9l4/image/upload/v1736843158/logodark_gs3pnp.png"
          alt="Logo"
          className="h-12 cursor-pointer"
        />
      </Link>

      {/* Desktop links */}
      <div className="hidden items-center gap-x-8 font-medium lg:flex">
        <Link
          to="/"
          className="hover:text-cta dark:hover:text-darkmodeCTA transition-all"
        >
          Home
        </Link>
      </div>

      {/* Theme toggle */}
      <button
        type="button"
        aria-label="Change Theme"
        className="hidden cursor-pointer lg:flex"
        onClick={toggleDarkMode}
      >
        {isDarkMode ? (
          <IoSunnySharp className="hover:text-darkmodeCTA text-2xl transition-all" />
        ) : (
          <IoMoon className="hover:text-cta text-2xl transition-all" />
        )}
      </button>

      {/* Mobile controls */}
      <div className="flex items-center gap-x-10 font-medium lg:hidden">
        <button
          type="button"
          className="cursor-pointer"
          aria-label="Change Theme"
          onClick={toggleDarkMode}
        >
          {isDarkMode ? (
            <IoSunnySharp className="hover:text-cta text-xl transition-all" />
          ) : (
            <IoMoon className="hover:text-cta text-xl transition-all" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer"
          aria-label="Open menu"
        >
          <RxHamburgerMenu className="text-xl" />
        </button>
      </div>

      {/* Drawer menu */}
      <div
        className={\`dark:bg-darkbg scroller fixed top-0 right-0 z-50 h-screen w-full overflow-y-auto bg-white pb-6 text-center text-xl shadow-md transition-all duration-500 md:text-lg \${
          open ? "translate-x-0" : "translate-x-full"
        }\`}
        role="dialog"
        aria-modal="true"
        aria-label="Drawer Menu"
      >
        <div className="mb-14 flex items-center justify-between px-10 pt-3.5">
          <button
            type="button"
            onClick={() => handleSearch("/")}
            aria-label="Home"
          >
            <img src="Your Logo" alt="Logo" className="h-12 cursor-pointer" />
          </button>
          <RxCross2
            onClick={() => setOpen(false)}
            className="hover:text-cta cursor-pointer text-2xl transition-all"
            aria-label="Close menu"
          />
        </div>

        <div className="mt-20 flex flex-col items-center gap-y-12 px-8 text-xl font-medium">
          <button
            type="button"
            onClick={() => handleSearch("/")}
            className="hover:text-cta w-fit cursor-pointer transition-all"
          >
            Home
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;`;

const NavbarNextCode = `"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";
import { IoMoon, IoSunnySharp } from "react-icons/io5";
import { type ContextValue, useDarkMode } from "@/context/DarkModeContext";

const Navbar = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode() as ContextValue;
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleSearch = (link: string) => {
    router.push(link);
    setOpen(false);
  };

  return (
    <nav className="dark:bg-darkbg relative z-2 flex items-center justify-between bg-white px-10 py-3 font-sans shadow-xl dark:text-white dark:shadow-md dark:shadow-white/30">
      <Link href="/" aria-label="Home">
        <img
          src="https://res.cloudinary.com/do8rpl9l4/image/upload/v1736843158/logodark_gs3pnp.png"
          alt="Logo"
          className="h-12 cursor-pointer"
        />
      </Link>

      {/* Desktop links */}
      <div className="hidden items-center gap-x-8 font-medium lg:flex">
        <Link
          href="/"
          className="hover:text-cta dark:hover:text-darkmodeCTA transition-all"
        >
          Home
        </Link>
      </div>

      {/* Theme toggle */}
      <button
        type="button"
        aria-label="Change Theme"
        className="hidden cursor-pointer lg:flex"
        onClick={toggleDarkMode}
      >
        {isDarkMode ? (
          <IoSunnySharp className="hover:text-darkmodeCTA text-2xl transition-all" />
        ) : (
          <IoMoon className="hover:text-cta text-2xl transition-all" />
        )}
      </button>

      {/* Mobile controls */}
      <div className="flex items-center gap-x-10 font-medium lg:hidden">
        <button
          type="button"
          className="cursor-pointer"
          aria-label="Change Theme"
          onClick={toggleDarkMode}
        >
          {isDarkMode ? (
            <IoSunnySharp className="hover:text-cta text-xl transition-all" />
          ) : (
            <IoMoon className="hover:text-cta text-xl transition-all" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer"
          aria-label="Open menu"
        >
          <RxHamburgerMenu className="text-xl" />
        </button>
      </div>

      {/* Drawer menu */}
      <div
        className={\`dark:bg-darkbg scroller fixed top-0 right-0 z-50 h-screen w-full overflow-y-auto bg-white pb-6 text-center text-xl shadow-md transition-all duration-500 md:text-lg \${
          open ? "translate-x-0" : "translate-x-full"
        }\`}
        role="dialog"
        aria-modal="true"
        aria-label="Drawer Menu"
      >
        <div className="mb-14 flex items-center justify-between px-10 pt-3.5">
          <button
            type="button"
            onClick={() => handleSearch("/")}
            aria-label="Home"
          >
            <img src="Your Logo" alt="Logo" className="h-12 cursor-pointer" />
          </button>
          <RxCross2
            onClick={() => setOpen(false)}
            className="hover:text-cta cursor-pointer text-2xl transition-all"
            aria-label="Close menu"
          />
        </div>

        <div className="mt-20 flex flex-col items-center gap-y-12 px-8 text-xl font-medium">
          <button
            type="button"
            onClick={() => handleSearch("/")}
            className="hover:text-cta w-fit cursor-pointer transition-all"
          >
            Home
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;`;

const usingCode = `import Navbar from "@/components/Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}`;

const NavbarCodeComponent = () => {
  const [codeWindow, setCodeWindow] = useState(false);
  const [framework, setFramework] = useState<"vite" | "next">("vite");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "Navbar | Re-Use-it!";
  }, []);

  return (
    <div className="dark:bg-darkbg min-h-screen p-10 dark:text-white">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-4xl font-medium">Navbar</h1>
        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          Client Component
        </span>
      </div>
      <h2 className="py-5">A navigation bar with a mobile drawer.</h2>

      {/* Installation */}
      <div>
        <p className="mt-8 text-2xl font-semibold">Installation</p>
        <div className="my-6 flex gap-2">
          <button
            type="button"
            onClick={() => setCodeWindow(false)}
            className={`${!codeWindow ? "bg-zinc-100 font-medium dark:bg-zinc-800" : "bg-transparent text-zinc-600 dark:text-zinc-400"} cursor-pointer rounded-md px-3.5 py-1.5 text-sm transition-colors`}
          >
            CLI
          </button>
          <button
            type="button"
            onClick={() => setCodeWindow(true)}
            className={`${codeWindow ? "bg-zinc-100 font-medium dark:bg-zinc-800" : "bg-transparent text-zinc-600 dark:text-zinc-400"} cursor-pointer rounded-md px-3.5 py-1.5 text-sm transition-colors`}
          >
            Manual
          </button>
        </div>

        {codeWindow ? (
          <div>
            <FrameworkTabs
              value={framework}
              onChange={setFramework}
              className="mb-4"
            />
            <h3 className="py-2 pl-1 italic">
              Copy and save as components/Navbar.tsx
            </h3>
            <CodeBlock
              code={framework === "vite" ? NavbarViteCode : NavbarNextCode}
              language="tsx"
            />
          </div>
        ) : (
          <div>
            <h3 className="py-2 pl-1 italic">
              Add the component using the Re-use-it! CLI.
            </h3>
            <CodeBlock code={`npx reuseit add Navbar`} language="bash" />
          </div>
        )}
      </div>

      {/* Usage */}
      <p className="mt-10 text-2xl font-semibold">Usage</p>
      <h3 className="mt-4 py-2 pl-1 italic">App.tsx / layout.tsx</h3>
      <CodeBlock code={usingCode} language="tsx" />
    </div>
  );
};

export default NavbarCodeComponent;
