"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import { useMarketplaceStore } from "@/stores/marketplace-store";
import { formatCOP } from "@/lib/marketplace-data";
import CartItem from "./CartItem";

export default function CartDrawer() {
  const isCartOpen = useMarketplaceStore((s) => s.isCartOpen);
  const closeCart = useMarketplaceStore((s) => s.closeCart);
  const cart = useMarketplaceStore((s) => s.cart);
  const getCartTotal = useMarketplaceStore((s) => s.getCartTotal);
  const getCartCount = useMarketplaceStore((s) => s.getCartCount);
  const openCheckout = useMarketplaceStore((s) => s.openCheckout);

  const total = getCartTotal();
  const count = getCartCount();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-card border-l border-white/[0.08] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold font-serif text-foreground">
                    Tu Carrito
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {count} {count === 1 ? "producto" : "productos"}
                  </p>
                </div>
              </div>
              <button
                onClick={closeCart}
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <AnimatePresence>
                {cart.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center py-16"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-4">
                      <ShoppingBag className="w-7 h-7 text-muted-foreground" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-1">
                      Carrito vacio
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Agrega productos para comenzar
                    </p>
                  </motion.div>
                ) : (
                  cart.map((item, i) => (
                    <CartItem
                      key={item.product.id}
                      item={item}
                      index={i}
                    />
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/[0.06] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Subtotal
                  </span>
                  <span className="text-lg font-bold text-amber-400">
                    {formatCOP(total)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Envio calculado en el checkout
                </p>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={openCheckout}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-amber-500 text-black font-bold text-sm uppercase tracking-wider hover:bg-amber-400 transition-colors"
                >
                  Proceder al checkout
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
