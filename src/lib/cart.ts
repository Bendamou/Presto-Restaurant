import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useSyncExternalStore } from 'react';

export type CartItem = {
  id: string;
  name: string;
  description?: string;
  img: string;
  sizeLabel: string;
  price: number;
  quantity: number;
};

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      
      addItem: (item) =>
        set((state) => {
          const uniqueId = `${item.id}-${item.sizeLabel}`;
          const existingItem = state.items.find((i) => i.id === uniqueId);
          
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === uniqueId ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          
          return { items: [...state.items, { ...item, id: uniqueId, quantity: 1 }] };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((i) => i.id !== id) };
          }
          return {
            items: state.items.map((i) =>
              i.id === id ? { ...i, quantity } : i
            ),
          };
        }),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'presto-cart-storage', 
    }
  )
);

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

// HOOK SÉCURISÉ POUR NEXT.JS
export function useCart() {
  const store = useCartStore();
  const isMounted = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );

  const total = store.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = store.items.reduce((sum, item) => sum + item.quantity, 0);

  // Pendant le chargement serveur, on renvoie un panier vide par défaut pour éviter le bug visuel
  if (!isMounted) {
    return {
      items: [],
      addItem: store.addItem,
      removeItem: store.removeItem,
      updateQuantity: store.updateQuantity,
      clearCart: store.clearCart,
      total: 0,
      count: 0,
    };
  }

  // Une fois sur le client, on renvoie les vraies données
  return {
    ...store,
    total,
    count,
  };
}
