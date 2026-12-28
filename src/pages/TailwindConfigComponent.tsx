import { useEffect, useState } from "react";
import { CodeBlock } from "@/components";
import { FrameworkTabs } from "@/usedComponents";

const ViteCssCode = `@import url('https://fonts.googleapis.com/css2?family=Exo:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap');
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  /* Custom Colors */
  --color-cta: #9b0ced;
  --color-hovercta: #7123b0;
  --color-darkbg: #09090b;
  --color-secondarydarkbg: #18181b;
  --color-darkmodetext: #f4f4f5;
  --color-grey: #f4f4f5;
  --color-error: #f23f3f;
  --color-darkmodeCTA: #b458ff;
  --color-sidebargrey: #f4f4f5;

  /* Custom Fonts */
  --font-sans: "Open Sans", sans-serif;
  --font-exo: "Exo", sans-serif;

  /* Custom Animations for Modal */
  --animate-fadeIn: fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);

  @keyframes fadeIn {
    0% {
      opacity: 0;
      transform: scale(0.97) translateY(4px);
    }
    100% {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }

  --animate-fadeOut: fadeOut 0.2s ease-in;

  @keyframes fadeOut {
    0% {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
    100% {
      opacity: 0;
      transform: scale(0.97) translateY(4px);
    }
  }
}

input::placeholder {
  transition: color 0.2s;
}

.scroller::-webkit-scrollbar {
  height: 6px;
  width: 6px;
}

.scroller::-webkit-scrollbar-track {
  background: transparent;
}

.scroller::-webkit-scrollbar-thumb {
  background: rgba(113, 113, 122, 0.3);
  border-radius: 9999px;
}

.scroller::-webkit-scrollbar-thumb:hover {
  background: rgba(113, 113, 122, 0.55);
}`;

const NextCssCode = `@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme inline {
  /* Custom Colors */
  --color-cta: #9b0ced;
  --color-hovercta: #7123b0;
  --color-darkbg: #09090b;
  --color-secondarydarkbg: #18181b;
  --color-darkmodetext: #f4f4f5;
  --color-grey: #f4f4f5;
  --color-error: #f23f3f;
  --color-darkmodeCTA: #b458ff;
  --color-sidebargrey: #f4f4f5;

  /* Fonts from next/font/google in src/app/layout.tsx */
  --font-sans: var(--font-open-sans), ui-sans-serif, system-ui, sans-serif;
  --font-exo: var(--font-exo), sans-serif;

  /* Custom Animations for Modal */
  --animate-fadeIn: fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);

  @keyframes fadeIn {
    0% {
      opacity: 0;
      transform: scale(0.97) translateY(4px);
    }
    100% {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }

  --animate-fadeOut: fadeOut 0.2s ease-in;

  @keyframes fadeOut {
    0% {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
    100% {
      opacity: 0;
      transform: scale(0.97) translateY(4px);
    }
  }
}

input::placeholder {
  transition: color 0.2s;
}

.scroller::-webkit-scrollbar {
  height: 6px;
  width: 6px;
}

.scroller::-webkit-scrollbar-track {
  background: transparent;
}

.scroller::-webkit-scrollbar-thumb {
  background: rgba(113, 113, 122, 0.3);
  border-radius: 9999px;
}

.scroller::-webkit-scrollbar-thumb:hover {
  background: rgba(113, 113, 122, 0.55);
}`;

const NextFontsCode = `import { Open_Sans, Exo } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans" });
const exo = Exo({ subsets: ["latin"], variable: "--font-exo" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={\`\${openSans.variable} \${exo.variable}\`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}`;

const TailwindConfigComponent = () => {
  const [framework, setFramework] = useState<"vite" | "next">("vite");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "Tailwind Configuration | Re-Use-it!";
  }, []);

  return (
    <div className="dark:bg-darkbg min-h-screen p-10 dark:text-white">
      <h1 className="text-4xl font-medium">Tailwind Configuration</h1>
      <h2 className="py-5">
        Custom colors, animations, fonts, and the class-based dark mode variant
        for Tailwind CSS v4.3.
      </h2>

      <hr className="my-6 border-t" />

      <FrameworkTabs
        value={framework}
        onChange={setFramework}
        className="mb-8"
      />

      {framework === "vite" ? (
        <>
          <h3 className="mt-4 py-2 pl-1 italic">src/index.css</h3>
          <CodeBlock code={ViteCssCode} language="css" />
        </>
      ) : (
        <>
          <h3 className="mt-4 py-2 pl-1 italic">src/app/globals.css</h3>
          <CodeBlock code={NextCssCode} language="css" />

          <h3 className="mt-8 py-2 pl-1 italic">
            src/app/layout.tsx (using next/font/google)
          </h3>
          <CodeBlock code={NextFontsCode} language="tsx" />
        </>
      )}
    </div>
  );
};

export default TailwindConfigComponent;
