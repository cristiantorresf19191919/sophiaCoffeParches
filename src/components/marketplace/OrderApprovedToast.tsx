"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Coffee, Package, X } from "lucide-react";
import { useMarketplaceStore } from "@/stores/marketplace-store";

const AUTO_DISMISS_MS = 8000;

export default function OrderApprovedToast() {
  const orderApproved = useMarketplaceStore((s) => s.orderApproved);
  const orderId = useMarketplaceStore((s) => s.orderId);
  const dismissOrderApproved = useMarketplaceStore(
    (s) => s.dismissOrderApproved
  );
  const [timeLeft, setTimeLeft] = useState(100);

  // Auto-dismiss countdown
  useEffect(() => {
    if (!orderApproved) {
      setTimeLeft(100);
      return;
    }

    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 100 - (elapsed / AUTO_DISMISS_MS) * 100);
      setTimeLeft(remaining);
      if (remaining <= 0) {
        dismissOrderApproved();
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [orderApproved, dismissOrderApproved]);

  return (
    <AnimatePresence>
      {orderApproved && (
        <motion.div
          initial={{ opacity: 0, x: 100, y: -20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 100, scale: 0.95 }}
          transition={{ type: "spring", duration: 0.6, bounce: 0.3 }}
          className="fixed top-6 right-6 z-[9999] w-[380px] max-w-[calc(100vw-48px)]"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0c1020]/90 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_40px_rgba(245,158,11,0.08)]">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

            {/* Confetti particles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  left: `${10 + i * 11}%`,
                  top: "20%",
                  backgroundColor:
                    i % 3 === 0
                      ? "#f59e0b"
                      : i % 3 === 1
                        ? "#34d399"
                        : "#fb923c",
                }}
                initial={{ opacity: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  y: [0, -20 - i * 5, -40 - i * 8],
                  x: [0, (i % 2 === 0 ? 1 : -1) * (10 + i * 3)],
                  scale: [0.5, 1.2, 0.3],
                }}
                transition={{
                  duration: 1.5,
                  delay: 0.2 + i * 0.08,
                  ease: "easeOut",
                }}
              />
            ))}

            <div className="p-5">
              <div className="flex items-start gap-4">
                {/* Animated checkmark */}
                <div className="relative flex-shrink-0">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      duration: 0.5,
                      delay: 0.2,
                      bounce: 0.5,
                    }}
                    className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        duration: 0.4,
                        delay: 0.4,
                        bounce: 0.6,
                      }}
                    >
                      <Check className="w-6 h-6 text-emerald-400" strokeWidth={3} />
                    </motion.div>
                  </motion.div>

                  {/* Pulse ring */}
                  <motion.div
                    className="absolute inset-0 rounded-xl border-2 border-emerald-400/30"
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>

                {/* Text content */}
                <div className="flex-1 min-w-0">
                  <motion.h4
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-base font-bold text-foreground"
                  >
                    Pedido Aprobado
                  </motion.h4>
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-sm text-muted-foreground mt-0.5"
                  >
                    Tu cafe de especialidad esta en camino
                  </motion.p>

                  {/* Order details */}
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-3 flex items-center gap-3"
                  >
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/15">
                      <Package className="w-3 h-3 text-amber-400" />
                      <span className="text-[11px] font-semibold text-amber-400 font-mono">
                        {orderId}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                      <Coffee className="w-3 h-3 text-muted-foreground" />
                      <span className="text-[11px] text-muted-foreground">
                        Preparando
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Close button */}
                <button
                  onClick={dismissOrderApproved}
                  className="flex-shrink-0 w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/[0.08] transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Auto-dismiss progress bar */}
            <div className="h-[2px] bg-white/[0.03]">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-500 to-amber-400"
                style={{ width: `${timeLeft}%` }}
                transition={{ duration: 0.05, ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
