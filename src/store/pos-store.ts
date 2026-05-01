import { create } from 'zustand';
import type { CartItem, POSState } from '@/types';

export const usePOSCart = create<POSState>((set, get) => ({
  items: [],
  customerId: undefined,
  discount: 0,
  paymentMethod: 'CASH',

  addItem: (item: CartItem) => {
    set((state) => {
      const existingItem = state.items.find((i) => i.productId === item.productId);

      if (existingItem) {
        return {
          items: state.items.map((i) =>
            i.productId === item.productId
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }

      return { items: [...state.items, item] };
    });
  },

  removeItem: (productId: string) => {
    set((state) => ({
      items: state.items.filter((i) => i.productId !== productId),
    }));
  },

  updateQuantity: (productId: string, quantity: number) => {
    set((state) => {
      if (quantity <= 0) {
        return {
          items: state.items.filter((i) => i.productId !== productId),
        };
      }

      const item = state.items.find((i) => i.productId === productId);
      if (item && quantity > item.maxStock) {
        return { items: state.items };
      }

      return {
        items: state.items.map((i) =>
          i.productId === productId ? { ...i, quantity } : i
        ),
      };
    });
  },

  clearCart: () => {
    set({ items: [], customerId: undefined, discount: 0 });
  },

  setCustomer: (customerId?: string) => {
    set({ customerId });
  },

  setDiscount: (discount: number) => {
    set({ discount });
  },

  setPaymentMethod: (paymentMethod) => {
    set({ paymentMethod });
  },

  get subtotal() {
    const state = get();
    return state.items.reduce(
      (sum, item) => sum + item.salePrice * item.quantity,
      0
    );
  },

  get taxAmount() {
    const state = get();
    return state.items.reduce(
      (sum, item) => sum + (item.salePrice * item.quantity * item.taxRate) / 100,
      0
    );
  },

  get totalAmount() {
    const state = get();
    return state.subtotal + state.taxAmount - state.discount;
  },
}));
