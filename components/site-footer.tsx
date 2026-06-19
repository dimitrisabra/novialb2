import Link from "next/link"
import { Instagram, Facebook, Mail, MapPin } from "lucide-react"
import { site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-plum text-plum-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div className="absolute left-[8%] top-[20%] h-1.5 w-1.5 rounded-full bg-accent" />
        <div className="absolute left-[28%] top-[60%] h-1 w-1 rounded-full bg-accent" />
        <div className="absolute left-[62%] top-[28%] h-1 w-1 rounded-full bg-accent" />
        <div className="absolute left-[82%] top-[55%] h-1.5 w-1.5 rounded-full bg-accent" />
        <div className="absolute left-[45%] top-[15%] h-1 w-1 rounded-full bg-accent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl font-semibold">{site.name}</h3>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-plum-foreground/70">
              {site.footerTagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.social.instagram}
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-plum-foreground/20 transition hover:border-accent hover:text-accent"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={site.social.facebook}
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-plum-foreground/20 transition hover:border-accent hover:text-accent"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-plum-foreground/75 transition hover:text-plum-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Customer Care</h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/cart" className="text-plum-foreground/75 transition hover:text-plum-foreground">
                  Cart
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-plum-foreground/75 transition hover:text-plum-foreground">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/my-account" className="text-plum-foreground/75 transition hover:text-plum-foreground">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="text-plum-foreground/75 transition hover:text-plum-foreground">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Get in Touch</h4>
            <ul className="mt-5 space-y-4 text-sm text-plum-foreground/75">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${site.contact.email}`} className="transition hover:text-plum-foreground">
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{site.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-plum-foreground/15 pt-8 text-xs text-plum-foreground/60 md:flex-row">
          <p>{site.copyright}</p>
          <p className="tracking-wide">Handmade with love, one stitch at a time.</p>
        </div>
      </div>
    </footer>
  )
}
