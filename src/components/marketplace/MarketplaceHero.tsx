"use client";

import React from "react";
import { motion } from "framer-motion";
import { Coffee, ArrowDown } from "lucide-react";

const STEAM_CONFIGS = [
  { dur: 2.5, delay: 0, xEnd: -15 },
  { dur: 2.8, delay: 0.4, xEnd: 0 },
  { dur: 3.1, delay: 0.8, xEnd: 15 },
] as const;

const BEAN_CONFIGS = [
  { yDur: 3, rDur: 8 },
  { yDur: 3.5, rDur: 9 },
  { yDur: 4, rDur: 10 },
  { yDur: 4.5, rDur: 11 },
  { yDur: 5, rDur: 12 },
] as const;

export default function MarketplaceHero() {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-950/20 via-background to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-amber-500/[0.04] blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full bg-orange-500/[0.03] blur-[120px]" />

      {/* Floating coffee beans */}
      {[
        { x: "15%", y: "20%", size: 6 },
        { x: "80%", y: "30%", size: 8 },
        { x: "10%", y: "70%", size: 5 },
        { x: "85%", y: "65%", size: 7 },
        { x: "50%", y: "15%", size: 4 },
      ].map((bean, i) => {
        const cfg = BEAN_CONFIGS[i % BEAN_CONFIGS.length];
        return (
          <motion.div
            key={i}
            animate={{ y: [0, -15, 0], rotate: [0, 360] }}
            transition={{
              y: { duration: cfg.yDur, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: cfg.rDur, repeat: Infinity, ease: "linear" },
            }}
            className="absolute opacity-[0.08]"
            style={{ left: bean.x, top: bean.y }}
          >
            <Coffee
              style={{ width: bean.size * 4, height: bean.size * 4 }}
              className="text-amber-400"
            />
          </motion.div>
        );
      })}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl">
        {/* Coffee cup with steam */}
        <div className="relative mb-8">
          {/* Steam particles */}
          {STEAM_CONFIGS.map((cfg, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-20, -80],
                x: [0, cfg.xEnd],
                opacity: [0, 0.6, 0],
                scale: [0.8, 1.2],
              }}
              transition={{
                duration: cfg.dur,
                repeat: Infinity,
                ease: "easeOut",
                delay: cfg.delay,
              }}
              className="absolute -top-6 left-1/2 -translate-x-1/2"
            >
              <div className="w-2 h-6 rounded-full bg-gradient-to-t from-amber-400/40 to-transparent blur-[2px]" />
            </motion.div>
          ))}

          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 1.2, bounce: 0.4 }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/20 flex items-center justify-center"
          >
            <Coffee className="w-10 h-10 text-amber-400" />
          </motion.div>
        </div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Marketplace de Especialidad
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold font-serif tracking-tight mb-6"
        >
          <span className="text-foreground">Ideas Creativas</span>
          <br />
          <span className="gold-shimmer">con Cafe</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
        >
          Descubre cafes de origen unico, blends artesanales y experiencias
          sensoriales creadas por los mejores tostadores de Latinoamerica.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#products"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-amber-500 text-black font-bold text-sm uppercase tracking-wider hover:bg-amber-400 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]"
          >
            Explorar Catalogo
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <span className="text-sm text-muted-foreground">
            12 productos artesanales disponibles
          </span>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 flex items-center gap-8 sm:gap-12"
        >
          {[
            { value: "12+", label: "Origenes" },
            { value: "SCA 80+", label: "Puntuacion" },
            { value: "100%", label: "Especialidad" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-amber-400 font-serif">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
