import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useCartStore = create(persist((set, get) => ({
  items: [],
  totalAmount: 0,
  addItem: (item) => {
    const newItems = [...get().items, { ...item, id: crypto.randomUUID() }];
    set({ items: newItems, totalAmount: newItems.reduce((sum, current) => sum + Number(current.totalPrice || 0), 0) });
  },
  removeItem: (itemId) => {
    const items = get().items.filter(item => item.id !== itemId);
    set({ items, totalAmount: items.reduce((sum, item) => sum + Number(item.totalPrice || 0), 0) });
  },
  updateItemQuantity: (itemId, quantity) => {
    const safeQuantity = Math.max(1, Math.min(100, Math.floor(Number(quantity) || 1)));
    const items = get().items.map(item => item.id === itemId
      ? { ...item, copies: safeQuantity, totalPrice: Math.round(Number(item.pricePerCopy || 0) * safeQuantity) }
      : item);
    set({ items, totalAmount: items.reduce((sum, item) => sum + Number(item.totalPrice || 0), 0) });
  },
  calculateTotal: () => set({ totalAmount: get().items.reduce((sum, item) => sum + Number(item.totalPrice || 0), 0) }),
  clearCart: () => {
    if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem('pending_order');
    set({ items: [], totalAmount: 0 });
  },
  getItemCount: () => get().items.reduce((count, item) => count + item.copies, 0),
}), { name: 'print-cart', storage: createJSONStorage(() => localStorage) }));

export default useCartStore;
