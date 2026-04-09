export type CoffeeCategory =
  | "all"
  | "espresso"
  | "pour-over"
  | "cold-brew"
  | "latte"
  | "specialty"
  | "equipment";

export type RoastLevel = "claro" | "medio" | "oscuro";

export interface CoffeeProduct {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  category: CoffeeCategory;
  rating: number;
  reviewCount: number;
  tags: string[];
  origin: string;
  roastLevel: RoastLevel;
  intensity: number;
  isFeatured: boolean;
  isNew: boolean;
  inStock: boolean;
}

export interface MarketplaceCartItem {
  product: CoffeeProduct;
  quantity: number;
}

export interface CoffeeOrder {
  id: string;
  items: MarketplaceCartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: "pending" | "processing" | "approved" | "shipped";
  customerName: string;
  customerEmail: string;
  createdAt: Date;
}
