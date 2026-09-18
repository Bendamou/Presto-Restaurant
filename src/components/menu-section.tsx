"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { CartItem } from "@/lib/cart";
import { DEFAULT_DISH_IMAGE, getDishImageUrl } from "@/lib/dish-image";
import type { Category, MenuItem } from "@/types/supabase";

type AddToCartItem = Omit<CartItem, "quantity">;

const MIN_MARQUEE_ITEMS = 10;

// --- 1. SOUS-COMPOSANT : LA CARTE DU PLAT ---
function MenuCard({
  item,
  onAdd,
}: {
  item: MenuItem;
  onAdd: (payload: AddToCartItem) => void;
}) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  
  const currentVariant = item.variants && item.variants.length > 0 
    ? item.variants[selectedVariantIdx] 
    : { label: "Standard", price: 0 };

  return (
    <article className="group flex w-[85vw] max-w-[340px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-3xl border border-white/5 bg-[#171513] p-5 transition-transform duration-300 hover:-translate-y-1 sm:w-full sm:max-w-none">
      
      {/* Haut : Image et Texte */}
      <div className="flex items-start gap-4">
        <div className="relative h-20 w-20 shrink-0">
          {/* IMAGE BLINDÉE */}
          <Image
            src={getDishImageUrl(item.image_url)}
            alt={`${item.title} chez Presto Pizza Berkane`}
            fill
            unoptimized
            className="p-[2px] rounded-[40%] object-cover ring-2 ring-amber-500/30 transition-transform duration-500 group-hover:rotate-6 bg-[#0c0a09]"
            onError={(e) => {
              e.currentTarget.src = DEFAULT_DISH_IMAGE;
              e.currentTarget.srcset = "";
            }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-2xl uppercase text-stone-100">{item.title}</h3>
          <p className="mt-1 line-clamp-2 text-xs font-medium leading-relaxed text-stone-400">
            {item.description}
          </p>
        </div>
      </div>

      {/* Milieu : Sélecteur de Taille */}
      {item.variants && item.variants.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.variants.map((v, i) => (
            <button
              key={v.label}
              onClick={() => setSelectedVariantIdx(i)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold tracking-wide transition-all duration-200 ${
                selectedVariantIdx === i
                  ? "bg-amber-500 text-black shadow-[0_0_15px_-3px_rgba(245,158,11,0.4)]"
                  : "bg-[#25221f] text-stone-400 hover:text-stone-100"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      )}

      {/* Bas : Prix et Bouton */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-1">
          <span key={currentVariant.price} className="animate-[fade-in_0.2s_ease-out] font-display text-3xl font-black text-amber-500">
            {currentVariant.price}
          </span>
          <span className="text-sm font-bold text-stone-500">DH</span>
        </div>
        
        <button
          onClick={() =>
            onAdd({
              id: item.id,
              name: item.title,
              img: getDishImageUrl(item.image_url),
              sizeLabel: currentVariant.label,
              price: currentVariant.price,
            })
          }
          className="flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2.5 text-sm font-bold text-black transition-transform hover:scale-105 active:scale-95"
        >
          <Plus className="h-4 w-4" strokeWidth={3} /> 
          AJOUTER
        </button>
      </div>
    </article>
  );
}

// --- 2. COMPOSANT PRINCIPAL : MENU SECTION ---
interface MenuSectionProps {
  categories: Category[];
  items: MenuItem[];
  onAdd: (payload: AddToCartItem) => void;
}

function FeaturedMenuPill({ item }: { item: MenuItem }) {
  const startingPrice = item.variants?.[0]?.price;

  return (
    <div className="flex shrink-0 items-center gap-3 rounded-full border border-amber-500/20 bg-[#171513] py-1.5 pl-1.5 pr-5 shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
      <div className="relative h-11 w-11 shrink-0">
        <Image
          src={getDishImageUrl(item.image_url)}
          alt=""
          fill
          unoptimized
          className="rounded-full bg-[#0c0a09] object-cover"
          onError={(event) => {
            event.currentTarget.src = DEFAULT_DISH_IMAGE;
            event.currentTarget.srcset = "";
          }}
        />
      </div>

      <span className="font-display text-[18px] uppercase tracking-wide text-stone-200">
        {item.title}
      </span>

      {typeof startingPrice === "number" && (
        <span className="font-display text-sm font-bold text-amber-500">
          {startingPrice} DH
        </span>
      )}
    </div>
  );
}

export function MenuSection({ categories, items, onAdd }: MenuSectionProps) {
  const [activeSlug, setActiveSlug] = useState<string>(
    categories.length > 0 ? categories[0].slug : ""
  );

  const featuredItems = items.filter((item) => item.is_featured);
  const marqueeRepeatCount =
    featuredItems.length === 0
      ? 0
      : Math.max(1, Math.ceil(MIN_MARQUEE_ITEMS / featuredItems.length));
  const marqueeGroup = Array.from(
    { length: marqueeRepeatCount },
    () => featuredItems,
  ).flat();

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="relative overflow-hidden bg-[#0c0a09] pb-2 pt-14 sm:py-20"
    >
      
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h2 id="menu-heading" className="font-display text-5xl font-extrabold uppercase leading-tight text-white md:text-6xl">
          NOTRE <span className="text-amber-500">MENU</span>
        </h2>
        <p className="mt-3 max-w-xl text-base font-medium text-stone-400">
          Découvrez le menu de Presto Pizza Berkane : pizzas au feu de bois,
          tacos et burgers. Choisissez une catégorie et votre taille pour
          afficher le prix en dirhams.
        </p>
      </div>

      {/* Le ruban n'existe que lorsqu'au moins un plat est mis en avant. */}
      {featuredItems.length > 0 && (
        <div className="mt-10 overflow-hidden py-4" aria-hidden="true">
          <div className="flex w-max animate-marquee whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map((groupIndex) => (
              <div
                key={groupIndex}
                className="flex shrink-0 items-center gap-4 pr-4"
              >
                {marqueeGroup.map((item, itemIndex) => (
                  <FeaturedMenuPill
                    key={`${groupIndex}-${item.id}-${itemIndex}`}
                    item={item}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto mt-8 max-w-7xl px-4 sm:mt-10 md:px-8">
        
        {/* Navigation des Catégories */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 scrollbar-hide md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
          {categories.map((c) => {
            return (
              <button
                key={c.id}
                onClick={() => setActiveSlug(c.slug)}
                aria-label={`Afficher la catégorie ${c.name}`}
                aria-pressed={activeSlug === c.slug}
                className={`shrink-0 snap-start whitespace-nowrap rounded-full px-5 py-2.5 font-display text-[18px] uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                  activeSlug === c.slug
                    ? "bg-amber-500 text-black shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] scale-105"
                    : "bg-[#171513] text-stone-400 border border-white/5 hover:bg-[#25221f] hover:text-stone-100"
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Affichage des Plats */}
        <div className="mt-6 sm:mt-8 sm:min-h-[500px]">
          {categories.map((category) => {
            const categoryItems = items
              .filter((item) => item.category_id === category.id && item.is_available)
              .sort((a, b) => a.display_order - b.display_order);

            return (
              <div
                key={category.id}
                className={`${activeSlug === category.slug ? "flex sm:grid" : "hidden"} animate-[fade-in_0.4s_ease-out] -mx-4 snap-x snap-mandatory overflow-x-auto px-4 pb-2 scrollbar-hide sm:mx-0 sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-8 lg:grid-cols-3 gap-6`}
              >
                {categoryItems.map((item) => (
                  <MenuCard key={item.id} item={item} onAdd={onAdd} />
                ))}
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
