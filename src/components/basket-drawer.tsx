"use client";

import { useEffect } from "react";
import { Minus, Plus, Trash2, X, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

// Numéro WhatsApp du restaurant Presto Berkane
const WHATSAPP_NUMBER = "+212611242103";

function formatOrderMessage(items: ReturnType<typeof useCart>["items"], total: number) {
  const lines = items.map(
    (i) => `• ${i.name} (${i.sizeLabel}) x${i.quantity} — ${i.price * i.quantity} DH`
  );
  return (
    `Bonjour Presto Berkane ! 🍕\n\n` +
    `Je souhaite commander :\n${lines.join("\n")}\n\n` +
    `Total : ${total.toFixed(2)} DH\n\n` +
    `Merci !`
  );
}

export function BasketDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, total, count, updateQuantity, removeItem } = useCart();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const handleOrder = () => {
    const whatsappUrl = new URL("https://api.whatsapp.com/send");
    whatsappUrl.searchParams.set("phone", WHATSAPP_NUMBER.replace(/\D/g, ""));
    whatsappUrl.searchParams.set("text", formatOrderMessage(items, total));

    window.open(whatsappUrl.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="basket-title"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[70] w-full max-w-[560px] transform border-l border-white/5 bg-[#100c09] shadow-2xl transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex min-h-[90px] items-center justify-between border-b border-white/10 px-7 py-5 sm:px-8">
            <h2
              id="basket-title"
              className="font-display text-[28px] tracking-wide text-white sm:text-3xl"
            >
              VOTRE PANIER <span className="text-orange-500">({count})</span>
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le panier"
              className="grid h-11 w-11 place-items-center text-stone-300 transition-colors hover:text-white"
            >
              <X className="h-7 w-7" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 scrollbar-hide sm:px-7">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center text-stone-500">
                <div className="mb-6 grid h-24 w-24 place-items-center rounded-full border border-white/5 bg-[#1b1511]">
                  <ShoppingBag className="h-10 w-10 text-stone-600" />
                </div>
                <p className="font-display text-2xl text-stone-300">Votre panier est vide</p>
                <p className="mt-2 max-w-xs text-sm">Ajoutez de délicieux plats depuis le menu.</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex min-h-[120px] items-center gap-4 rounded-[24px] border border-white/[0.04] bg-[#1b1511] px-4 py-4 shadow-lg sm:px-5"
                  >
                    {/* Les URLs des plats sont dynamiques et peuvent venir de plusieurs hébergeurs. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="h-[76px] w-[76px] shrink-0 rounded-full border-2 border-amber-500/40 bg-[#0c0a09] object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display text-[22px] leading-none text-white sm:text-2xl">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-stone-500">{item.sizeLabel}</p>
                      <p className="mt-2 font-display text-xl text-amber-400">
                        {item.price.toFixed(0)} DH
                      </p>
                    </div>

                    <div className="flex w-28 shrink-0 flex-col items-center gap-2 sm:w-32">
                      <div className="flex h-12 w-full items-center justify-between rounded-full border border-white/10 bg-[#100c09] px-2">
                        <button
                          type="button"
                          aria-label="Diminuer"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="grid h-8 w-8 place-items-center rounded-full text-stone-300 transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-5 text-center text-base font-semibold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Augmenter"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="grid h-8 w-8 place-items-center rounded-full text-stone-300 transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={`Supprimer ${item.name}`}
                        onClick={() => removeItem(item.id)}
                        className="grid h-8 w-8 place-items-center text-stone-500 transition-colors hover:text-red-500"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-white/10 bg-[#100c09] px-7 py-7 shadow-[0_-10px_30px_rgba(0,0,0,0.35)] sm:px-8">
            <div className="mb-7 flex items-end justify-between">
              <span className="font-display text-xl text-stone-400">TOTAL</span>
              <span className="font-display text-[38px] leading-none tracking-wide text-amber-400">
                {total.toFixed(2)} DH
              </span>
            </div>

            <button
              type="button"
              onClick={handleOrder}
              disabled={items.length === 0}
              className="flex min-h-[72px] w-full items-center justify-center gap-3 rounded-full bg-amber-400 px-5 py-4 font-display text-[18px] tracking-[0.12em] text-black transition-all hover:bg-amber-300 hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-none active:scale-[0.98] sm:text-2xl"
            >
              <MessageCircle className="h-6 w-6 shrink-0" />
              COMMANDER SUR WHATSAPP
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
