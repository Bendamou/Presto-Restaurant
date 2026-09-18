"use client";

import { useEffect, useRef } from "react";
import { Play, Sparkles, ExternalLink } from "lucide-react";
import { InstagramReel } from "@/types/supabase";
import { SOCIAL_LINKS } from "@/lib/site";

function OptimizedInstaCard({ reel }: { reel: InstagramReel }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  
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
    <a
      href={reel.instagram_link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Voir ce Reel de Presto Pizza Berkane sur Instagram"
      // Remplacé bg-zinc-900 par bg-[#171513]
      className="group relative block aspect-[9/16] overflow-hidden rounded-3xl border border-white/10 bg-[#171513] shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
    >
      <video
        ref={videoRef}
        src={reel.video_url}
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 transition-opacity duration-300 group-hover:opacity-90" />

      {/* Remplacé text-zinc-100 par text-white */}
      <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md border border-white/10">
        <Play className="h-3 w-3 fill-white" />
        <span>REEL</span>
      </div>

      <div className="absolute left-4 top-4 z-10 grid h-8 w-8 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md border border-white/10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-5 text-white">
        <p className="line-clamp-2 text-xs font-medium leading-relaxed text-stone-300">
          Découvrez les pizzas au feu de bois et les coulisses de Presto à Berkane.
        </p>
        <div className="mt-3 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-amber-500">
          <span>@presto.berkane</span>
        </div>
      </div>
    </a>
  );
}

export function InstagramFeed({ reels }: { reels: InstagramReel[] }) {
  const sortedReels = [...reels].sort((a, b) => a.display_order - b.display_order);

  return (
    <section
      id="shares"
      aria-labelledby="instagram-heading"
      className="relative mx-auto max-w-7xl px-4 pb-16 pt-6 sm:py-24 md:px-8"
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-1.5 text-xs font-bold tracking-widest text-amber-500 uppercase backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Social Vibes
        </div>

        {/* Remplacé text-zinc-100 par text-white */}
        <h2 id="instagram-heading" className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
          SUIVEZ-NOUS SUR <span className="bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 bg-clip-text text-transparent">INSTAGRAM</span>
        </h2>

        {/* Remplacé text-zinc-400 par text-stone-400 et text-zinc-100 par text-white */}
        <p className="mx-auto mt-4 max-w-xl text-base font-medium text-stone-400 sm:text-lg">
          Identifiez <span className="font-bold text-white">@presto.berkane</span> sur vos Reels et stories pour apparaître sur notre page.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {sortedReels.map((reel) => (
          <OptimizedInstaCard key={reel.id} reel={reel} />
        ))}
      </div>

      <div className="mt-12 flex w-full justify-center px-2 sm:px-0">
        <a
          href={SOCIAL_LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          // Remplacé text-zinc-950 par text-black
          className="group flex w-full sm:w-auto sm:inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full bg-amber-500 px-4 py-3.5 sm:px-8 sm:py-4 text-xs sm:text-sm font-bold tracking-wider text-black uppercase shadow-lg shadow-amber-500/20 transition-all duration-300 hover:scale-[1.02] sm:hover:scale-105 hover:bg-amber-400 hover:shadow-xl hover:shadow-amber-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0 sm:h-5 sm:w-5">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
          </svg>
          <span className="truncate">REJOINDRE LA COMMUNAUTÉ</span>
          <ExternalLink className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-5 sm:w-5" />
        </a>
      </div>
    </section>
  );
}
