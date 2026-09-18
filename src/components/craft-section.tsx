"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const CRAFT_TAGS = [
  "Pâte fraîche",
  "Sauce maison",
  "Produits sélectionnés",
  "Cuisson au feu de bois",
] as const;

const CRAFT_STATS = [
  { value: 100, suffix: "%", label: "Préparé avec passion" },
  { value: 450, suffix: "°C", label: "Four à bois" },
  { value: 3, suffix: "", label: "Univers gourmands" },
  { value: "Berkane", label: "Fait sur place" },
] as const;

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let animationFrame = 0;

    if (prefersReducedMotion) {
      animationFrame = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(animationFrame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const duration = 2000;
        let startTime: number | null = null;

        const animate = (time: number) => {
          if (startTime === null) startTime = time;
          const progress = Math.min((time - startTime) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);

          setDisplayValue(Math.round(value * easedProgress));

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };

        animationFrame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.45 },
    );

    observer.observe(counter);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <span ref={counterRef} aria-label={`${value}${suffix}`}>
      {displayValue}
      {suffix}
    </span>
  );
}

export function CraftSection() {
  return (
    <section
      id="savoir-faire"
      aria-labelledby="craft-heading"
      className="relative overflow-hidden bg-[#0c0a09] px-4 py-14 sm:py-20 md:px-8 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap font-display text-[19vw] leading-none tracking-[0.02em] text-transparent opacity-25 [-webkit-text-stroke:1px_rgba(245,158,11,0.55)] sm:top-2 lg:text-[11rem]"
      >
        SAVOIR-FAIRE
      </div>

      <div className="relative mx-auto max-w-7xl pt-16 sm:pt-24 lg:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-[#171513] shadow-2xl">
              <Image
                src="/images/presto-savoir-faire.webp"
                alt="Pizzaiolo Presto travaillant une pâte fraîche devant le four à bois"
                fill
                sizes="(max-width: 1023px) 92vw, 42vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            </div>

            <div className="absolute -left-2 top-8 h-28 w-28 animate-craft-detail overflow-hidden rounded-2xl border-4 border-[#0c0a09] bg-[#171513] shadow-2xl will-change-transform sm:-left-5 sm:top-12 sm:h-36 sm:w-36">
              <Image
                src="/images/presto-savoir-faire.webp"
                alt="Détail de la pâte fraîche préparée chez Presto"
                fill
                sizes="144px"
                className="scale-[2.2] object-cover object-[45%_82%]"
              />
            </div>

            <div className="absolute -bottom-5 left-1/2 flex w-[calc(100%_-_2rem)] max-w-sm -translate-x-1/2 items-center justify-center gap-3 rounded-2xl border border-amber-500/35 bg-[#171513]/95 px-4 py-3 shadow-2xl backdrop-blur-md sm:left-auto sm:right-8 sm:w-auto sm:translate-x-0 sm:justify-start sm:px-5">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-amber-500/45">
                <Image
                  src="/logo.webp"
                  alt=""
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div className="leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">
                  La signature Presto
                </span>
                <span className="font-display text-xl tracking-wide text-amber-500">
                  CUISSON AU FEU DE BOIS
                </span>
              </div>
            </div>
          </div>

          <div className="pt-5 text-center lg:pt-0 lg:text-left">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-amber-500">
              Notre ADN
            </p>

            <h2
              id="craft-heading"
              className="max-w-2xl font-display text-4xl leading-[0.95] text-white sm:text-5xl lg:text-6xl"
            >
              ON NE FAIT PAS QUE DES{" "}
              <span className="text-amber-500">PIZZAS.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-stone-400 sm:text-lg sm:leading-8 lg:mx-0">
              Chez Presto Berkane, chaque pâte, chaque ingrédient et chaque
              cuisson suivent un véritable savoir-faire. Notre cuisine est
              généreuse, maîtrisée et préparée avec passion, commande après
              commande.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {CRAFT_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-amber-500/35 bg-amber-500/[0.06] px-4 py-2 text-xs font-bold text-amber-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6 border-y border-white/10 py-7 sm:grid-cols-4 sm:gap-4">
              {CRAFT_STATS.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <strong className="block font-display text-3xl leading-none tracking-wide text-amber-500 sm:text-4xl">
                    {typeof stat.value === "number" ? (
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    ) : (
                      stat.value
                    )}
                  </strong>
                  <span className="mt-1.5 block text-xs leading-4 text-stone-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#menu"
              className="group mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-amber-500/50 px-6 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-amber-500 transition-all hover:bg-amber-500 hover:text-black lg:mx-0"
            >
              Découvrir le menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
