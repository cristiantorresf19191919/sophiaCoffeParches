"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, ArrowLeft } from "lucide-react";
import { useMarketplaceStore } from "@/stores/marketplace-store";
import OrderSummary from "./OrderSummary";

export default function CheckoutForm() {
  const isCheckoutOpen = useMarketplaceStore((s) => s.isCheckoutOpen);
  const closeCheckout = useMarketplaceStore((s) => s.closeCheckout);
  const placeOrder = useMarketplaceStore((s) => s.placeOrder);
  const toggleCart = useMarketplaceStore((s) => s.toggleCart);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });

  const handleBack = () => {
    closeCheckout();
    toggleCart();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await placeOrder();
    setForm({ name: "", email: "", phone: "", address: "", city: "" });
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isValid =
    form.name.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.address.trim() &&
    form.city.trim();

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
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
            onClick={closeCheckout}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/[0.08] bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleBack}
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h2 className="text-lg font-bold font-serif text-foreground">
                    Checkout
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Completa tu pedido
                  </p>
                </div>
              </div>
              <button
                onClick={closeCheckout}
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="flex flex-col md:flex-row">
                {/* Form fields */}
                <div className="flex-1 p-6 space-y-4">
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                    Informacion de envio
                  </h3>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-muted-foreground mb-1.5">
                        Nombre completo
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="Juan Valdez"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-amber-500/40 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-muted-foreground mb-1.5">
                          Email
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            updateField("email", e.target.value)
                          }
                          placeholder="juan@email.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-amber-500/40 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-muted-foreground mb-1.5">
                          Telefono
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            updateField("phone", e.target.value)
                          }
                          placeholder="+57 300 123 4567"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-amber-500/40 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-muted-foreground mb-1.5">
                        Direccion
                      </label>
                      <input
                        type="text"
                        value={form.address}
                        onChange={(e) =>
                          updateField("address", e.target.value)
                        }
                        placeholder="Calle 10 #43A-20, El Poblado"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-amber-500/40 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-muted-foreground mb-1.5">
                        Ciudad
                      </label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => updateField("city", e.target.value)}
                        placeholder="Medellin"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-amber-500/40 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Order summary */}
                <div className="w-full md:w-72 p-6 md:border-l border-t md:border-t-0 border-white/[0.06] bg-white/[0.02]">
                  <OrderSummary />
                </div>
              </div>

              {/* Submit */}
              <div className="p-6 border-t border-white/[0.06]">
                <motion.button
                  type="submit"
                  disabled={!isValid}
                  whileHover={isValid ? { scale: 1.01 } : {}}
                  whileTap={isValid ? { scale: 0.98 } : {}}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-amber-500 text-black font-bold text-sm uppercase tracking-wider hover:bg-amber-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-amber-500"
                >
                  <CreditCard className="w-4 h-4" />
                  Confirmar pedido
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
