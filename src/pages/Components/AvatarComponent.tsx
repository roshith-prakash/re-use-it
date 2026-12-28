import { useEffect, useState } from "react";
import { Avatar, CodeBlock } from "@/components";

const AvatarCode = `"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const extractFirstLetters = (str: string) => {
  const words = str.trim().split(/\\s+/).filter(Boolean);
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

export default Avatar;`;

const usingCode = `import Avatar from './Avatar';

const App = () => {

    return (
      <>
        <div className="flex flex-wrap justify-center gap-8 py-8">
          <Avatar
            imageSrc="https://avatars.githubusercontent.com/u/86643111?v=4"
            fallBackText="Roshith Prakash"
            border
          />

          <Avatar
            imageSrc="https://avatars.githubusercontent.com/u/86643111?v=4"
            fallBackText="Roshith Prakash"
          />

          <Avatar imageSrc="" fallBackText="Roshith Prakash" border />

          <Avatar imageSrc="" fallBackText="Roshith Prakash" />

          <Avatar imageSrc="" fallBackText="" border />

          <Avatar imageSrc="" fallBackText="" />
        </div>
      </>
  )
}

`;

const AvatarComponent = () => {
  const [codeWindow, setCodeWindow] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "Avatar | Re-Use-it!";
  }, []);

  return (
    <div className="dark:bg-darkbg min-h-screen p-10 dark:text-white">
      <h1 className="text-4xl font-medium">Avatar</h1>
      <h2 className="py-5">
        Avatar component to display user's profile image.
      </h2>
      {/* Component */}
      <div className="mx-auto my-20 flex flex-wrap items-center justify-center gap-8 rounded-xl px-5 py-10 shadow-lg md:w-fit md:px-20 dark:shadow dark:shadow-white">
        <Avatar
          imageSrc="https://avatars.githubusercontent.com/u/86643111?v=4"
          fallBackText="Roshith Prakash"
          border
        />

        <Avatar
          imageSrc="https://avatars.githubusercontent.com/u/86643111?v=4"
          fallBackText="Roshith Prakash"
        />

        <Avatar imageSrc="" fallBackText="Roshith Prakash" border />

        <Avatar imageSrc="" fallBackText="Roshith Prakash" />

        <Avatar imageSrc="" fallBackText="" border />

        <Avatar imageSrc="" fallBackText="" />
      </div>

      {/* Installation */}
      <div>
        <p className="text-2xl font-semibold">Installation</p>
        <div className="my-10 flex gap-5">
          <button
            onClick={() => setCodeWindow(false)}
            className={`${!codeWindow ? "bg-grey dark:bg-white/14" : "bg-transparent"} cursor-pointer rounded px-4 py-2 transition-all`}
          >
            CLI
          </button>
          <button
            onClick={() => setCodeWindow(true)}
            className={`${codeWindow ? "bg-grey dark:bg-white/14" : "bg-transparent"} cursor-pointer rounded px-4 py-2 transition-all`}
          >
            Manual
          </button>
        </div>
        {codeWindow ? (
          <div>
            <h3 className="py-2 pl-1 italic">
              Copy and save the component as Avatar.tsx
            </h3>
            <CodeBlock code={AvatarCode} language="tsx" />
          </div>
        ) : (
          <div>
            <h3 className="py-2 pl-1 italic">
              Add the component using the Re-use-it! CLI.
            </h3>
            <CodeBlock code={`npx reuseit add Avatar`} language="bash" />
          </div>
        )}
      </div>

      {/* Props */}
      <div className="py-14">
        <p className="text-2xl font-semibold">Props</p>
        <ul className="mt-8 list-disc py-2 pl-8 leading-8">
          <li>
            {" "}
            <b>imageSrc (string , optional):</b> URL for the image to be
            displayed.{" "}
          </li>
          <li>
            {" "}
            <b> fallBackText (function, optional):</b> Fallback text (name) from
            which initials will be displayed.
          </li>
          <li>
            {" "}
            <b>className (string, optional):</b> To override styles for the
            image component.{" "}
          </li>
          <li>
            {" "}
            <b>border (boolean, optional):</b> To add a border to the Avatar.
          </li>
          <li>
            {" "}
            <b>borderClassName (string, optional):</b> To override the styles
            for the border.
          </li>
        </ul>
      </div>

      {/* Usage */}
      <p className="text-2xl font-semibold">Usage</p>
      <h3 className="mt-8 py-2 pl-1 italic">App.tsx</h3>
      <CodeBlock code={usingCode} language="tsx" />
    </div>
  );
};

export default AvatarComponent;
