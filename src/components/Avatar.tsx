"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const extractFirstLetters = (str: string) => {
  const words = str.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0][0].toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
};

const Avatar = ({
  imageSrc = "",
  fallBackText,
  className,
  border = false,
  borderClassName = "border-2 border-cta",
}: {
  imageSrc?: string;
  fallBackText?: string;
  className?: string;
  border?: boolean;
  borderClassName?: string;
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [imageSrc]);

  const showImage = Boolean(imageSrc) && !hasError;

  return (
    <div
      className={cn(
        "w-fit rounded-full p-0.5",
        border && cn("flex items-center justify-center", borderClassName),
      )}
    >
      {showImage ? (
        <img
          src={imageSrc}
          alt={fallBackText ?? "Avatar"}
          onError={() => setHasError(true)}
          className={cn("h-10 w-10 rounded-full object-cover", className)}
        />
      ) : fallBackText?.trim() ? (
        <span
          className={cn(
            "from-darkmodeCTA via-cta to-hovercta flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br text-sm font-semibold text-white",
            className,
          )}
        >
          {extractFirstLetters(fallBackText)}
        </span>
      ) : (
        <img
          src="https://randomuser.me/api/portraits/lego/2.jpg"
          alt="Default avatar"
          className={cn(
            "bg-darkbg h-10 w-10 rounded-full object-contain dark:bg-white",
            className,
          )}
        />
      )}
    </div>
  );
};

export default Avatar;
