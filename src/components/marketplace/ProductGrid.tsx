"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, SearchX } from "lucide-react";
import { useMarketplaceStore } from "@/stores/marketplace-store";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const getFilteredProducts = useMarketplaceStore(
    (s) => s.getFilteredProducts
  );
  const searchQuery = useMarketplaceStore((s) => s.searchQuery);
  const selectedCategory = useMarketplaceStore((s) => s.selectedCategory);
  const products = getFilteredProducts();

  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-4">
          {searchQuery ? (
            <SearchX className="w-7 h-7 text-muted-foreground" />
          ) : (
            <Coffee className="w-7 h-7 text-muted-foreground" />
          )}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          No encontramos resultados
        </h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          {searchQuery
            ? `No hay productos que coincidan con "${searchQuery}"`
            : "No hay productos en esta categoria por el momento"}
        </p>
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${selectedCategory}-${searchQuery}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
      >
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
