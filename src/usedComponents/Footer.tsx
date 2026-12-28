import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa6";
import { RiNpmjsLine } from "react-icons/ri";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3 md:col-span-2">
            <Link
              to="/"
              className="font-exo inline-block text-lg font-semibold tracking-tight text-zinc-950 italic dark:text-zinc-50"
            >
              Re-Use-it!
            </Link>
            <p className="max-w-sm text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Reusable, accessible React components and practical TypeScript
              snippets styled with Tailwind CSS v4. Built to copy, customize,
              and own.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://github.com/roshith-prakash/re-use-it"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
                aria-label="GitHub repository"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                href="https://www.npmjs.com/package/reuseit"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
                aria-label="npm CLI package"
              >
                <RiNpmjsLine className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Docs */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
              Documentation
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link
                  to="/components/getting-started"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Introduction
                </Link>
              </li>
              <li>
                <Link
                  to="/components/packages"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Packages & Vite 8
                </Link>
              </li>
              <li>
                <Link
                  to="/components/tailwind-configuration"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Tailwind v4 Config
                </Link>
              </li>
              <li>
                <Link
                  to="/components/darkmode"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Dark Mode Context
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link
                  to="/components/modal"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Components
                </Link>
              </li>
              <li>
                <Link
                  to="/code-snippets/use-debounce"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Code Snippets
                </Link>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/reuseit"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Re-use-it CLI
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/roshith-prakash/re-use-it"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Contribute
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-zinc-200 pt-6 text-xs text-zinc-500 sm:flex-row dark:border-zinc-800 dark:text-zinc-400">
          <p>
            Built by{" "}
            <a
              href="https://github.com/roshith-prakash"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-zinc-800 underline underline-offset-4 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
            >
              roshith-prakash
            </a>
            . Open source on GitHub.
          </p>
          <p>Powered by Vite 8 & Tailwind CSS v4.3</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
