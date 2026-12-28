import { useEffect } from "react";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuComponent } from "react-icons/lu";
import notfound from "@/assets/notfound.svg";

const NotFound = () => {
  useEffect(() => {
    document.title = "404 — Not Found | Re-Use-it!";
  }, []);

  return (
    <div className="relative flex min-h-[75vh] flex-col items-center justify-center overflow-hidden px-4 py-16">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="relative flex w-full max-w-md flex-col items-center rounded-2xl border border-zinc-200 bg-white/95 p-8 text-center shadow-sm backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/90">
        <img
          src={notfound}
          alt="Page not found"
          className="mb-6 w-52 max-w-full"
        />
        <span className="bg-cta/10 text-cta dark:bg-darkmodeCTA/15 dark:text-darkmodeCTA mb-3 rounded-full px-2.5 py-0.5 font-mono text-xs font-medium">
          Error 404
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            to="/"
            className="bg-cta hover:bg-hovercta inline-flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-medium text-white transition-colors"
          >
            <LuArrowLeft className="h-3.5 w-3.5" />
            Go Home
          </Link>
          <Link
            to="/components/getting-started"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
          >
            <LuComponent className="h-3.5 w-3.5" />
            Browse Docs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
