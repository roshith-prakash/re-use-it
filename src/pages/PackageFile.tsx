import { useEffect, useState } from "react";
import { Checkbox, CodeBlock } from "@/components";
import { FrameworkTabs } from "@/usedComponents";

const installCommandsv4Vite = `npm install clsx tailwind-merge tailwindcss @tailwindcss/vite`;

const viteConfig = `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
});`;

const installCommandsv4Next = `npm install clsx tailwind-merge tailwindcss @tailwindcss/postcss postcss`;

const postCssv4 = `export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};`;

const PackageFile = () => {
  const [framework, setFramework] = useState<"vite" | "next">("vite");
  const [reactIcons, setReactIcons] = useState<boolean>(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "Packages | Re-Use-it!";
  }, []);

  return (
    <div className="dark:bg-darkbg min-h-screen p-10 dark:text-white">
      <h1 className="text-4xl font-medium">Packages</h1>
      <h2 className="py-5">
        The dependencies & packages used for all components.
      </h2>

      {/* Packages */}
      <div className="py-6">
        <p className="text-lg font-medium">Packages</p>
        <ul className="list-disc pt-4 pl-8 leading-10">
          <li>
            <Checkbox
              checked={true}
              className="translate-y-0.5"
              onChange={() => {}}
              disabled
            />
            <b>tailwindcss (required):</b> Every component is styled using{" "}
            <a
              href="https://tailwindcss.com/"
              rel="noreferrer"
              target="_blank"
              className="text-nowrap text-blue-600 hover:underline dark:text-blue-400"
            >
              Tailwind CSS v4.3
            </a>
            .
          </li>
          <li>
            <Checkbox
              checked={true}
              className="translate-y-0.5"
              onChange={() => {}}
              disabled
            />
            <b>clsx (required):</b> Allows conditional <code>className</code>{" "}
            composition.
          </li>
          <li>
            <Checkbox
              checked={true}
              className="translate-y-0.5"
              onChange={() => {}}
              disabled
            />
            <b>tailwind-merge (required):</b> Prevents conflicting Tailwind
            classes when overriding component styles.
          </li>
          <li>
            <Checkbox
              checked={reactIcons}
              className="translate-y-0.5"
              onChange={(e) => {
                setReactIcons(e.target.checked);
              }}
            />
            <b>react-icons (optional):</b> Used for icons across components,
            easily swapped for any SVG library.
          </li>
        </ul>
      </div>

      <hr className="my-8 border-t" />

      <FrameworkTabs
        value={framework}
        onChange={setFramework}
        className="mb-8"
      />

      {framework === "vite" ? (
        <>
          <h3 className="text-2xl font-semibold">Tailwind v4.3 with Vite 8</h3>
          <h4 className="py-3 text-sm text-zinc-600 dark:text-zinc-400">
            Requires Node.js <code>20.19+</code> or <code>22.12+</code>. Uses
            Vite 8's native <code>resolve.tsconfigPaths: true</code> for{" "}
            <code>@/*</code> imports.
          </h4>

          <h3 className="mt-6 py-2 pl-1 italic">Install packages</h3>
          <CodeBlock
            code={`${installCommandsv4Vite}${reactIcons ? " react-icons" : ""}`}
            language="bash"
          />

          <h3 className="mt-8 py-2 pl-1 italic">vite.config.ts</h3>
          <CodeBlock code={viteConfig} language="ts" />
        </>
      ) : (
        <>
          <h3 className="text-2xl font-semibold">
            Tailwind v4.3 with Next.js (App Router)
          </h3>
          <h4 className="py-3 text-sm text-zinc-600 dark:text-zinc-400">
            If you scaffolded with <code>--tailwind</code>,{" "}
            <code>tailwindcss</code> and <code>@tailwindcss/postcss</code> are
            already installed. Run this to ensure all packages are present:
          </h4>

          <h3 className="mt-6 py-2 pl-1 italic">Install packages</h3>
          <CodeBlock
            code={`${installCommandsv4Next}${reactIcons ? " react-icons" : ""}`}
            language="bash"
          />

          <h3 className="mt-8 py-2 pl-1 italic">postcss.config.mjs</h3>
          <CodeBlock code={postCssv4} language="js" />
        </>
      )}
    </div>
  );
};

export default PackageFile;
