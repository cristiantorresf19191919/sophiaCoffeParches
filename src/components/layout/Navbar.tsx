'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-border/20 bg-background/60 backdrop-blur-2xl backdrop-saturate-150"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="gold-glow flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80">
            <span className="font-serif text-base font-bold text-primary-foreground">N</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-semibold leading-tight tracking-tight text-foreground">
              Noir Events
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-primary/60">
              Experiencias exclusivas
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/"
            className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-all hover:bg-primary/5 hover:text-foreground"
          >
            Eventos
          </Link>
          <Link
            href="/admin/login"
            className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-all hover:bg-primary/5 hover:text-foreground"
          >
            Admin
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}
