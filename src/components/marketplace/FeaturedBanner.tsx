"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import { MOCK_PRODUCTS, formatCOP } from "@/lib/marketplace-data";
import { useMarketplaceStore } from "@/stores/marketplace-store";

const FEATURED = MOCK_PRODUCTS.filter((p) => p.isFeatured);

export default function FeaturedBanner() {
  const [current, setCurrent] = useState(0);
  const setSelectedProduct = useMarketplaceStore((s) => s.setSelectedProduct);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % FEATURED.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const product = FEATURED[current];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-r from-amber-500/[0.06] via-transparent to-orange-500/[0.04]"
    >
      {/* Decorative glow */}
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-amber-500/[0.06] blur-[80px]" />

      <div className="relative flex flex-col sm:flex-row items-center gap-6 p-6 sm:p-8">
        {/* Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0 ring-2 ring-amber-500/20"
          >
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="flex-1 min-w-0"
          >
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest">
                Destacado
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-serif text-foreground mb-1">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {product.description}
            </p>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-sm font-semibold text-foreground">
                  {product.rating}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({product.reviewCount})
                </span>
              </div>
              <div className="text-lg font-bold text-amber-400">
                {formatCOP(product.price)}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <button
          onClick={() => setSelectedProduct(product)}
          className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-semibold hover:bg-amber-500/20 transition-all duration-300 flex-shrink-0"
        >
          Ver detalle
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 pb-4">
        {FEATURED.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === current ? "w-6 bg-amber-400" : "w-2 bg-white/10"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
