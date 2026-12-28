import { cn } from "@/lib/utils";

const Toggle = ({
  isToggled,
  toggle,
  disabled,
  text,
  className,
}: {
  isToggled: boolean;
  toggle: () => void;
  text: string;
  className?: string;
  disabled?: boolean;
}) => {
  return (
    <button
      onClick={toggle}
      disabled={disabled}
      className={cn(
        "cursor-pointer rounded px-3 py-2 text-lg transition-colors",
        isToggled ? "bg-grey dark:bg-white/14" : "bg-transparent",
        className,
      )}
    >
      {text}
    </button>
  );
};

export default Toggle;
