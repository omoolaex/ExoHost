import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleTagManager, GoogleAnalytics } from '@next/third-parties/google';
// @ts-expect-error CSS imports are handled by the Next.js bundler.
import "./globals.css";
import HeaderWrapper from "@/components/global/HeaderWrapper";
import Footer from "@/components/global/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://exohost.com.ng"),
  title: {
    default: "ExoHost – Reliable Cloud Infrastructure & Hosting",
    template: "%s | ExoHost", 
  },
  description: "ExoHost provides dependable hosting and cloud infrastructure designed for startups, developers, and businesses across Africa and beyond.",
  keywords: ["Cloud Hosting", "Web Hosting Africa", "Domain Registration", "Scalable Infrastructure", "Startups", "Hosting in Nigeria", "Nigerian Web Hosting", "Reliable Hosting", "Secure Cloud Services"],
  authors: [
    { name: "ExoHost Team" },
    { name: "OmoolaEx", url: "https://omoolaex.com.ng" } 
  ],
  publisher: "OmoolaEx",
  creator: "ExoHost",
  verification: {
    google: "vj_aE2-_vqBxj7kpCjPTZL45iE5XEE8jh9ghCGc6qwI",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png", 
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://exohost.com.ng",
    siteName: "ExoHost",
    title: "ExoHost – Built for the next generation of builders",
    description: "Reliable, secure, and scalable infrastructure that empowers businesses to grow.",
    images: [{ url: "/logo-exohost.png", width: 1200, height: 630, alt: "ExoHost Infrastructure" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ExoHost | Cloud Infrastructure",
    description: "Infrastructure that removes technical friction so you can focus on growth.",
    images: ["/logo-exohost.png"],
    creator: "@exohost",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://exohost.com.ng/#organization",
        "name": "ExoHost",
        "url": "https://exohost.com.ng",
        "logo": {
          "@type": "ImageObject",
          "url": "https://exohost.com.ng/logo-exohost.png",
          "width": 160,
          "height": 40
        },
        "description": "Reliable cloud infrastructure and web hosting services for African businesses.",
        "parentOrganization": {
          "@type": "Organization",
          "name": "OmoolaEx Ltd",
          "url": "https://omoolaex.com.ng"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "telephone": "+2349153544043",
          "url": "https://clients.exohost.com.ng/submitticket.php",
          "availableLanguage": "English"
        },
        "sameAs": [
          "https://twitter.com/exohost",
          "https://linkedin.com/company/exohost",
          "https://facebook.com/exohost"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://exohost.com.ng/#website",
        "url": "https://exohost.com.ng",
        "name": "ExoHost",
        "publisher": { "@id": "https://exohost.com.ng/#organization" },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://clients.exohost.com.ng/cart.php?a=add&domain=register&query={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://exohost.com.ng/#localbusiness",
        "name": "ExoHost",
        "url": "https://exohost.com.ng",
        "logo": "https://exohost.com.ng/logo-exohost.png",
        "image": "https://exohost.com.ng/logo-exohost.png",
        "description": "Nigerian web hosting provider offering affordable SSD hosting, domain registration, and cloud infrastructure.",
        "telephone": "+2349153544043",
        "priceRange": "₦₦",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "8, R.T.S. Apena Close, Oriyomi Street, Off Olowu Street",
          "addressLocality": "Ikeja",
          "addressRegion": "Lagos",
          "postalCode": "100271",
          "addressCountry": "NG"
        },
        "areaServed": {
          "@type": "Country",
          "name": "Nigeria"
        },
        "openingHours": "Mo-Su 00:00-24:00",
        "sameAs": [
          "https://twitter.com/exohost",
          "https://linkedin.com/company/exohost"
        ]
      }
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <GoogleTagManager gtmId="GTM-NBKTB5PW" />

      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Preconnect to external origins for performance */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-gray-900 flex flex-col min-h-screen`}
      >
        <HeaderWrapper />
        <main className="flex-grow w-full">{children}</main>
        <Footer />
        
        {/* 2. Google Analytics (Load at bottom for performance) 
            Replace 'G-XXXXXXX' with your Measurement ID
        */}
        <GoogleAnalytics gaId="G-WCWJJ90VRP" />
      </body>
    </html>
  );
}