import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import {
  AiOutlineCheckCircle,
  AiOutlineCloseCircle,
  AiOutlineInfoCircle,
  AiOutlineWarning,
} from "react-icons/ai";

const alertTypes = {
  info: {
    icon: <AiOutlineInfoCircle />,
    color:
      "border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-100",
  },
  success: {
    icon: <AiOutlineCheckCircle />,
    color:
      "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-100",
  },
  warning: {
    icon: <AiOutlineWarning />,
    color:
      "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-100",
  },
  error: {
    icon: <AiOutlineCloseCircle />,
    color:
      "border-red-200 bg-red-50 text-red-900 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-100",
  },
};

const Alert = ({
  type = "info",
  title = "Default title",
  message = "Add a message to notify the user!",
  children,
  className,
}: {
  type: "info" | "success" | "warning" | "error" | "custom";
  title?: string;
  message?: string;
  children?: ReactNode;
  className?: string;
}) => {
  if (type === "custom") return <div className={className}>{children}</div>;

  const alert = alertTypes[type];

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        "flex w-full items-start gap-3 rounded-lg border p-4",
        alert.color,
        className,
      )}
    >
      <span className="mt-0.5 text-lg" aria-hidden="true">
        {alert.icon}
      </span>
      <div className="space-y-0.5">
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-sm opacity-90">{message}</p>
      </div>
    </div>
  );
};

export default Alert;
