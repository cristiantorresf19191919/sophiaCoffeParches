"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShoppingBag,
  MapPin,
  Flame,
  Minus,
  Plus,
  Tag,
} from "lucide-react";
import Image from "next/image";
import { useMarketplaceStore } from "@/stores/marketplace-store";
import { formatCOP } from "@/lib/marketplace-data";
import ProductRating from "./ProductRating";
import { cn } from "@/lib/utils";

const ROAST_LABELS: Record<string, string> = {
  claro: "Tueste Claro",
  medio: "Tueste Medio",
  oscuro: "Tueste Oscuro",
};

export default function ProductDetail() {
  const selectedProduct = useMarketplaceStore((s) => s.selectedProduct);
  const setSelectedProduct = useMarketplaceStore((s) => s.setSelectedProduct);
  const addToCart = useMarketplaceStore((s) => s.addToCart);
  const [quantity, setQuantity] = useState(1);

  const product = selectedProduct;

  const handleClose = () => {
    setSelectedProduct(null);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    handleClose();
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/[0.08] bg-card shadow-2xl"
          >
            {/* Close */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-xl bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-black/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="relative w-full md:w-[45%] aspect-square md:aspect-auto md:min-h-[500px]">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover md:rounded-l-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-card/80" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  {product.isNew && (
                    <span className="px-3 py-1.5 rounded-lg bg-emerald-500/90 text-xs font-bold text-white uppercase tracking-wider">
                      Nuevo
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="px-3 py-1.5 rounded-lg bg-red-500/90 text-xs font-bold text-white uppercase tracking-wider">
                      -
                      {Math.round(
                        (1 - product.price / product.originalPrice) * 100
                      )}
                      %
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 md:p-8 flex flex-col">
                {/* Category & Origin */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    {product.origin}
                  </span>
                  {product.intensity > 0 && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Flame className="w-3 h-3" />
                        {ROAST_LABELS[product.roastLevel]}
                      </span>
                    </>
                  )}
                </div>

                {/* Name */}
                <h2 className="text-2xl md:text-3xl font-bold font-serif text-foreground mb-2">
                  {product.name}
                </h2>

                {/* Rating */}
                <ProductRating
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                  size="md"
                />

                {/* Description */}
                <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                  {product.longDescription}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-xs text-muted-foreground"
                    >
                      <Tag className="w-2.5 h-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Intensity */}
                {product.intensity > 0 && (
                  <div className="mt-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">
                        Intensidad
                      </span>
                      <span className="text-xs font-semibold text-amber-400">
                        {product.intensity}/10
                      </span>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ delay: i * 0.05 }}
                          className={cn(
                            "h-2 flex-1 rounded-full",
                            i < product.intensity
                              ? "bg-gradient-to-r from-amber-500 to-orange-500"
                              : "bg-white/[0.06]"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Price & Add to cart */}
                <div className="mt-auto pt-6 border-t border-white/[0.06] space-y-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-amber-400">
                      {formatCOP(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {formatCOP(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Quantity */}
                    <div className="flex items-center gap-0 border border-white/[0.08] rounded-xl overflow-hidden">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 h-10 flex items-center justify-center text-sm font-semibold border-x border-white/[0.08]">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Add to cart */}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleAddToCart}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 text-black font-bold text-sm uppercase tracking-wider hover:bg-amber-400 transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Agregar al carrito
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
