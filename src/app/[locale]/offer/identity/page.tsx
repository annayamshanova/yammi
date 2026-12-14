import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Onest, JetBrains_Mono } from "next/font/google";
import { isLocale } from "@/i18n/config";
import { copy } from "./content";
import { OfferView } from "./OfferView";

// Hidden client page: not linked from the site, not in the sitemap, not indexed.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = copy[locale].ui;
  return {
    title: { absolute: `${meta.title} · YAMMI` },
    description: meta.description,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    },
    alternates: null,
    openGraph: null,
    twitter: null,
  };
}

const onest = Onest({
  variable: "--font-offer",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  variable: "--font-offer-mono",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500"],
});

export default async function IdentityOfferPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div className={`${onest.variable} ${mono.variable} offer`}>
      <OfferView locale={locale} />
    </div>
  );
}
