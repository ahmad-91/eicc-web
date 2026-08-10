import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Slider({
  children,
  slidesPerView = { base: 1, sm: 2, lg: 3 },
  loop = true,
  autoplayMs,
  className = "",
  showArrows = true,
  showDots = true,
}: {
  children: ReactNode[];
  slidesPerView?: { base: number; sm?: number; lg?: number };
  loop?: boolean;
  autoplayMs?: number;
  className?: string;
  showArrows?: boolean;
  showDots?: boolean;
}) {
  const [emblaRef, embla] = useEmblaCarousel({
    loop,
    align: "start",
    direction: "rtl",
    slidesToScroll: 1,
  });
  const [selected, setSelected] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    setScrollSnaps(embla.scrollSnapList());
    embla.on("select", onSelect);
    onSelect();
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  useEffect(() => {
    if (!embla || !autoplayMs) return;
    const id = window.setInterval(() => embla.scrollNext(), autoplayMs);
    return () => window.clearInterval(id);
  }, [embla, autoplayMs]);

  const scrollTo = useCallback((i: number) => embla?.scrollTo(i), [embla]);

  const basisBase = `basis-full`;
  const basisSm = slidesPerView.sm ? ` sm:basis-1/${slidesPerView.sm}` : "";
  const basisLg = slidesPerView.lg ? ` lg:basis-1/${slidesPerView.lg}` : "";

  return (
    <div className={`relative ${className}`}>
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex gap-5">
          {children.map((child, i) => (
            <div
              key={i}
              className={`shrink-0 grow-0 min-w-0 ${basisBase}${basisSm}${basisLg} px-1`}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {showArrows && (
        <>
          <button
            aria-label="السابق"
            onClick={() => embla?.scrollPrev()}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-6 w-11 h-11 rounded-full bg-white text-primary shadow-lift items-center justify-center hover:bg-primary hover:text-white transition"
          >
            <ChevronRight size={20} />
          </button>
          <button
            aria-label="التالي"
            onClick={() => embla?.scrollNext()}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-6 w-11 h-11 rounded-full bg-white text-primary shadow-lift items-center justify-center hover:bg-primary hover:text-white transition"
          >
            <ChevronLeft size={20} />
          </button>
        </>
      )}

      {showDots && scrollSnaps.length > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {scrollSnaps.map((_, i) => (
            <button
              key={i}
              aria-label={`الشريحة ${i + 1}`}
              onClick={() => scrollTo(i)}
              className={`h-2.5 rounded-full transition-all ${
                selected === i ? "w-8 bg-primary" : "w-2.5 bg-primary/25 hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}