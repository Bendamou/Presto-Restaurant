const PROMO_MESSAGES = [
  "Pâte fraîche, préparée chaque jour",
  "Cuisson authentique au feu de bois",
  "Sauce maison, saveur généreuse",
] as const;

export function PromoTicker() {
  return (
    <div className="absolute inset-x-0 bottom-0 z-30 overflow-hidden border-y border-black/15 bg-amber-500 shadow-[0_-8px_30px_rgba(0,0,0,0.22)]">
      <p className="sr-only">{PROMO_MESSAGES.join(". ")}</p>

      <div aria-hidden="true" className="overflow-hidden py-3 sm:py-4">
        <div className="flex w-max animate-promo-ticker whitespace-nowrap motion-reduce:animate-none">
          {[0, 1].map((groupIndex) => (
            <div
              key={groupIndex}
              className="flex shrink-0 items-center gap-6 pr-6"
            >
              {PROMO_MESSAGES.map((message) => (
                <div
                  key={`${groupIndex}-${message}`}
                  className="flex shrink-0 items-center gap-6"
                >
                  <span className="font-ticker text-[32px] uppercase leading-[1.3] tracking-[0.01em] text-black">
                    « {message} »
                  </span>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-black/75" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
