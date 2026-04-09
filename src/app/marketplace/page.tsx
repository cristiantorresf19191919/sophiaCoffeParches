"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useMarketplaceStore } from "@/stores/marketplace-store";

import MarketplaceHero from "@/components/marketplace/MarketplaceHero";
import FeaturedBanner from "@/components/marketplace/FeaturedBanner";
import SearchBar from "@/components/marketplace/SearchBar";
import CategoryFilter from "@/components/marketplace/CategoryFilter";
import ProductGrid from "@/components/marketplace/ProductGrid";
import ProductDetail from "@/components/marketplace/ProductDetail";
import CartDrawer from "@/components/marketplace/CartDrawer";
import CheckoutForm from "@/components/marketplace/CheckoutForm";
import CoffeeLoadingOverlay from "@/components/marketplace/CoffeeLoadingOverlay";
import OrderApprovedToast from "@/components/marketplace/OrderApprovedToast";

export default function MarketplacePage() {
  const toggleCart = useMarketplaceStore((s) => s.toggleCart);
  const getCartCount = useMarketplaceStore((s) => s.getCartCount);
  const isProcessing = useMarketplaceStore((s) => s.isProcessing);
  const cartCount = getCartCount();

  return (
    <main className="min-h-screen bg-background">
      {/* Floating cart button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 1.5, bounce: 0.4 }}
        onClick={toggleCart}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-2xl bg-amber-500 text-black flex items-center justify-center shadow-[0_8px_30px_rgba(245,158,11,0.3)] hover:bg-amber-400 hover:shadow-[0_8px_40px_rgba(245,158,11,0.4)] transition-all duration-300"
      >
        <ShoppingBag className="w-5 h-5" />
        {cartCount > 0 && (
          <motion.span
            key={cartCount}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white text-black text-[10px] font-bold flex items-center justify-center"
          >
            {cartCount}
          </motion.span>
        )}
      </motion.button>

      {/* Hero Section */}
      <MarketplaceHero />

      {/* Products Section */}
      <section id="products" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
        {/* Featured Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <FeaturedBanner />
        </motion.div>

        {/* Filters bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
        >
          <CategoryFilter />
          <SearchBar />
        </motion.div>

        {/* Product Grid */}
        <ProductGrid />
      </section>

      {/* Overlays & Modals */}
      <ProductDetail />
      <CartDrawer />
      <CheckoutForm />
      <CoffeeLoadingOverlay visible={isProcessing} />
      <OrderApprovedToast />
    </main>
  );
}
