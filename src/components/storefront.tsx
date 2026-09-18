"use client";

import { useEffect, useRef, useState } from "react";
import { BasketDrawer } from "@/components/basket-drawer";
import { CraftSection } from "@/components/craft-section";
import { Hero } from "@/components/hero";
import { VideoSection } from "@/components/how-we-cook";
import { InstagramFeed } from "@/components/instagram-feed";
import { MenuSection } from "@/components/menu-section";
import { Reviews } from "@/components/reviews";
import { SiteHeader } from "@/components/site-header";
import { type CartItem, useCart } from "@/lib/cart";
import type { Category, InstagramReel, MenuItem } from "@/types/supabase";

type StorefrontProps = {
  categories: Category[];
  menuItems: MenuItem[];
  reels: InstagramReel[];
};

export function Storefront({ categories, menuItems, reels }: StorefrontProps) {
  const { addItem, count } = useCart();
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [isBasketBumping, setIsBasketBumping] = useState(false);
  const bumpTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (bumpTimer.current) clearTimeout(bumpTimer.current);
    };
  }, []);

  const handleAddItem = (item: Omit<CartItem, "quantity">) => {
    addItem(item);
    setIsBasketBumping(false);

    if (bumpTimer.current) clearTimeout(bumpTimer.current);
    bumpTimer.current = setTimeout(() => {
      setIsBasketBumping(true);
      bumpTimer.current = setTimeout(() => setIsBasketBumping(false), 600);
    }, 0);
  };

  return (
    <>
      <SiteHeader
        count={count}
        bump={isBasketBumping}
        onBasketClick={() => setIsBasketOpen(true)}
      />

      <main className="flex-1 overflow-x-hidden">
        <Hero />
        <CraftSection />
        <MenuSection categories={categories} items={menuItems} onAdd={handleAddItem} />
        <VideoSection />
        <Reviews />
        <InstagramFeed reels={reels} />
      </main>

      <BasketDrawer open={isBasketOpen} onClose={() => setIsBasketOpen(false)} />
    </>
  );
}
