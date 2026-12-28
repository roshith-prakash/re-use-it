import { useEffect, useState } from "react";
import { CodeBlock } from "@/components";

const vercelHeadersCode = `{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "no-referrer" },
        { "key": "Permissions-Policy", "value": "geolocation=(self), microphone=()" },
        { "key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains" }
      ]
    }
  ]
}`;

const nextConfigHeaders = `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Permissions-Policy", value: "geolocation=(self), microphone=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;`;

const SecurityHeaderCode = `const SecurityHeaders = () => {
  return (
    <>
      <meta name="referrer" content="no-referrer" />
      <meta
        httpEquiv="Content-Security-Policy"
        content="style-src 'self' 'unsafe-inline';"
      />
    </>
  );
};

export default SecurityHeaders;`;

const usingCode = `import SecurityHeaders from "./SecurityHeaders";

const App = () => {
  return (
    <>
      <SecurityHeaders />
      <div>{/* Your app */}</div>
    </>
  );
};`;

const SecurityHeadersCodeComponent = () => {
  const [codeWindow, setCodeWindow] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "Security Headers | Re-Use-it!";
  }, []);

  return (
    <div className="dark:bg-darkbg min-h-screen p-10 dark:text-white">
      <h1 className="text-4xl font-medium">Security Headers</h1>
      <h2 className="py-5">
        Configure HTTP security headers in production or add meta-level tags in
        React.
      </h2>
      <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
        <strong>Note:</strong> Browsers ignore headers like{" "}
        <code>X-Frame-Options</code>, <code>Strict-Transport-Security</code>,
        and <code>X-Content-Type-Options</code> inside{" "}
        <code>&lt;meta&gt;</code> tags. Set them as real HTTP response headers
        in your host config (e.g. <code>vercel.json</code>).
      </p>

      <h3 className="mt-10 text-2xl font-semibold">
        Recommended: Host Headers (vercel.json)
      </h3>
      <CodeBlock code={vercelHeadersCode} language="json" />

      <h3 className="mt-10 text-2xl font-semibold">
        Next.js Headers (next.config.ts)
      </h3>
      <CodeBlock code={nextConfigHeaders} language="ts" />

      {/* Meta Component */}
      <div>
        <p className="mt-10 text-2xl font-semibold">Optional Meta Component</p>
        <div className="my-6 flex gap-2">
          <button
            onClick={() => setCodeWindow(false)}
            className={`${!codeWindow ? "bg-grey dark:bg-white/14" : "bg-transparent"} cursor-pointer rounded px-4 py-2 text-sm transition-all`}
          >
            CLI
          </button>
          <button
            onClick={() => setCodeWindow(true)}
            className={`${codeWindow ? "bg-grey dark:bg-white/14" : "bg-transparent"} cursor-pointer rounded px-4 py-2 text-sm transition-all`}
          >
            Manual
          </button>
        </div>
        {codeWindow ? (
          <div>
            <h3 className="py-2 pl-1 italic">
              Copy and save the component as SecurityHeaders.tsx
            </h3>
            <CodeBlock code={SecurityHeaderCode} language="tsx" />
          </div>
        ) : (
          <div>
            <h3 className="py-2 pl-1 italic">
              Add the component using the Re-use-it! CLI.
            </h3>
            <CodeBlock
              code={`npx reuseit add SecurityHeaders`}
              language="bash"
            />
          </div>
        )}
      </div>

      {/* Usage */}
      <p className="mt-12 text-2xl font-semibold">Usage</p>
      <h3 className="mt-4 py-2 pl-1 italic">App.tsx</h3>
      <CodeBlock code={usingCode} language="tsx" />
    </div>
  );
};

export default SecurityHeadersCodeComponent;
