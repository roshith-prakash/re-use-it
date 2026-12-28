import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CodeBlock } from "@/components";
import { FrameworkTabs } from "@/usedComponents";

const GettingStarted = () => {
  const [framework, setFramework] = useState<"vite" | "next">("vite");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "Getting Started | Re-Use-it!";
  }, []);

  return (
    <div className="min-h-screen px-8 py-10">
      <h1 className="text-4xl font-medium">
        Welcome to{" "}
        <span className="font-exo font-semibold text-nowrap italic">
          Re-use-it!
        </span>
      </h1>

      <p className="mt-6 leading-7 text-zinc-600 dark:text-zinc-400">
        Reusable, customizable React components and TypeScript snippets styled
        with Tailwind CSS v4.3. Works with both <strong>Vite 8</strong> and{" "}
        <strong>Next.js (App Router)</strong>.
      </p>

      <FrameworkTabs
        value={framework}
        onChange={setFramework}
        className="mt-8"
      />

      <ol className="mt-10 ml-5 list-outside list-decimal space-y-6 pb-10 leading-7">
        {framework === "vite" ? (
          <>
            <li>
              Create a new React + TypeScript project with Vite 8 (requires
              Node.js <code>20.19+</code> or <code>22.12+</code>):
              <CodeBlock
                code={`npm create vite@latest my-app -- --template react-ts
cd my-app`}
                language="bash"
              />
            </li>
            <li>
              Install packages and configure <code>vite.config.ts</code>. See{" "}
              <Link
                to="/components/packages"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                Packages
              </Link>{" "}
              for details (uses Vite 8's native{" "}
              <code>resolve.tsconfigPaths: true</code>).
            </li>
            <li>
              Add the <code>@/*</code> path alias to{" "}
              <code>tsconfig.app.json</code>:
              <CodeBlock
                code={`{
  "compilerOptions": {
    "baseUrl": "./",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}`}
                language="json"
              />
            </li>
          </>
        ) : (
          <>
            <li>
              Create a new Next.js 16 project with TypeScript, Tailwind CSS v4,
              and the App Router (the <code>@/*</code> path alias is configured
              automatically):
              <CodeBlock
                code={`npx create-next-app@latest my-app --ts --tailwind --app --src-dir
cd my-app`}
                language="bash"
              />
            </li>
            <li>
              Install the required utility packages (see{" "}
              <Link
                to="/components/packages"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                Packages
              </Link>
              ):
              <CodeBlock
                code={`npm install clsx tailwind-merge react-icons`}
                language="bash"
              />
            </li>
            <li>
              <strong>Server Components by default:</strong> Pure presentational
              components (<code>Alert</code>, <code>Badge</code>,{" "}
              <code>Card</code>, <code>Footer</code>, <code>Loader</code>,{" "}
              <code>ProgressBar</code>, <code>Table</code>,{" "}
              <code>Timeline</code>, etc.) contain no{" "}
              <code>"use client"</code> directive so they render on the server
              with zero client JS. Interactive components (<code>Modal</code>,{" "}
              <code>Accordion</code>, <code>DatePicker</code>,{" "}
              <code>Select</code>, etc.) already include{" "}
              <code>"use client"</code> at line 1.
            </li>
          </>
        )}

        <li>
          Create <code>src/lib/utils.ts</code> with the <code>cn()</code>{" "}
          helper:
          <CodeBlock
            code={`import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`}
            language="ts"
          />
        </li>

        <li>
          Configure Tailwind CSS v4.3 custom tokens and dark mode variant in{" "}
          <code>
            {framework === "vite" ? "src/index.css" : "src/app/globals.css"}
          </code>
          . See{" "}
          <Link
            to="/components/tailwind-configuration"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Tailwind Configuration
          </Link>
          .
        </li>

        <li>
          Copy the SSR-safe <code>DarkModeContext</code> and wrap your root{" "}
          <code>{framework === "vite" ? "App.tsx" : "layout.tsx"}</code>. See{" "}
          <Link
            to="/components/darkmode"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Dark Mode Context
          </Link>
          .
        </li>

        <li>
          Add components using the CLI (<code>npx reuseit add Modal</code>) or
          copy them directly from any component page.
        </li>
      </ol>
    </div>
  );
};

export default GettingStarted;
