import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartItem {
  id: string; // Combined key: variantId
  productId: string;
  variantId: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  stock: number;
}

export interface Coupon {
  code: string;
  discountType: "PERCENT" | "FIXED";
  value: number;
  minOrderValue: number | null;
  maxDiscount: number | null;
}

interface CartStore {
  items: CartItem[];
  coupon: Coupon | null;
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (coupon: Coupon | null) => void;
  getTotals: () => {
    subtotal: number;
    discount: number;
    shipping: number;
    tax: number;
    total: number;
  };
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      addItem: (newItem, qty = 1) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((item) => item.id === newItem.id);

        if (existingItem) {
          const updatedQty = Math.min(existingItem.quantity + qty, newItem.stock);
          set({
            items: currentItems.map((item) =>
              item.id === newItem.id ? { ...item, quantity: updatedQty } : item
            ),
          });
        } else {
          set({
            items: [...currentItems, { ...newItem, quantity: Math.min(qty, newItem.stock) }],
          });
        }
      },
      removeItem: (id) => {
        set({
          items: get().items.filter((item) => item.id !== id),
        });
      },
      updateQuantity: (id, quantity) => {
        const currentItems = get().items;
        const targetItem = currentItems.find((item) => item.id === id);
        if (!targetItem) return;

        const updatedQty = Math.max(1, Math.min(quantity, targetItem.stock));
        set({
          items: currentItems.map((item) =>
            item.id === id ? { ...item, quantity: updatedQty } : item
          ),
        });
      },
      clearCart: () => set({ items: [], coupon: null }),
      applyCoupon: (coupon) => set({ coupon }),
      getTotals: () => {
        const items = get().items;
        const coupon = get().coupon;

        const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

        let discount = 0;
        if (coupon) {
          if (!coupon.minOrderValue || subtotal >= coupon.minOrderValue) {
            if (coupon.discountType === "PERCENT") {
              const rawDiscount = (subtotal * coupon.value) / 100;
              discount = coupon.maxDiscount ? Math.min(rawDiscount, coupon.maxDiscount) : rawDiscount;
            } else {
              discount = Math.min(coupon.value, subtotal);
            }
          }
        }

        // Flat shipping $15, free above $150 (after discount)
        const eligibleSubtotal = Math.max(0, subtotal - discount);
        const shipping = eligibleSubtotal > 150 || items.length === 0 ? 0 : 15.0;

        // Estimated Tax: 8.25% of final subtotal
        const tax = parseFloat((eligibleSubtotal * 0.0825).toFixed(2));

        const total = parseFloat((eligibleSubtotal + shipping + tax).toFixed(2));

        return {
          subtotal: parseFloat(subtotal.toFixed(2)),
          discount: parseFloat(discount.toFixed(2)),
          shipping,
          tax,
          total,
        };
      },
    }),
    {
      name: "vogue-boutique-cart",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
