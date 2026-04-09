"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, MapPin, Flame } from "lucide-react";
import Image from "next/image";
import type { CoffeeProduct } from "@/types/marketplace";
import { formatCOP } from "@/lib/marketplace-data";
import { useMarketplaceStore } from "@/stores/marketplace-store";
import ProductRating from "./ProductRating";
import { cn } from "@/lib/utils";

interface Props {
  product: CoffeeProduct;
  index: number;
}

const ROAST_LABELS: Record<string, string> = {
  claro: "Claro",
  medio: "Medio",
  oscuro: "Oscuro",
};

const ROAST_COLORS: Record<string, string> = {
  claro: "bg-amber-300/20 text-amber-300",
  medio: "bg-orange-400/20 text-orange-400",
  oscuro: "bg-orange-700/20 text-orange-300",
};

export default function ProductCard({ product, index }: Props) {
  const addToCart = useMarketplaceStore((s) => s.addToCart);
  const setSelectedProduct = useMarketplaceStore((s) => s.setSelectedProduct);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden hover:border-amber-500/20 hover:bg-white/[0.04] transition-all duration-500 hover:shadow-[0_8px_40px_rgba(245,158,11,0.06)]"
    >
      {/* Image */}
      <button
        onClick={() => setSelectedProduct(product)}
        className="relative aspect-[4/3] overflow-hidden"
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {product.isNew && (
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/90 text-[10px] font-bold text-white uppercase tracking-wider">
              Nuevo
            </span>
          )}
          {product.originalPrice && (
            <span className="px-2.5 py-1 rounded-lg bg-red-500/90 text-[10px] font-bold text-white uppercase tracking-wider">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          )}
        </div>

        {/* Quick add */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-amber-500 hover:border-amber-500"
        >
          <ShoppingBag className="w-4 h-4" />
        </motion.button>
      </button>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Origin & Roast */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            {product.origin}
          </div>
          {product.intensity > 0 && (
            <span
              className={cn(
                "flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase",
                ROAST_COLORS[product.roastLevel]
              )}
            >
              <Flame className="w-2.5 h-2.5" />
              {ROAST_LABELS[product.roastLevel]}
            </span>
          )}
        </div>

        {/* Name */}
        <button
          onClick={() => setSelectedProduct(product)}
          className="text-left"
        >
          <h3 className="font-bold text-foreground group-hover:text-amber-400 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </button>

        {/* Description */}
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Intensity bar */}
        {product.intensity > 0 && (
          <div className="flex items-center gap-2 mt-3">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
              Intensidad
            </span>
            <div className="flex gap-0.5 flex-1">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    i < product.intensity
                      ? "bg-amber-500"
                      : "bg-white/[0.06]"
                  )}
                />
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/[0.06]">
          <div>
            <div className="text-lg font-bold text-amber-400">
              {formatCOP(product.price)}
            </div>
            {product.originalPrice && (
              <div className="text-xs text-muted-foreground line-through">
                {formatCOP(product.originalPrice)}
              </div>
            )}
          </div>
          <ProductRating
            rating={product.rating}
            reviewCount={product.reviewCount}
            showCount={false}
          />
        </div>
      </div>
    </motion.div>
  );
}
