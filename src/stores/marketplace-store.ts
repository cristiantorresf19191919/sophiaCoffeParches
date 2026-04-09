import { create } from "zustand";
import type {
  CoffeeProduct,
  CoffeeCategory,
  MarketplaceCartItem,
} from "@/types/marketplace";
import { MOCK_PRODUCTS } from "@/lib/marketplace-data";

interface MarketplaceState {
  // Products
  selectedCategory: CoffeeCategory;
  searchQuery: string;
  selectedProduct: CoffeeProduct | null;

  // Cart
  cart: MarketplaceCartItem[];
  isCartOpen: boolean;

  // Checkout & Order
  isCheckoutOpen: boolean;
  isProcessing: boolean;
  orderApproved: boolean;
  orderId: string | null;

  // Computed
  getFilteredProducts: () => CoffeeProduct[];
  getCartTotal: () => number;
  getCartCount: () => number;

  // Actions
  setCategory: (category: CoffeeCategory) => void;
  setSearchQuery: (query: string) => void;
  setSelectedProduct: (product: CoffeeProduct | null) => void;
  addToCart: (product: CoffeeProduct) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  placeOrder: () => Promise<void>;
  dismissOrderApproved: () => void;
}

export const useMarketplaceStore = create<MarketplaceState>((set, get) => ({
  selectedCategory: "all",
  searchQuery: "",
  selectedProduct: null,
  cart: [],
  isCartOpen: false,
  isCheckoutOpen: false,
  isProcessing: false,
  orderApproved: false,
  orderId: null,

  getFilteredProducts: () => {
    const { selectedCategory, searchQuery } = get();
    let products = MOCK_PRODUCTS;

    if (selectedCategory !== "all") {
      products = products.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return products;
  },

  getCartTotal: () => {
    return get().cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  },

  getCartCount: () => {
    return get().cart.reduce((sum, item) => sum + item.quantity, 0);
  },

  setCategory: (category) => set({ selectedCategory: category }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),

  addToCart: (product) => {
    const { cart } = get();
    const existing = cart.find((item) => item.product.id === product.id);

    if (existing) {
      set({
        cart: cart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
        isCartOpen: true,
      });
    } else {
      set({
        cart: [...cart, { product, quantity: 1 }],
        isCartOpen: true,
      });
    }
  },

  removeFromCart: (productId) => {
    set({ cart: get().cart.filter((item) => item.product.id !== productId) });
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set({
      cart: get().cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    });
  },

  clearCart: () => set({ cart: [] }),

  toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen })),
  closeCart: () => set({ isCartOpen: false }),

  openCheckout: () => set({ isCheckoutOpen: true, isCartOpen: false }),
  closeCheckout: () => set({ isCheckoutOpen: false }),

  placeOrder: async () => {
    set({ isProcessing: true, isCheckoutOpen: false });

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 7000));

    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;
    set({
      isProcessing: false,
      orderApproved: true,
      orderId,
      cart: [],
    });
  },

  dismissOrderApproved: () => set({ orderApproved: false, orderId: null }),
}));
