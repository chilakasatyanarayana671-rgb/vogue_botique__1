import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface WishlistStore {
  productIds: string[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlist = create<WishlistStore>()(
  persist(
    (set, get) => ({
      productIds: [],
      addToWishlist: (productId) => {
        const currentIds = get().productIds;
        if (!currentIds.includes(productId)) {
          set({ productIds: [...currentIds, productId] });
        }
      },
      removeFromWishlist: (productId) => {
        set({
          productIds: get().productIds.filter((id) => id !== productId),
        });
      },
      toggleWishlist: (productId) => {
        const currentIds = get().productIds;
        if (currentIds.includes(productId)) {
          set({ productIds: currentIds.filter((id) => id !== productId) });
        } else {
          set({ productIds: [...currentIds, productId] });
        }
      },
      isInWishlist: (productId) => {
        return get().productIds.includes(productId);
      },
      clearWishlist: () => set({ productIds: [] }),
    }),
    {
      name: "vogue-boutique-wishlist",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
