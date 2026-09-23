import { Storefront } from "@/components/storefront";
import { OrderTicker } from "@/components/order-ticker";
import { SiteFooter } from "@/components/site-footer";
import { RestaurantJsonLd } from "@/components/restaurant-json-ld";
import { GoogleAnalytics } from "@/components/google-analytics";
import { createStaticClient } from "@/lib/supabase/static";

export default async function Home() {
  const supabase = createStaticClient();

  // TECHNIQUE D'EXPERT : Promise.all pour tout télécharger en parallèle à la compilation
  const [
    { data: categories, error: categoriesError },
    { data: menuItems, error: menuItemsError },
    { data: reels, error: reelsError }
  ] = await Promise.all([
    // 1. Requête pour les catégories
    supabase.from("categories").select("*").order("display_order", { ascending: true }),

    // 2. Requête pour les plats disponibles
    supabase.from("menu_items").select("*").eq("is_available", true).order("display_order", { ascending: true }),

    // 3. Requête pour les vidéos Instagram
    supabase.from("instagram_reels").select("*").order("display_order", { ascending: true })
  ]);

  // Keep the previous deployment live if Supabase is unavailable during a build.
  if (categoriesError || menuItemsError || reelsError) {
    throw new Error("Impossible de charger les données Supabase pour publier la page d'accueil.");
  }

  return (
    <>
      <RestaurantJsonLd />
      <Storefront
        categories={categories || []}
        menuItems={menuItems || []}
        reels={reels || []}
      />
      <OrderTicker />
      <SiteFooter />
      <GoogleAnalytics />
    </>
  );
}
