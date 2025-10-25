import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Toaster } from "@/components/ui/toaster"
import { SessionProvider } from "@/components/session-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "DesignFast - Premium Templates for Modern Developers",
  description: "Production-ready templates compatible with Bolt.new and Cursor. Build faster with our curated collection of SaaS, dashboard, and landing page templates.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider>
          <Navigation />
          {children}
          <Toaster />
        </SessionProvider>
      </body>
    </html>
  )
}

