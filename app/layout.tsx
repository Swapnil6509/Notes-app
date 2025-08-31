import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import WarningPopup from "./components/WarningPopup"

export const metadata: Metadata = {
  title: "Notes Taking App By HD",
  description: "A modern notes taking application with secure authentication",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">
        <Suspense fallback={null}>{children}</Suspense>
        <WarningPopup />
        <Analytics />
      </body>
    </html>
  )
}
