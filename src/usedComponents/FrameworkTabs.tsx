import { SiNextdotjs, SiVite } from "react-icons/si";

type Framework = "vite" | "next";

const tabs: { id: Framework; label: string; icon: typeof SiVite }[] = [
  { id: "vite", label: "Vite", icon: SiVite },
  { id: "next", label: "Next.js", icon: SiNextdotjs },
];

const FrameworkTabs = ({
  value,
  onChange,
  className = "",
}: {
  value: Framework;
  onChange: (value: Framework) => void;
  className?: string;
}) => {
  return (
    <div
      className={`flex items-center gap-6 border-b border-zinc-200 dark:border-zinc-800 ${className}`}
      role="tablist"
      aria-label="Framework"
    >
      {tabs.map(({ id, label, icon: Icon }) => {
        const isActive = value === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(id)}
            className={`relative -mb-px flex cursor-pointer items-center gap-2 border-b-2 pb-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "border-zinc-900 text-zinc-950 dark:border-zinc-100 dark:text-zinc-50"
                : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default FrameworkTabs;
