"use client";

import React from "react";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import type { MarketplaceCartItem } from "@/types/marketplace";
import { formatCOP } from "@/lib/marketplace-data";
import { useMarketplaceStore } from "@/stores/marketplace-store";

interface Props {
  item: MarketplaceCartItem;
  index: number;
}

export default function CartItem({ item, index }: Props) {
  const updateQuantity = useMarketplaceStore((s) => s.updateQuantity);
  const removeFromCart = useMarketplaceStore((s) => s.removeFromCart);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20, height: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] group"
    >
      {/* Image */}
      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
        <Image
          src={item.product.imageUrl}
          alt={item.product.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-foreground truncate">
          {item.product.name}
        </h4>
        <p className="text-xs text-muted-foreground">{item.product.origin}</p>
        <p className="text-sm font-bold text-amber-400 mt-0.5">
          {formatCOP(item.product.price * item.quantity)}
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-end gap-2">
        <button
          onClick={() => removeFromCart(item.product.id)}
          className="w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-red-400 hover:bg-red-500/10 transition-all"
        >
          <Trash2 className="w-3 h-3" />
        </button>

        <div className="flex items-center gap-0 border border-white/[0.08] rounded-lg overflow-hidden">
          <button
            onClick={() =>
              updateQuantity(item.product.id, item.quantity - 1)
            }
            className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-colors"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="w-7 h-7 flex items-center justify-center text-xs font-semibold border-x border-white/[0.08]">
            {item.quantity}
          </span>
          <button
            onClick={() =>
              updateQuantity(item.product.id, item.quantity + 1)
            }
            className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-colors"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
