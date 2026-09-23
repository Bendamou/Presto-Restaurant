import Image from "next/image";
import { MapPin, Phone, ArrowUpRight, Clock3 } from "lucide-react";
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
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rejoignez-nous sur Facebook"
                className="group grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-black/10 text-[#1877f2] transition-all duration-300 hover:border-[#1877f2] hover:bg-[#1877f2] hover:text-white hover:shadow-lg hover:shadow-[#1877f2]/25 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877f2]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
                  <path d="M14.5 3C11.5 3 10 4.8 10 7.4V9H7v3.5h3V21h3.7v-8.5h2.7l.5-3.5h-3.2V7.7c0-.9.3-1.2 1.2-1.2h2V3.2c-.5-.1-1.3-.2-2.4-.2Z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suivez-nous sur Instagram"
                className="group grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-black/10 transition-all duration-300 hover:border-[#dd2a7b]/70 hover:bg-[#dd2a7b]/10 hover:shadow-lg hover:shadow-[#833ab4]/25 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dd2a7b]"
              >
                <span className="grid h-6 w-6 place-items-center rounded-[7px] bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white transition-transform duration-300 group-hover:scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                  </svg>
                </span>
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contacter Presto Pizza Berkane sur WhatsApp"
                className="group grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-black/10 text-[#25d366] transition-all duration-300 hover:border-[#25d366] hover:bg-[#25d366] hover:text-[#052e16] hover:shadow-lg hover:shadow-[#25d366]/25 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
                  <path d="M20.5 11.6a8.5 8.5 0 0 1-12.7 7.3L3 20l1.2-4.6a8.5 8.5 0 1 1 16.3-3.8Z" />
                  <path d="M8.4 7.8c.2-.3.4-.4.7-.4h.5c.3 0 .4.1.5.4l.9 1.8c.1.2.1.4-.1.6l-.7.8a7.5 7.5 0 0 0 2.8 2.8l.8-.7c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.5v.5c0 .3-.1.5-.4.7-.5.3-1 .4-1.6.3a8.6 8.6 0 0 1-6.5-6.5c-.1-.6 0-1.1.3-1.6Z" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Consulter Presto Pizza Berkane sur TripAdvisor"
                className="group grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-black/10 text-[#34e0a1] transition-all duration-300 hover:border-amber-500/60 hover:bg-amber-500 hover:text-black hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
                  <path d="M2 10.5 7 9a17 17 0 0 1 18 0l5 1.5-3.3 3" />
                  <circle cx="9.5" cy="18" r="6.5" />
                  <circle cx="22.5" cy="18" r="6.5" />
                  <circle cx="9.5" cy="18" r="2" fill="currentColor" stroke="none" />
                  <circle cx="22.5" cy="18" r="2" fill="currentColor" stroke="none" />
                  <path d="m15 16 1 2 1-2" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.restaurantGuru}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Consulter Presto Pizza Berkane sur Restaurant Guru"
                className="group grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-black/10 text-stone-300 transition-all duration-300 hover:border-amber-500/60 hover:bg-amber-500 hover:text-black hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
                  <path d="M4 3v9m3-9v9m3-9v9M4 12c0 2.2 1.3 3.8 3 4v13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="m21 3 3.4 6.9 7.6 1.1-5.5 5.4 1.3 7.6-6.8-3.6-6.8 3.6 1.3-7.6-5.5-5.4 7.6-1.1L21 3Z" fill="#dc2626" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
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
          <span>
            Site réalisé par{" "}
            <a
              href="https://www.instagram.com/amai__group/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-stone-300 underline decoration-amber-500/50 underline-offset-4 transition-colors hover:text-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              AMAI
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
