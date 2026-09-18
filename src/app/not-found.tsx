import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "Cette page n’existe pas. Retrouvez le menu de Presto Pizza à Berkane.",
};

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#0c0a09] px-4 py-16 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[100px]"
      />

      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <Link
          href="/"
          aria-label="Retour à l’accueil de Presto Pizza"
          className="relative mb-7 h-24 w-24 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <Image
            src="/logo.webp"
            alt="Logo Presto Pizza Berkane"
            fill
            sizes="96px"
            priority
            className="rounded-full object-cover ring-2 ring-amber-500/45"
          />
        </Link>

        <p className="font-display text-[7rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(245,158,11,0.8)] sm:text-[10rem]">
          404
        </p>
        <h1 className="mt-2 font-display text-4xl tracking-wide text-white sm:text-5xl">
          Cette page n’est pas au menu
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-400 sm:text-base">
          Le lien demandé est introuvable. Revenez à l’accueil ou consultez directement notre menu.
        </p>

        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 font-semibold text-white transition-colors hover:border-amber-500/60 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Retour à l’accueil
          </Link>
          <Link
            href="/#menu"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-500 px-6 font-semibold text-black transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
            Voir le menu
          </Link>
        </div>
      </div>
    </main>
  );
}

