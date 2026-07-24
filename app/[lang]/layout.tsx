import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, IBM_Plex_Mono, Manrope } from "next/font/google";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import "../globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sansFont = Manrope({
  variable: "--font-sans-source",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono-source",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const canonicalUrl = "https://wolf-of-wall-street-experience.vercel.app";

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#07100b",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const { metadata } = getDictionary(lang);
  const pageUrl = `${canonicalUrl}/${lang}`;

  return {
    metadataBase: new URL(canonicalUrl),
    title: metadata.title,
    description: metadata.description,
    applicationName: metadata.applicationName,
    authors: [{ name: "TheYeldo", url: "https://github.com/TheYeldo" }],
    creator: "TheYeldo",
    alternates: {
      canonical: pageUrl,
      languages: { en: `${canonicalUrl}/en`, ru: `${canonicalUrl}/ru`, "x-default": canonicalUrl },
    },
    openGraph: {
      type: "website",
      locale: lang === "ru" ? "ru_RU" : "en_US",
      alternateLocale: [lang === "ru" ? "en_US" : "ru_RU"],
      url: pageUrl,
      siteName: metadata.applicationName,
      title: metadata.title,
      description: metadata.openGraphDescription,
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: metadata.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.twitterDescription,
      images: ["/opengraph-image.jpg"],
    },
    keywords: [...metadata.keywords],
    category: "entertainment",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
