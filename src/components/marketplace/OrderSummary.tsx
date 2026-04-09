"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useMarketplaceStore } from "@/stores/marketplace-store";
import { formatCOP } from "@/lib/marketplace-data";

const SHIPPING_COST = 12000;

export default function OrderSummary() {
  const cart = useMarketplaceStore((s) => s.cart);
  const getCartTotal = useMarketplaceStore((s) => s.getCartTotal);
  const subtotal = getCartTotal();
  const shipping = subtotal > 150000 ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
        Resumen del pedido
      </h3>

      {/* Items */}
      <div className="space-y-3">
        {cart.map((item, i) => (
          <motion.div
            key={item.product.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3"
          >
            <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={item.product.imageUrl}
                alt={item.product.name}
                fill
                className="object-cover"
              />
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-black text-[9px] font-bold flex items-center justify-center">
                {item.quantity}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {item.product.name}
              </p>
            </div>
            <span className="text-sm font-semibold text-foreground">
              {formatCOP(item.product.price * item.quantity)}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-white/[0.06] pt-3 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground">{formatCOP(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Envio</span>
          <span className="text-foreground">
            {shipping === 0 ? (
              <span className="text-emerald-400">Gratis</span>
            ) : (
              formatCOP(shipping)
            )}
          </span>
        </div>
        {shipping > 0 && (
          <p className="text-[10px] text-muted-foreground">
            Envio gratis en compras superiores a {formatCOP(150000)}
          </p>
        )}
        <div className="flex justify-between pt-2 border-t border-white/[0.06]">
          <span className="text-base font-bold text-foreground">Total</span>
          <motion.span
            key={total}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-xl font-bold text-amber-400"
          >
            {formatCOP(total)}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
