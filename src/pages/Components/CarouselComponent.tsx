import { useEffect, useState } from "react";
import { CodeBlock, Carousel } from "@/components";

const CarouselCode = `"use client";

import { cn } from "@/lib/utils";
import { useRef, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Carousel = ({
  images,
  className,
}: {
  images: string[];
  className?: string;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const itemWidth = carouselRef.current.offsetWidth;
    if (itemWidth === 0) return;
    const newIndex = Math.round(carouselRef.current.scrollLeft / itemWidth);
    setCurrentIndex(newIndex);
  };

  const scrollToSlide = (index: number) => {
    if (!carouselRef.current) return;
    const itemWidth = carouselRef.current.offsetWidth;
    carouselRef.current.scrollTo({
      left: index * itemWidth,
      behavior: "smooth",
    });
    setCurrentIndex(index);
  };

  return (
    <div
      className={cn(
        "bg-grey/50 dark:bg-secondarydarkbg/50 relative mx-auto w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800",
        className,
      )}
    >
      <div
        ref={carouselRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:h-0"
      >
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={\`Slide \${index + 1}\`}
            className="min-h-80 w-full shrink-0 snap-start object-cover"
          />
        ))}
      </div>

      {/* Left arrow */}
      <button
        type="button"
        onClick={() => scrollToSlide(Math.max(0, currentIndex - 1))}
        disabled={currentIndex === 0}
        aria-label="Previous slide"
        className="absolute top-1/2 left-3 hidden h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-xs transition-all hover:bg-black/60 disabled:cursor-not-allowed disabled:opacity-30 md:flex"
      >
        <IoIosArrowBack className="text-base" />
      </button>

      {/* Right arrow */}
      <button
        type="button"
        onClick={() =>
          scrollToSlide(Math.min(images.length - 1, currentIndex + 1))
        }
        disabled={currentIndex >= images.length - 1}
        aria-label="Next slide"
        className="absolute top-1/2 right-3 hidden h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-xs transition-all hover:bg-black/60 disabled:cursor-not-allowed disabled:opacity-30 md:flex"
      >
        <IoIosArrowForward className="text-base" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={\`Go to slide \${index + 1}\`}
            onClick={() => scrollToSlide(index)}
            className={cn(
              "h-2 cursor-pointer rounded-full transition-all",
              index === currentIndex ? "w-5 bg-white" : "w-2 bg-white/50",
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;`;

const usingCode = `import  Carousel  from "./Carousel";


const App = () => {

  return (
  <>
   <Carousel
          className="max-w-3xl"
          images={[
            "https://picsum.photos/id/0/5000/3333",
            "https://picsum.photos/id/1/5000/3333",
            "https://picsum.photos/id/2/5000/3333",
            "https://picsum.photos/id/3/5000/3333",
            "https://picsum.photos/id/4/5000/3333",
          ]}
        />
  </> );
}`;

const CarouselComponent = () => {
  const [codeWindow, setCodeWindow] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    document.title = "Carousel | Re-Use-it!";
  }, []);

  return (
    <div className="dark:bg-darkbg min-h-screen p-10 dark:text-white">
      <h1 className="text-4xl font-medium">Carousel</h1>
      <h2 className="py-5">Carousel component to display images.</h2>

      {/* Component */}
      <div className="flex flex-col items-center gap-8 py-10">
        <Carousel
          className="max-w-3xl"
          images={[
            "https://picsum.photos/id/0/5000/3333",
            "https://picsum.photos/id/1/5000/3333",
            "https://picsum.photos/id/2/5000/3333",
            "https://picsum.photos/id/3/5000/3333",
            "https://picsum.photos/id/4/5000/3333",
          ]}
        />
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
              Copy and save the component as Carousel.tsx
            </h3>
            <CodeBlock code={CarouselCode} language="tsx" />
          </div>
        ) : (
          <div>
            <h3 className="py-2 pl-1 italic">
              Add the component using the Re-use-it! CLI.
            </h3>
            <CodeBlock code={`npx reuseit add Carousel`} language="bash" />
          </div>
        )}
      </div>

      {/* Props */}
      <div className="py-14">
        <p className="text-2xl font-semibold">Props</p>
        <ul className="mt-8 list-disc py-2 pl-8 leading-8">
          <li>
            {" "}
            <b>images (Array(string), required):</b> The links to the images to
            be displayed in the Carousel.
          </li>
          <li>
            {" "}
            <b>className (string, optional):</b> To override default styles.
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

export default CarouselComponent;
