"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Zap,
  Droplets,
  Snowflake,
  Palette,
  Sparkles,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useMarketplaceStore } from "@/stores/marketplace-store";
import type { CoffeeCategory } from "@/types/marketplace";

const CATEGORY_ICONS: Record<CoffeeCategory, React.ElementType> = {
  all: LayoutGrid,
  espresso: Zap,
  "pour-over": Droplets,
  "cold-brew": Snowflake,
  latte: Palette,
  specialty: Sparkles,
  equipment: Settings,
};

const CATEGORIES: { id: CoffeeCategory; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "espresso", label: "Espresso" },
  { id: "pour-over", label: "Pour Over" },
  { id: "cold-brew", label: "Cold Brew" },
  { id: "latte", label: "Latte Art" },
  { id: "specialty", label: "Especialidad" },
  { id: "equipment", label: "Equipos" },
];

export default function CategoryFilter() {
  const selectedCategory = useMarketplaceStore((s) => s.selectedCategory);
  const setCategory = useMarketplaceStore((s) => s.setCategory);

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
      {CATEGORIES.map((cat) => {
        const Icon = CATEGORY_ICONS[cat.id];
        const isActive = selectedCategory === cat.id;

        return (
          <motion.button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className={cn(
              "relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors duration-200",
              isActive
                ? "text-black"
                : "text-muted-foreground hover:text-foreground bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06]"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeCategoryBg"
                className="absolute inset-0 rounded-xl bg-amber-500"
                transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Icon className="w-4 h-4" />
              {cat.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
