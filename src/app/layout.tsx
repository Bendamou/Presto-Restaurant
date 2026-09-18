import type { Metadata } from "next";
import "./globals.css";

import { Bebas_Neue, Permanent_Marker, Poppins } from "next/font/google";
import { SITE_URL } from "@/lib/site";

const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
  display: "swap",
  fallback: ["sans-serif"],
  adjustFontFallback: false,
});

const permanentMarker = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-permanent-marker",
  display: "swap",
});

// Configuration SEO globale et native
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Presto Pizza Berkane",
  title: {
    default: "Presto Pizza Berkane | Pizza au Feu de Bois & Livraison",
    template: "%s | Presto Pizza Berkane",
  },
  description:
    "Commandez chez Presto Pizza à Berkane : pizzas au feu de bois, tacos et burgers généreux. Sur place, à emporter ou en livraison. Menu et prix en ligne.",
  keywords: [
    "Presto Restaurant",
    "Presto Berkane",
    "Pizza Berkane",
    "Tacos Berkane",
    "Burger Berkane",
    "Restaurant Berkane",
    "Livraison pizza Berkane",
    "Pizza au feu de bois Berkane",
  ],
  authors: [{ name: "Presto Pizza Berkane", url: SITE_URL }],
  creator: "Presto Pizza Berkane",
  publisher: "Presto Pizza Berkane",
  category: "restaurant",
  formatDetection: {
    telephone: true,
    address: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Presto Pizza Berkane | Le Goût Authentique",
    description:
      "Pizzas au feu de bois, tacos et burgers à Berkane. Découvrez le menu et commandez sur place, à emporter ou en livraison.",
    type: "website",
    locale: "fr_FR",
    siteName: "Presto Pizza Berkane",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Presto Pizza Berkane | Le Goût Authentique",
    description:
      "Pizzas au feu de bois, tacos et burgers à Berkane. Menu, prix et commande en ligne.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: googleSiteVerification
    ? { google: googleSiteVerification }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`scroll-smooth ${poppins.variable} ${bebasNeue.variable} ${permanentMarker.variable}`} data-scroll-behavior="smooth">
      <body
        className="font-sans antialiased bg-[#0c0a09] text-stone-200 selection:bg-amber-500 selection:text-zinc-950 min-h-screen flex flex-col"
      >
        {children}
      </body>
    </html>
  );
}
