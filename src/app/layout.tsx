import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Providers } from "@/components/providers";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { SearchPanel } from "@/components/layout/search-panel";
import { Toaster } from "@/components/ui/toaster";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const hand = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — La ocasión sos vos`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — La ocasión sos vos`,
    description: site.description,
    images: [{ url: "/images/brand/bolsa.jpg", alt: "Bolsa de Vintage Love" }],
    locale: "es_AR",
  },
  // Demo para mostrar a la tienda: que no aparezca en buscadores.
  robots: { index: false, follow: false },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#FCF9F7",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body className="min-h-dvh antialiased">
        <Providers>
          <a
            href="#main"
            className="label sr-only z-[100] bg-charcoal px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Saltar al contenido
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchPanel />
          <Toaster />
          <WhatsAppFab />
        </Providers>
      </body>
    </html>
  );
}
