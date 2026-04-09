"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Coffee,
  Zap,
  Leaf,
  Sparkles,
  Flame,
  Droplets,
  Lightbulb,
} from "lucide-react";
import { COFFEE_TIPS } from "@/lib/marketplace-data";

const ICON_MAP: Record<string, React.ElementType> = {
  coffee: Coffee,
  zap: Zap,
  leaf: Leaf,
  sparkles: Sparkles,
  flame: Flame,
  droplets: Droplets,
};

interface Props {
  visible: boolean;
}

export default function CoffeeLoadingOverlay({ visible }: Props) {
  const [tipIndex, setTipIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Rotate tips every 4 seconds
  useEffect(() => {
    if (!visible) {
      setTipIndex(0);
      setProgress(0);
      return;
    }
    const id = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % COFFEE_TIPS.length);
    }, 4000);
    return () => clearInterval(id);
  }, [visible]);

  // Fake progress bar
  useEffect(() => {
    if (!visible) {
      setProgress(0);
      return;
    }
    setProgress(5);
    const stages = [
      { target: 20, delay: 300 },
      { target: 40, delay: 1000 },
      { target: 55, delay: 2000 },
      { target: 70, delay: 3500 },
      { target: 82, delay: 5000 },
      { target: 92, delay: 6000 },
    ];
    const timers = stages.map(({ target, delay }) =>
      setTimeout(() => setProgress(target), delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [visible]);

  const currentTip = COFFEE_TIPS[tipIndex];
  const TipIcon = ICON_MAP[currentTip.iconName] || Coffee;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ pointerEvents: "all" }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-[#070B14]/95 backdrop-blur-md" />

          {/* Decorative glows */}
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-amber-500/[0.06] blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-orange-600/[0.04] blur-[100px] pointer-events-none" />
          <div className="absolute top-1/3 right-1/3 w-[200px] h-[200px] rounded-full bg-amber-800/[0.08] blur-[80px] pointer-events-none" />

          {/* Floating coffee particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-amber-400/20"
              style={{
                left: `${20 + i * 12}%`,
                top: `${30 + (i % 3) * 15}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.6,
              }}
            />
          ))}

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-8 px-6 max-w-lg w-full">
            {/* Animated coffee spinner */}
            <div className="relative w-28 h-28">
              {/* Outer ring — coffee beans orbit */}
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <motion.div
                    key={deg}
                    className="absolute w-2.5 h-2.5 rounded-full bg-amber-500/30"
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: `rotate(${deg}deg) translateY(-52px) translateX(-50%)`,
                    }}
                    animate={{ scale: [0.8, 1.2, 0.8] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: (deg / 360) * 2,
                    }}
                  />
                ))}
              </motion.div>

              {/* Middle ring — dashed, opposite rotation */}
              <motion.div
                className="absolute inset-3 rounded-full border-2 border-dashed border-amber-400/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />

              {/* Inner spinning ring */}
              <motion.div
                className="absolute inset-5 rounded-full border-[2.5px] border-amber-500 border-t-transparent border-l-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />

              {/* Coffee cup filling effect */}
              <div className="absolute inset-7 rounded-full overflow-hidden bg-amber-950/30">
                <motion.div
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-600/60 to-amber-400/40 rounded-b-full"
                  animate={{ height: [`${progress}%`, `${progress + 5}%`, `${progress}%`] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>

              {/* Center coffee icon */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Coffee className="w-7 h-7 text-amber-400" />
              </motion.div>

              {/* Pulsing glow */}
              <motion.div
                className="absolute inset-0 rounded-full bg-amber-400/10"
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.2, 0, 0.2],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Steam rising */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={`steam-${i}`}
                  className="absolute -top-4 rounded-full bg-amber-200/10 blur-[1px]"
                  style={{
                    left: `${42 + i * 8}%`,
                    width: 3,
                    height: 10,
                  }}
                  animate={{
                    y: [-5, -25],
                    opacity: [0, 0.4, 0],
                    scaleY: [0.8, 1.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: i * 0.5,
                  }}
                />
              ))}
            </div>

            {/* Status text */}
            <div className="text-center">
              <h3 className="text-lg font-bold text-white mb-1 font-serif">
                Preparando tu pedido
              </h3>
              <p className="text-sm text-white/40">
                Moliendo los mejores granos de especialidad
              </p>
            </div>

            {/* Progress bar */}
            <div className="w-full max-w-xs">
              <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-amber-700 via-amber-500 to-amber-400"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-white/20">Procesando</span>
                <span className="text-[10px] text-amber-400/60 font-mono">
                  {progress}%
                </span>
              </div>
            </div>

            {/* Rotating tips card */}
            <div className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 min-h-[120px] flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400/70 flex-shrink-0" />
                <span className="text-[11px] font-semibold text-amber-400/70 uppercase tracking-wider">
                  Sabias que...
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={tipIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <TipIcon className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm text-white/80 leading-relaxed">
                        {currentTip.tip}
                      </p>
                      <p className="text-[10px] text-white/25 mt-1.5">
                        Fuente: {currentTip.source}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tip progress dots */}
            <div className="flex items-center gap-1.5">
              {COFFEE_TIPS.slice(0, 6).map((_, i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === tipIndex % 6
                      ? "w-5 bg-amber-400"
                      : "w-1.5 bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
