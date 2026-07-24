import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sansFont = Manrope({
  variable: "--font-sans-source",
  subsets: ["latin"],
  display: "swap",
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono-source",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const canonicalUrl = "https://wolf-of-wall-street-experience.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  title: "The Wolf of Wall Street — Interactive Movie Experience",
  description:
    "An unofficial cinematic web experience inspired by The Wolf of Wall Street, exploring ambition, luxury, power and consequences.",
  applicationName: "The Wolf of Wall Street — Interactive Experience",
  authors: [{ name: "TheYeldo", url: "https://github.com/TheYeldo" }],
  creator: "TheYeldo",
  alternates: { canonical: canonicalUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: canonicalUrl,
    siteName: "The Wolf of Wall Street — Interactive Experience",
    title: "The Wolf of Wall Street — Interactive Movie Experience",
    description:
      "An unofficial cinematic web experience exploring ambition, luxury, power and consequences.",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "The Wolf of Wall Street interactive cinematic experience" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wolf of Wall Street — Interactive Movie Experience",
    description: "Ambition. Luxury. Power. Consequences. An unofficial cinematic web experience.",
    images: ["/opengraph-image.jpg"],
  },
  keywords: ["The Wolf of Wall Street", "interactive website", "cinematic web design", "Next.js", "Martin Scorsese"],
  category: "entertainment",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#07100b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
