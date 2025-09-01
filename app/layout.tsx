import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { AuthWrapper } from "@/components/auth/auth-wrapper"
import "./globals.css"

export const metadata: Metadata = {
  title: "CRM + SDR + Estoque | Sistema Omnichannel",
  description:
    "Sistema completo de CRM, SDR e controle de estoque com atendimento omnichannel via Instagram, Facebook e WhatsApp",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <AuthWrapper>
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        </AuthWrapper>
        <Analytics />
      </body>
    </html>
  )
}
