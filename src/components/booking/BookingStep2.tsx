'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Loader2, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useBookingStore } from '@/stores/useBookingStore'
import { useBookingSubmit } from '@/hooks/useBookingSubmit'
import type { NoirEvent } from '@/types/event'

interface BookingStep2Props {
  event: NoirEvent
}

const fieldVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

export function BookingStep2({ event }: BookingStep2Props) {
  const { fullName, phoneNumber, email, notes, isSubmitting, error, setField, setStep, setError } =
    useBookingStore()
  const { submit } = useBookingSubmit()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Ingresa tu nombre completo')
      return
    }
    const cleanPhone = phoneNumber.replace(/\s+/g, '')
    if (!cleanPhone || cleanPhone.length < 10) {
      setError('Ingresa un número de teléfono válido (mínimo 10 dígitos)')
      return
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresa un email válido')
      return
    }

    await submit(event)
  }

  return (
    <motion.form
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="space-y-4"
      onSubmit={handleSubmit}
    >
      {/* Submitting overlay */}
      <AnimatePresence>
        {isSubmitting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-4 rounded-xl bg-card/95 backdrop-blur-sm"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
            >
              <Loader2 className="h-10 w-10 text-primary" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <p className="font-serif text-lg font-semibold text-foreground">Confirmando reserva...</p>
              <p className="mt-1 text-xs text-muted-foreground">Asegurando tu lugar</p>
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '60%' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="h-0.5 rounded-full bg-primary"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div custom={0} variants={fieldVariants} initial="hidden" animate="visible" className="space-y-2">
        <Label htmlFor="fullName">Nombre completo *</Label>
        <Input
          id="fullName"
          placeholder="Tu nombre completo"
          value={fullName}
          onChange={(e) => setField('fullName', e.target.value)}
          required
          className="rounded-xl border-border/50 bg-muted/30 transition-colors focus:border-primary/50 focus:bg-muted/50"
        />
      </motion.div>

      <motion.div custom={1} variants={fieldVariants} initial="hidden" animate="visible" className="space-y-2">
        <Label htmlFor="phoneNumber">Teléfono (WhatsApp) *</Label>
        <Input
          id="phoneNumber"
          type="tel"
          placeholder="3001234567"
          value={phoneNumber}
          onChange={(e) => setField('phoneNumber', e.target.value)}
          required
          className="rounded-xl border-border/50 bg-muted/30 transition-colors focus:border-primary/50 focus:bg-muted/50"
        />
      </motion.div>

      <motion.div custom={2} variants={fieldVariants} initial="hidden" animate="visible" className="space-y-2">
        <Label htmlFor="email">Email (opcional)</Label>
        <Input
          id="email"
          type="email"
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setField('email', e.target.value)}
          className="rounded-xl border-border/50 bg-muted/30 transition-colors focus:border-primary/50 focus:bg-muted/50"
        />
      </motion.div>

      <motion.div custom={3} variants={fieldVariants} initial="hidden" animate="visible" className="space-y-2">
        <Label htmlFor="notes">Notas adicionales</Label>
        <Textarea
          id="notes"
          placeholder="Alguna información adicional..."
          value={notes}
          onChange={(e) => setField('notes', e.target.value)}
          rows={3}
          className="rounded-xl border-border/50 bg-muted/30 transition-colors focus:border-primary/50 focus:bg-muted/50"
        />
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-sm text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      <motion.div custom={4} variants={fieldVariants} initial="hidden" animate="visible">
        <div className="mb-2 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground/60">
          <Shield className="h-3 w-3" />
          <span>Tu información está protegida</span>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            className="flex-1 rounded-xl"
            onClick={() => setStep(1)}
            disabled={isSubmitting}
          >
            Atrás
          </Button>
          <Button type="submit" className="flex-1 rounded-xl" disabled={isSubmitting}>
            Confirmar Reserva
          </Button>
        </div>
      </motion.div>
    </motion.form>
  )
}
