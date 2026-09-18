"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Phone, ShoppingBasket, Menu, X, ChevronRight, UtensilsCrossed, Camera, Star, MapPin, Flame } from "lucide-react";


interface SiteHeaderProps {
  count?: number;
  bump?: boolean;
  onBasketClick?: () => void;
}

const NAV_LINKS = [
  { label: "NOTRE ADN", href: "savoir-faire", icon: Flame, desc: "Notre savoir-faire artisanal" },
  { label: "MENU", href: "menu", icon: UtensilsCrossed, desc: "Notre carte artisanale" },
  { label: "AVIS", href: "reviews", icon: Star, desc: "Ce que vous en pensez" },
  { label: "GALERIE", href: "shares", icon: Camera, desc: "Nos moments en images" },
  { label: "CONTACT", href: "contacts", icon: MapPin, desc: "Où nous trouver" },
];

export function SiteHeader({
  count = 0,
  bump = false,
  onBasketClick,
}: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let animationFrame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const readingLine = window.scrollY + Math.min(window.innerHeight * 0.35, 280);
        let nextSection = "";

        for (const link of NAV_LINKS) {
          const section = document.getElementById(link.href);
          if (section && section.offsetTop <= readingLine) {
            nextSection = link.href;
          }
        }

        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
          nextSection = "contacts";
        }

        setActiveSection((current) => current === nextSection ? current : nextSection);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  // Défilement fluide SEO-friendly
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveSection(NAV_LINKS.some((link) => link.href === id) ? id : "");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      // Met à jour l'URL sans recharger la page pour le SEO contextuel
      window.history.pushState(null, "", `#${id}`); 
    }
  };

  return (
   <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl transition-all duration-300 shadow-xl shadow-black/20">
      
      {/* 1. Ligne lumineuse subtile tout en haut */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-75" />

      {/* 2. Transition fondue vers le Hero */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute inset-x-0 -bottom-6 h-6 bg-gradient-to-b from-zinc-950/75 to-transparent" 
      />

      {/* RESPONSIVITÉ : h-16 sur mobile, h-20 sur tablette/desktop. gap-2 au lieu de gap-6 */}
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-2 sm:gap-6 px-3 sm:px-4 md:px-8">
        
        {/* Brand / Logo */}
        <a 
          href="#top" 
          onClick={(e) => scrollToSection(e, "top")}
          className="group flex items-center gap-2.5 sm:gap-3 transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg shrink-0"
          aria-label="Retour en haut de la page Presto Berkane"
        >
          {/* Logo agrandi sur mobile (h-10 w-10 au lieu de h-8 w-8) */}
          <div className="relative h-10 w-10 sm:h-12 sm:w-12 shrink-0">
            <Image
              src="/logo.webp"
              alt="Logo Presto Berkane"
              fill
              sizes="(max-width: 640px) 40px, 48px"
              className="rounded-full object-cover ring-2 ring-amber-500/40 transition-all duration-300 group-hover:ring-amber-500 group-hover:shadow-[0_0_15px_-3px_rgba(245,158,11,0.5)]"
            />
          </div>
          {/* Texte du logo agrandi sur mobile (text-lg au lieu de text-base) */}
          <span className="font-display text-lg sm:text-xl md:text-2xl font-extrabold tracking-wide text-zinc-100 truncate">
            PRESTO <span className="text-amber-500 transition-colors group-hover:brightness-110">BERKANE</span>
          </span>
        </a>

        {/* Navigation Desktop Sémantique */}
        <nav className="hidden lg:flex items-center" aria-label="Navigation principale">
          <ul className="m-0 flex list-none items-center gap-5 p-0 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={`#${link.href}`}
                  onClick={(e) => scrollToSection(e, link.href)}
                  aria-current={activeSection === link.href ? "location" : undefined}
                  className={`relative rounded-sm py-2 text-xs font-semibold tracking-widest transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-amber-500 after:transition-transform after:duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 xl:text-sm ${
                    activeSection === link.href
                      ? "text-amber-500 after:scale-x-100"
                      : "text-zinc-400 after:scale-x-0 hover:text-amber-500 hover:after:scale-x-100"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bloc Droite : Téléphone & Panier */}
        <div className="flex items-center gap-2 sm:gap-4 ml-auto lg:ml-0">
          
          {/* Contact Phone Block (Desktop/Tablet) */}
          {/* 1. J'ai réduit le padding sur tablette (pl-4) et ajouté shrink-0 pour empêcher l'écrasement */}
          <div className="hidden md:flex items-center gap-3 border-l border-white/10 pl-4 lg:pl-6 shrink-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-500 ring-1 ring-amber-500/30">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </div>
            {/* 2. min-w-max garantit que cette zone prend toute la largeur dont elle a besoin */}
            <div className="leading-tight min-w-max">
              <a 
                href="tel:+212611242103" 
                /* 3. LE CORRECTIF PRINCIPAL : whitespace-nowrap empêche le retour à la ligne */
                /* J'ai aussi mis text-base sur tablette et text-lg sur grand écran pour un meilleur ajustement */
                className="block whitespace-nowrap font-display text-base lg:text-lg font-bold tracking-wide text-zinc-100 transition-colors hover:text-amber-500"
                aria-label="Appeler le 06 11 24 21 03"
              >
                06 11 24 21 03
              </a>
            </div>
          </div>

          {/* Basket / Cart Button */}
          <button
            onClick={onBasketClick}
            aria-label={`Voir le panier, ${count} articles`}
            className="group relative flex shrink-0 items-center gap-2 sm:gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-2 sm:px-5 sm:py-2.5 shadow-sm transition-all duration-300 hover:border-amber-500/60 hover:bg-amber-500/10 hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <ShoppingBasket 
              className={`h-4 w-4 sm:h-5 sm:w-5 text-amber-500 transition-transform duration-300 group-hover:scale-110 ${
                bump ? "animate-bounce" : ""
              }`} 
              aria-hidden="true"
            />
            <span className="hidden sm:inline whitespace-nowrap font-display text-sm font-bold tracking-wider text-zinc-100">
              PANIER{" "}
              <span className={count > 0 ? "text-amber-500 font-bold" : "text-zinc-500 font-normal"}>
                {count === 0 ? "(vide)" : `(${count})`}
              </span>
            </span>
            {/* La pastille est bien en absolute à l'intérieur du parent relative */}
            <span className="sm:hidden absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-950 text-[10px] font-bold text-amber-500 border border-amber-500/30">
              {count}
            </span>
          </button>

          {/* Menu Hamburger Mobile */}
          <button
            className="lg:hidden flex shrink-0 p-1.5 sm:p-2 text-zinc-300 hover:text-amber-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-md"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Déroulant (Design Application Luxe - Palette Onyx) */}
      <div 
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-neutral-950/98 backdrop-blur-3xl border-t border-neutral-900 ${
          isMobileMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0 border-transparent"
        }`}
      >
        <nav className="flex flex-col px-4 py-6 sm:px-6 gap-6" aria-label="Navigation mobile">
          
          {/* Grille de navigation enrichie */}
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;

              return (
                <a
                  key={link.label}
                  href={`#${link.href}`}
                  onClick={(e) => scrollToSection(e, link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`group flex items-center gap-4 rounded-2xl border p-3 transition-all duration-300 active:scale-[0.98] ${
                    isActive
                      ? "border-amber-500/25 bg-amber-500/10"
                      : "border-transparent hover:bg-neutral-900/60"
                  }`}
                >
                {/* Conteneur d'icône premium (Gris profond) */}
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-amber-500/30 group-hover:bg-amber-500/10 group-hover:text-amber-500 ${
                  isActive
                    ? "border-amber-500/30 bg-amber-500/10 text-amber-500"
                    : "border-neutral-800 bg-neutral-900 text-neutral-400"
                }`}>
                  <link.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                
                {/* Texte et Sous-texte (Contraste accentué) */}
                <div className="flex flex-col flex-1">
                  <span className={`text-base font-bold tracking-wide transition-colors group-hover:text-amber-500 ${isActive ? "text-amber-500" : "text-neutral-100"}`}>
                    {link.label}
                  </span>
                  <span className="text-xs font-medium text-neutral-500">
                    {link.desc}
                  </span>
                </div>
                
                {/* Flèche d'action */}
                <ChevronRight className={`h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:text-amber-500 ${isActive ? "text-amber-500" : "text-neutral-600"}`} />
              </a>
              );
            })}
          </div>
          
          {/* Section Call to Action */}
          <div className="px-3 pt-4 border-t border-neutral-800/60">
            <p className="text-center text-[10px] font-bold tracking-widest text-neutral-500 uppercase mb-3">
              Besoin de commander ?
            </p>
            <a 
              href="tel:+212611242103" 
              className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-amber-500 px-4 py-4 text-black shadow-[0_0_15px_-3px_rgba(245,158,11,0.2)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              {/* Effet "Shine" */}
              <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
                <div className="relative h-full w-10 bg-white/30" />
              </div>
              
              <Phone className="h-5 w-5 relative z-10" strokeWidth={2.5} />
              <span className="font-display text-lg font-extrabold tracking-wider relative z-10">
                06 11 24 21 03
              </span>
            </a>
          </div>

        </nav>
      </div>
    </header>
  );
}
