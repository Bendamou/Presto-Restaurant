export interface Category {
  id: string;
  name: string;
  slug: string;
  display_order: number;
}

export interface ItemVariant {
  label: string; // Ex: "Seul", "Menu", "M", "L", "100 g"
  price: number;
}

export interface MenuItem {
  id: string;
  category_id: string;
  title: string;
  description?: string;
  image_url?: string;
  display_order: number;
  is_available: boolean;
  is_featured: boolean;
  variants: ItemVariant[];
}

export interface ItemOption {
  id: string;
  name: string;
  price: number;
  image_url?: string;
  display_order: number;
}

export type InstagramReel = {
  id: number;
  video_url: string;
  instagram_link: string;
  display_order: number;
};