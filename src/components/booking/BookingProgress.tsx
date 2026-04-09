'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BookingStep } from '@/types/registration'

interface BookingProgressProps {
  currentStep: BookingStep
}

const steps = [
  { step: 1 as BookingStep, label: 'Evento' },
  { step: 2 as BookingStep, label: 'Datos' },
  { step: 3 as BookingStep, label: 'Listo' },
]

export function BookingProgress({ currentStep }: BookingProgressProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {steps.map(({ step, label }, index) => (
        <div key={step} className="flex items-center gap-2">
          <div className="flex flex-col items-center gap-1">
            <motion.div
              initial={false}
              animate={{
                scale: currentStep === step ? 1.1 : 1,
                backgroundColor:
                  currentStep >= step
                    ? 'oklch(0.65 0.15 55)' // primary
                    : 'transparent',
                borderColor:
                  currentStep >= step
                    ? 'oklch(0.65 0.15 55)'
                    : 'oklch(0.35 0 0)', // border
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold',
                currentStep === step
                  ? 'text-primary-foreground shadow-lg shadow-primary/30'
                  : currentStep > step
                    ? 'text-primary-foreground'
                    : 'text-muted-foreground'
              )}
            >
              {currentStep > step ? (
                <motion.div
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                >
                  <Check className="h-4 w-4" />
                </motion.div>
              ) : (
                step
              )}
            </motion.div>
            <span
              className={cn(
                'text-[10px] transition-colors',
                currentStep >= step ? 'text-primary font-medium' : 'text-muted-foreground'
              )}
            >
              {label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className="relative mb-4 h-0.5 w-8 overflow-hidden rounded-full bg-border">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: currentStep > step ? '100%' : '0%' }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="absolute inset-y-0 left-0 bg-primary"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
