const ORDER_MESSAGES = [
  "Commander en ligne",
  "À emporter",
  "Sur place",
  "Livraison à Berkane",
] as const;

export function OrderTicker() {
  return (
    <section
      aria-label="Nos options de commande"
      className="relative overflow-hidden border-y border-amber-400/30 bg-white text-black shadow-[0_-12px_40px_rgba(245,158,11,0.08)]"
    >
      <a
        href="#menu"
        className="group block py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black sm:py-5"
      >
        <span className="sr-only">
          Commander en ligne, à emporter, sur place ou en livraison à Berkane.
          Découvrir le menu.
        </span>

        <div
          aria-hidden="true"
          className="flex w-max animate-order-ticker whitespace-nowrap motion-reduce:animate-none group-hover:[animation-play-state:paused]"
        >
          {[0, 1].map((groupIndex) => (
            <div
              key={groupIndex}
              className="flex shrink-0 items-center gap-5 pr-5 sm:gap-8 sm:pr-8"
            >
              {ORDER_MESSAGES.map((message, messageIndex) => (
                <div
                  key={`${groupIndex}-${message}`}
                  className="flex shrink-0 items-center gap-5 sm:gap-8"
                >
                  <span
                    className={
                      messageIndex % 2 === 0
                        ? "font-ticker text-[32px] uppercase leading-[1.3] tracking-[0.01em]"
                        : "font-ticker text-[32px] uppercase leading-[1.3] tracking-[0.01em] text-transparent [-webkit-text-stroke:1px_rgba(0,0,0,0.9)]"
                    }
                  >
                    {message}
                  </span>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-black text-amber-500 sm:h-8 sm:w-8">
                    <span className="text-lg leading-none sm:text-2xl">✦</span>
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </a>
    </section>
  );
}
