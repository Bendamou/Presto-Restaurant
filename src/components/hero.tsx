"use client";

import { useState, useEffect } from "react";
import Image, { getImageProps } from "next/image";
import { ArrowRight } from "lucide-react";
import { PromoTicker } from "@/components/promo-ticker";

const pizzaImages = [
  { src: "/images/pizza1.webp", alt: "Pizza Margherita authentique au feu de bois - Presto Berkane" },
  { src: "/images/pizza2.webp", alt: "Pizza 4 Fromages fondante croûte dorée - Presto Berkane" },
  { src: "/images/pizza3.webp", alt: "Pizza Poulet Champignons sauce blanche - Presto Berkane" },
  { src: "/images/pizza4.webp", alt: "Pizza Orientale viande hachée et poivrons - Presto Berkane" },
  { src: "/images/pizza5.webp", alt: "Pizza Végétarienne légumes frais du marché - Presto Berkane" },
  { src: "/images/pizza6.webp", alt: "Pizza Royale artisanale olives et jambon - Presto Berkane" },
];

const pizzaImageSizes = "(max-width: 639px) 140px, (max-width: 767px) 200px, 220px";

export function Hero() {
  const [startIndex, setStartIndex] = useState(0);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    let firstRotation: ReturnType<typeof setTimeout> | undefined;
    let warmupTimer: ReturnType<typeof setTimeout> | undefined;
    const warmedImages: HTMLImageElement[] = [];

    const startRotation = () => {
      if (firstRotation || timer) return;
      firstRotation = setTimeout(() => {
        setStartIndex((prevIndex) => (prevIndex + 3) % pizzaImages.length);
        timer = setInterval(() => {
          setStartIndex((prevIndex) => (prevIndex + 3) % pizzaImages.length);
        }, 4000);
      }, 4000);
    };

    // Sur mobile, une rotation automatique pendant le chargement créait
    // une nouvelle image LCP, absente du HTML initial.
    if (window.matchMedia("(max-width: 767px)").matches) {
      window.addEventListener("pointerdown", startRotation, { once: true });
      window.addEventListener("keydown", startRotation, { once: true });
    } else {
      startRotation();
    }

    const warmNextImages = () => {
      warmupTimer = setTimeout(() => {
        pizzaImages.slice(3).forEach((pizza) => {
          const { props } = getImageProps({
            src: pizza.src,
            alt: pizza.alt,
            width: 400,
            height: 400,
            sizes: pizzaImageSizes,
          });
          const image = new window.Image();
          image.fetchPriority = "low";
          image.sizes = props.sizes ?? "";
          image.srcset = props.srcSet ?? "";
          image.src = props.src;
          warmedImages.push(image);
        });
      }, 1500);
    };

    if (document.readyState === "complete") warmNextImages();
    else window.addEventListener("load", warmNextImages, { once: true });

    return () => {
      window.removeEventListener("pointerdown", startRotation);
      window.removeEventListener("keydown", startRotation);
      window.removeEventListener("load", warmNextImages);
      if (firstRotation) clearTimeout(firstRotation);
      if (timer) clearInterval(timer);
      if (warmupTimer) clearTimeout(warmupTimer);
    };
  }, []);

  useEffect(() => {
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (connection?.saveData || reducedMotion) return;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;

    const scheduleVideo = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(
          () => setShouldLoadVideo(true),
          { timeout: 3000 },
        );
      } else {
        timeoutId = setTimeout(() => setShouldLoadVideo(true), 1500);
      }
    };

    if (document.readyState === "complete") {
      scheduleVideo();
    } else {
      window.addEventListener("load", scheduleVideo, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleVideo);
      if (timeoutId) clearTimeout(timeoutId);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
    };
  }, []);

  const currentGroup = pizzaImages.slice(startIndex, startIndex + 3);

  return (
    <section id="top" className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden pb-24 pt-28 sm:pb-28 sm:pt-36 md:pb-32 md:pt-44">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}</style>

      {/* Fond de base : Remplacé zinc-950 par notre fond chaud */}
      <div className="absolute inset-0 z-0 h-full w-full bg-[#0c0a09]">
        <Image
          src="/images/hero-poster.webp"
          alt="Pizza au feu de bois chez Presto Pizza à Berkane"
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-center opacity-40 scale-105 transition-transform duration-1000"
        />
      </div>

      {shouldLoadVideo && (
        <video
          autoPlay
          muted
          playsInline
          loop
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center opacity-70 mix-blend-screen"
        >
          <source src="/videos/hero-bg-mobile.mp4" media="(max-width: 767px)" type="video/mp4" />
          <source src="/videos/hero-bg.mp4" media="(min-width: 768px)" type="video/mp4" />
        </video>
      )}

      {/* Dégradé fondu : Remplacé zinc-950 par #0c0a09 pour une transition invisible vers le reste de la page */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#0c0a09]/80 via-[#0c0a09]/50 to-[#0c0a09]" />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div
            className="animate-hero-intro mt-8 text-center sm:mt-0 lg:text-left"
          >
            <div className="mb-6 inline-block -rotate-2">
              <div className="bg-amber-500 px-3 py-1.5 sm:px-4 shadow-[3px_3px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                {/* Couleur texte : black au lieu de zinc-950 */}
                <p className="font-display text-xs sm:text-sm font-black uppercase tracking-widest text-black">
                  Pizzeria artisanale à Berkane
                </p>
              </div>
            </div>

            {/* Couleur texte : white au lieu de zinc-100 */}
            <h1 className="font-display text-4xl font-extrabold leading-[0.92] text-white sm:text-5xl md:text-6xl lg:text-[4.8rem]">
              <span className="sr-only">Presto Pizza Berkane — </span>
              Le Goût{" "}
              <span className="bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                Authentique
              </span>
            </h1>

            {/* Couleur texte : stone-400 au lieu de zinc-400 */}
            <p className="mx-auto mt-5 max-w-lg text-base sm:text-lg font-medium leading-relaxed text-stone-400 sm:mt-6 lg:mx-0">
              Pizzas au feu de bois • Tacos Gourmets • Burgers au charbon. Préparés avec passion chaque jour à Berkane.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:mt-9 sm:flex-row sm:justify-start">
              {/* Couleur texte du bouton : black au lieu de zinc-950 */}
              <a
                href="#menu"
                className="group relative inline-flex items-center gap-3 rounded-full bg-amber-500 px-7 py-3.5 sm:px-9 sm:py-4 text-base sm:text-lg font-bold tracking-wide text-black shadow-lg shadow-amber-500/20 transition-all duration-300 hover:scale-105 hover:bg-amber-400 hover:shadow-xl hover:shadow-amber-500/40 active:scale-95"
              >
                <span>VOIR LE MENU</span>
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md sm:max-w-2xl cursor-pointer select-none py-8 sm:py-12">
              <div
                key={startIndex}
                className="relative z-10 flex items-center justify-center -space-x-12 sm:-space-x-14 md:-space-x-15 lg:-space-x-25"
              >
                {currentGroup.map((pizza, index) => (
                  <div
                    key={pizza.src}
                    style={{
                      zIndex: index,
                      animationDelay: `${index * 150}ms`,
                    }}
                    className="animate-pizza-enter group relative aspect-square w-35 shrink-0 rounded-full transition-all duration-500 hover:z-50 hover:-translate-y-4 hover:scale-110 sm:w-50 md:w-55 lg:w-55 sm:hover:-translate-y-8"
                  >
                    <div 
                      className="animate-float h-full w-full"
                      style={{ animationDelay: `${index * 0.5}s` }}
                    >
                      <Image
                        src={pizza.src}
                        alt={pizza.alt}
                        width={400}
                        height={400}
                        sizes={pizzaImageSizes}
                        loading="eager"
                        fetchPriority={startIndex === 0 && index === 1 ? "high" : undefined}
                        className="h-full w-full object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)] sm:drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:rotate-6"
                      />
                    </div>
                  </div>
                ))}
              </div>

            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 z-0 h-48 sm:h-64 w-[120%] sm:w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-amber-500/25 to-orange-500/30 blur-[60px] sm:blur-[90px] animate-pulse"
              style={{ animationDuration: "5s" }}
            />
          </div>
        </div>
      </div>

      <PromoTicker />
    </section>
  );
}
