import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
})

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Noir Events — Exclusive Event Experiences",
  description: "Discover and book exclusive events. Browse our curated calendar, reserve your spot, and receive instant confirmation.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'oklch(0.14 0.005 260)',
              border: '1px solid oklch(0.25 0.01 260)',
              color: 'oklch(0.95 0.01 80)',
            },
          }}
        />
      </body>
    </html>
  )
}
