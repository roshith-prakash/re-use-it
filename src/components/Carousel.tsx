"use client";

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
            alt={`Slide ${index + 1}`}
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
            aria-label={`Go to slide ${index + 1}`}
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

export default Carousel;
