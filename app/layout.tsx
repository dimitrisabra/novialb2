import type { Metadata } from "next"
import { Cormorant_Garamond, Jost } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/components/cart-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CartDrawer } from "@/components/cart-drawer"
import { AnnouncementBar } from "@/components/announcement-bar"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
})

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Novia | Handmade Crochet Fashion & Bags",
  description:
    "Born in Lebanon, Novia is a handmade crochet fashion brand creating unique pieces that blend tradition with modern design. Wear your constellation.",
  keywords: ["handmade crochet", "Lebanese fashion", "crochet bags", "slow fashion", "Novia"],
  openGraph: {
    title: "Novia | Handmade Crochet Fashion & Bags",
    description: "Crafted with Passion, Stitched with Love. Handmade crochet from Lebanon.",
    type: "website",
  },
}

export const viewport = {
  themeColor: "#2e1b3b",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} bg-background`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <CartProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  )
}
