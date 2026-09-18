"use client";

import { ArrowRight, UtensilsCrossed, Layers } from "lucide-react";
import Link from "next/link";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function AdminDashboard() {
  return (
    <div className="max-w-5xl py-4 px-4 sm:px-0">
      <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Bienvenue sur votre espace !</h1>
      <p className="mt-4 text-lg text-stone-400">
        Gérez facilement le contenu de votre site vitrine. Les modifications sont enregistrées en temps réel.
      </p>

      {/* Grille des 3 sections d'administration */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        
        {/* 1. Carte Instagram */}
        <div className="group relative rounded-3xl border border-white/10 bg-[#171513] p-8 transition-all hover:border-amber-500/50 hover:bg-[#1f1c1a]">
          <div className="mb-6 inline-flex rounded-2xl bg-amber-500/10 p-4 text-amber-500">
            <InstagramIcon className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-white">Vidéos Instagram</h2>
          <p className="mt-2 text-sm text-stone-400">Gérez les Reels affichés sur la page d&apos;accueil avec vos liens Cloudinary.</p>
          <Link href="/admin/insta" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-amber-500 transition-colors group-hover:text-amber-400">
            Gérer les vidéos <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 2. Carte Menu */}
        <div className="group relative rounded-3xl border border-white/10 bg-[#171513] p-8 transition-all hover:border-amber-500/50 hover:bg-[#1f1c1a]">
          <div className="mb-6 inline-flex rounded-2xl bg-amber-500/10 p-4 text-amber-500">
            <UtensilsCrossed className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-white">La Carte & Menu</h2>
          <p className="mt-2 text-sm text-stone-400">Ajoutez de nouveaux plats, modifiez les prix et gérez la disponibilité.</p>
          <Link href="/admin/menu" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-amber-500 transition-colors group-hover:text-amber-400">
            Gérer le menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3. Carte Catégories (Nouveau) */}
        <div className="group relative rounded-3xl border border-white/10 bg-[#171513] p-8 transition-all hover:border-amber-500/50 hover:bg-[#1f1c1a]">
          <div className="mb-6 inline-flex rounded-2xl bg-amber-500/10 p-4 text-amber-500">
            <Layers className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-white">Catégories</h2>
          <p className="mt-2 text-sm text-stone-400">Organisez l&apos;ordre d&apos;affichage de vos catégories (Pizzas, Tacos, Burgers...).</p>
          <Link href="/admin/categories" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-amber-500 transition-colors group-hover:text-amber-400">
            Gérer les catégories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
