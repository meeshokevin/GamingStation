import type { Metadata, Viewport } from "next";
import { Rajdhani, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig, SITE_URL } from "@/config/siteConfig";
import { LoadingSplash } from "@/components/site/loading-splash";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Gaming Station | PS5 Game Zone & Rentals in V.V. Nagar, Anand — ₹49/Hr",
    template: "%s | Gaming Station",
  },
  description:
    "PS5 game zone in Vallabh Vidyanagar from ₹49/hour. 55-inch 4K screens, Logitech G29 racing simulator, multiplayer squad sessions and PS5 home rentals on ISKCON Road, Anand. Pre-book GTA 6 now.",
  keywords: [
    "PS5 game zone in Vallabh Vidyanagar",
    "gaming cafe Anand",
    "PS5 rental V.V. Nagar",
    "ISKCON Road game zone",
    "GTA 6 Vidyanagar",
    "Logitech G29 racing Anand",
    "PS5 gaming Anand Gujarat",
    "Gaming Station Vallabh Vidyanagar",
  ],
  applicationName: "Gaming Station",
  authors: [{ name: "Gaming Station" }],
  creator: "Gaming Station",
  publisher: "Gaming Station",
  category: "entertainment",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Gaming Station",
    title: "Gaming Station | PS5 Gaming from ₹49/Hr in V.V. Nagar, Anand",
    description:
      "Play • Chill • Repeat. PS5 on 55-inch 4K screens, Logitech G29 racing wheel, couch multiplayer and PS5 home rentals on ISKCON Road, V.V. Nagar. GTA 6 pre-booking open.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gaming Station — PS5 Game Zone & Rentals in V.V. Nagar, Anand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaming Station | PS5 Gaming from ₹49/Hr in V.V. Nagar",
    description:
      "PS5 game zone, Logitech G29 racing sim and PS5 home rentals on ISKCON Road, Anand. GTA 6 pre-booking open.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: { telephone: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07070D",
  colorScheme: "dark",
};

/**
 * Structured data for local search.
 * Rendered as a text child (not dangerouslySetInnerHTML) so React escapes it,
 * with `<` additionally escaped to block script-context breakouts.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EntertainmentBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Gaming Station",
      description:
        "PS5 game zone, multiplayer lounge, Logitech G29 racing simulator and PS5 home rentals in Vallabh Vidyanagar, Anand, Gujarat.",
      url: SITE_URL,
      telephone: [
        siteConfig.contact.primaryTel,
        siteConfig.contact.secondaryTel,
      ],
      priceRange: "₹49+",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, UPI",
      image: `${SITE_URL}/og-image.png`,
      sameAs: [siteConfig.social.instagramUrl],
      address: {
        "@type": "PostalAddress",
        streetAddress: "ISKCON Road",
        addressLocality: "Vallabh Vidyanagar (V.V. Nagar)",
        addressRegion: "Gujarat",
        postalCode: siteConfig.location.postalCode,
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Vallabh Vidyanagar" },
        { "@type": "City", name: "Anand" },
      ],
      makesOffer: {
        "@type": "Offer",
        name: "PS5 Gaming Session",
        price: "49",
        priceCurrency: "INR",
        description:
          "Hourly PS5 gaming session on a 55-inch 4K screen with DualSense controller.",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: siteConfig.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className="dark">
      <body
        className={`${rajdhani.variable} ${jakarta.variable} antialiased`}
      >
        <LoadingSplash />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-gs-purple focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <TooltipProvider>
          <Toaster />
          {children}
        </TooltipProvider>
        <script
          type="application/ld+json"
          suppressHydrationWarning
        >
          {JSON.stringify(structuredData).replace(/</g, "\\u003c")}
        </script>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
