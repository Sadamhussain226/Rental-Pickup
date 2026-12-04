import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileContactBar } from "@/components/layout/MobileContactBar";
import { BUSINESS_INFO } from "@/data/business";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.domain),
  title: {
    default: `${BUSINESS_INFO.name} | Pickup & Cargo Truck Rental in UAE`,
    template: `%s | ${BUSINESS_INFO.name}`,
  },
  description:
    "Reliable 1 Ton to 7 Ton pickup truck rental, cargo transport, and delivery services across Sharjah, Dubai, Abu Dhabi, Ajman, Umm Al Quwain, and Ras Al Khaimah.",
  keywords: [
    "Fayaz Pickup and Delivery",
    "Pickup rental Sharjah",
    "Pickup truck rental UAE",
    "Cargo transport Dubai",
    "1 Ton 2 Ton 3 Ton 5 Ton 7 Ton pickup UAE",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: BUSINESS_INFO.domain,
    siteName: BUSINESS_INFO.name,
    title: `${BUSINESS_INFO.name} | Pickup & Cargo Truck Rental in UAE`,
    description:
      "Direct pickup truck rental and transportation services across Sharjah, Dubai, Abu Dhabi, Ajman, Umm Al Quwain, and Ras Al Khaimah.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#102A43",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body id="top" className="min-h-full flex flex-col bg-light-bg text-slate">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileContactBar />
      </body>
    </html>
  );
}
