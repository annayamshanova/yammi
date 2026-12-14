import type { Metadata } from "next";
import { Onest, JetBrains_Mono } from "next/font/google";
import { OfferView } from "./OfferView";

// Hidden client page: not linked from the site, not in the sitemap, not indexed.
export const metadata: Metadata = {
  title: "Предложение по айдентике · YAMMI",
  description: "Состав работ, этапы и калькулятор стоимости айдентики.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

const onest = Onest({
  variable: "--font-offer",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  variable: "--font-offer-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
});

export default function IdentityOfferPage() {
  return (
    <div className={`${onest.variable} ${mono.variable} offer`}>
      <OfferView />
    </div>
  );
}
