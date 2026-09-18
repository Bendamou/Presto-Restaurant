import Image from "next/image";
import { MapPin, Phone, Sparkles, ArrowUpRight, Clock3, Star } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contacts"
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#17130f_0%,#15110d_24%,#110e0b_48%,#0c0a08_72%,#050505_100%)]"
    >
      <h2 id="contact-heading" className="sr-only">
        Presto Pizza Berkane : contact, horaires et localisation
      </h2>
      {/* Halo d'ambiance, placé dans la partie sombre du dégradé. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-36 z-0 h-96 w-full max-w-4xl -translate-x-1/2 rounded-full bg-amber-500/[0.07] blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="relative z-10  flex h-28 items-center justify-center overflow-hidden sm:h-40 lg:h-52"
      >
        <span className="whitespace-nowrap mt-10 font-display text-[30vw] leading-none tracking-[0.04em] text-transparent opacity-30 [-webkit-text-stroke:2px_rgba(255,255,255,0.8)] sm:text-[25vw] lg:text-[14rem]">
          PRESTO
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-0 pt-8 sm:pt-12 md:px-8 lg:pt-10">
        
        {/* Grille principale à 3 colonnes */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-3 lg:gap-10">
          
          {/* 1. Colonne Marque & Identité */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <a href="#top" className="group inline-flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg">
                <div className="relative h-14 w-14 shrink-0">
                  <Image
                    src="/logo.webp"
                    alt="Logo Presto Berkane"
                    fill
                    sizes="56px"
                    className="rounded-full object-cover ring-2 ring-amber-500/40 transition-all duration-300 group-hover:ring-amber-500 group-hover:shadow-[0_0_15px_-3px_rgba(245,158,11,0.5)] bg-[#171513]"
                  />
                </div>
                {/* Remplacé text-zinc-100 par text-white */}
                <span className="font-display text-2xl font-extrabold tracking-wide text-white">
                  PRESTO <br />
                  <span className="text-amber-500 transition-colors group-hover:brightness-110">BERKANE</span>
                </span>
              </a>

              {/* Remplacé text-zinc-400 par text-stone-400 */}
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-200">
                Des repas préparés avec passion et authenticité. La meilleure adresse à Berkane pour savourer de véritables pizzas au feu de bois et burgers gourmets.
              </p>
            </div>

            {/* Réseaux sociaux */}
            <div className="flex items-center gap-3">
              {/* Remplacé bg-zinc-800/50 par bg-white/5, text-zinc-400 par text-stone-400 et hover:text-zinc-950 par hover:text-black */}
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rejoignez-nous sur Facebook"
                className="group grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-black/10 text-stone-300 transition-all duration-300 hover:border-amber-500/60 hover:bg-amber-500 hover:text-black hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 transition-transform duration-300 group-hover:scale-110">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suivez-nous sur Instagram"
                className="group grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-black/10 text-stone-300 transition-all duration-300 hover:border-amber-500/60 hover:bg-amber-500 hover:text-black hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 transition-transform duration-300 group-hover:scale-110">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Consulter Presto Pizza Berkane sur TripAdvisor"
                className="group grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-black/10 text-stone-300 transition-all duration-300 hover:border-amber-500/60 hover:bg-amber-500 hover:text-black hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <Star className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              </a>
            </div>
          </div>

          {/* 2. Colonne Carte Interactive */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              {/* Remplacé text-zinc-100 par text-white */}
              <h3 className="font-display text-lg font-bold tracking-wide text-white">
                Nous localiser
              </h3>
            </div>

            {/* Conteneur Iframe Maps : Remplacé bg-zinc-900 par bg-[#171513] */}
            <div className="group relative h-48 overflow-hidden rounded-2xl border border-white/10 bg-[#171513] shadow-lg transition-colors duration-300 hover:border-amber-500/40">
              <iframe
                title="Carte de localisation Presto Restaurant Berkane"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3143.557854749976!2d-2.3378495!3d34.9228896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd7823006b346cdb%3A0x5a23e11bfd2423a6!2sPresto!5e1!3m2!1sfr!2sma!4v1785530169861!5m2!1sfr!2sma"
                className="absolute inset-0 h-full w-full border-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Remplacé text-zinc-400 par text-stone-400 */}
            <div className="flex items-center justify-between text-xs text-stone-200 sm:text-sm">
              <span>Bd Mohammed V, Saha Lkobra, Berkane</span>
              <a
                href={SOCIAL_LINKS.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-amber-500 transition-colors hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-500 rounded-sm"
              >
                <span>Ouvrir dans Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* 3. Colonne Contacts */}
          <div className="flex flex-col gap-5 lg:pl-6">
            <h3 className="font-display text-lg font-bold tracking-wide text-white">
              Nous contacter
            </h3>

            <ul className="m-0 flex list-none flex-col gap-4 p-0 text-sm text-stone-200">
              <li className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-500">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="pt-1">
                  <span className="block font-bold text-white">Adresse</span>
                  <span>Bd Mohammed V, Saha Lkobra, Berkane</span>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-500">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="pt-1">
                  <span className="block font-bold text-white">Téléphone & Commandes</span>
                  <a
                    href="tel:+212611242103"
                    className="transition-colors hover:text-amber-500 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-500 rounded-sm"
                  >
                    +212 611 24 21 03
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-500">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="pt-1">
                  <span className="block font-bold text-white">Horaires</span>
                  <span>Tous les jours, de 12h00 à 02h00</span>
                </div>
              </li>

            </ul>
          </div>
        </div>

        <nav
          aria-label="Accès rapide aux sections de la page"
          className="mt-14 border-y border-white/5 py-5"
        >
          <ul className="m-0 flex list-none flex-wrap justify-center gap-x-6 gap-y-3 p-0 text-xs font-bold uppercase tracking-[0.12em] text-stone-400 sm:text-sm">
            <li><a href="#savoir-faire" className="transition-colors hover:text-amber-500">Notre savoir-faire</a></li>
            <li><a href="#menu" className="transition-colors hover:text-amber-500">Menu et prix</a></li>
            <li><a href="#cuisson-feu-bois" className="transition-colors hover:text-amber-500">Cuisson au feu de bois</a></li>
            <li><a href="#reviews" className="transition-colors hover:text-amber-500">Avis clients</a></li>
            <li><a href="#shares" className="transition-colors hover:text-amber-500">Instagram</a></li>
          </ul>
        </nav>

        {/* Barre inférieure : Copyright & Mentions */}
        <div className="flex flex-col items-center justify-between gap-4 py-8 text-xs text-stone-500 sm:text-sm md:flex-row">
          <span>© {year} Presto Berkane — Tous droits réservés.</span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            Fait avec passion à Berkane, Maroc
          </span>
        </div>
      </div>
    </footer>
  );
}
