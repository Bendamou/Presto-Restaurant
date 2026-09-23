"use client";

import { useEffect, useRef } from "react";
import { Flame, Sparkles } from "lucide-react";

// 1. Variable globale pour la vidéo Cloudinary (optimisée)
// J'ai mis l'une de vos vidéos de préparation au feu de bois comme exemple.
const CLOUDINARY_VIDEO_URL = "https://res.cloudinary.com/kfmdkz3b/video/upload/f_auto/q_auto/v1786989855/pizza-oven.mp4";

export function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // 2. Le secret de la rapidité (Lazy Loading)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => undefined);
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 } 
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cuisson-feu-bois"
      aria-labelledby="wood-fire-heading"
      className="relative mx-auto max-w-6xl px-4 pb-8 pt-2 sm:py-8 md:px-8"
    >
      
      {/* En-tête de section (Optimisé SEO en Français pour le référencement local) */}
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-4 py-1.5 text-xs font-bold tracking-widest text-amber-500 uppercase backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Dans les coulisses
        </div>
        
        <h2 id="wood-fire-heading" className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
          NOTRE CUISSON AU <span className="bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 bg-clip-text text-transparent">FEU DE BOIS</span>
        </h2>
        
        <p className="mx-auto mt-4 max-w-lg text-base font-medium text-zinc-400 sm:text-lg">
          Entrez dans notre cuisine à Berkane et découvrez la véritable technique artisanale dans notre four traditionnel.
        </p>
      </div>

      {/* Conteneur vidéo cinématique */}
      <div className="relative mt-14">
        
        {/* Halo de lumière d'ambiance derrière l'écran (Effet feu de bois) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-amber-500/15 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-orange-600/10 blur-[90px]"
        />

        {/* Cadre vidéo Glassmorphic */}
        <div className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-2 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-amber-500/40 hover:shadow-[0_20px_50px_-10px_rgba(245,158,11,0.25)] sm:p-3">
          
          {/* Lueur supérieure au survol */}
          <div className="absolute inset-x-12 top-0 z-20 h-px bg-gradient-to-r from-transparent via-amber-500/0 to-transparent transition-all duration-500 group-hover:via-amber-500/70" />

          {/* Vidéo principale optimisée */}
          <div className="relative overflow-hidden rounded-[2rem] bg-black">
            <video
              ref={videoRef}
              src={CLOUDINARY_VIDEO_URL}
              className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              muted
              playsInline
              loop
              preload="none"
              aria-label="Vidéo de la cuisson de nos pizzas au feu de bois"
            />

            {/* Dégradé subtil en bas de vidéo pour le badge */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Badge d'authenticité technique en surimpression */}
            <div className="absolute bottom-6 left-6 z-10 hidden sm:flex items-center gap-3 rounded-full border border-white/15 bg-black/50 px-5 py-2.5 backdrop-blur-md">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/20 text-amber-500">
                <Flame className="h-4 w-4 fill-amber-500" />
              </div>
              <div className="text-left leading-tight">
                <div className="font-display text-sm font-bold tracking-wider text-white">
                  FOUR À BOIS À 450°C
                </div>
                <div className="text-[11px] font-medium tracking-wide text-white/70">
                  Cuisson Artisanale en 90 Secondes
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
