"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PhoneIcon } from "./Icons";

export type Slide = {
  eyebrow: string;
  title: string;
  text: string;
  href: string;
  cta: string;
  codes: string[];
  image: string;
  imageAlt: string;
};

export function HeroSlider({ slides, phoneHref }: { slides: Slide[]; phoneHref: string }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [hovered, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured courses"
      className="relative overflow-hidden bg-plum-900 text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="grid">
        {slides.map((slide, i) => {
          const Heading = i === 0 ? "h1" : "h2";
          const isCurrent = i === active;
          return (
            <div
              key={slide.title}
              inert={!isCurrent}
              className={`relative col-start-1 row-start-1 min-h-[34rem] transition-opacity duration-700 lg:min-h-[calc(100svh-6.5rem)] lg:max-h-[48rem] ${
                isCurrent ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {/* Full-bleed background photograph */}
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                loading={i === 0 ? "eager" : "lazy"}
                priority={i === 0}
                fetchPriority={i === 0 ? "high" : "low"}
                sizes="100vw"
                className="object-cover object-top"
              />
              {/* Lighter royal purple-magenta directional overlay */}
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-r from-plum-900/78 via-plum-800/48 to-transparent"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-plum-900/40 to-transparent"
              />

              <div className="container-x relative flex h-full flex-col justify-center py-16 lg:py-22">
                <div className={`max-w-2xl ${isCurrent ? "animate-fade-up" : ""}`}>
                  <p className="inline-flex items-center gap-2 rounded-full border border-gold-300/60 bg-plum-900/45 px-3.5 py-1 text-xs font-semibold tracking-wide text-gold-300 backdrop-blur-xs">
                    {slide.eyebrow}
                  </p>
                  <Heading className="mt-4 text-3xl font-extrabold leading-tight text-white drop-shadow-sm sm:text-5xl">
                    {slide.title}
                  </Heading>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-white/95 drop-shadow-xs sm:text-lg">
                    {slide.text}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link href={slide.href} className="btn btn-gold font-bold">
                      {slide.cta} →
                    </Link>
                    <a href={phoneHref} className="btn btn-ghost">
                      <PhoneIcon className="size-4 text-gold-300" />
                      Call Now
                    </a>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-white/95">
                    <span className="font-semibold uppercase tracking-wider text-gold-300">Programs:</span>
                    {slide.codes.map((code) => (
                      <span
                        key={code}
                        className="rounded border border-white/30 bg-plum-900/45 px-2.5 py-0.5 font-display font-semibold tracking-wider text-white backdrop-blur-xs"
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Minimal floating slide indicators directly over hero */}
      <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2.5">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            suppressHydrationWarning
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all ${
              i === active ? "w-8 bg-gold-400 shadow-sm" : "w-2 bg-white/55 hover:bg-white/85"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
