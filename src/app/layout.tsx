import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/ui/Analytics";

const cairo = Cairo({
  variable: "--font-heading",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap"
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "حلويات لطيفة | Halwiyat Latifa - Pâtisserie Tunisienne Traditionnelle",
  description: "حلويات تونسية أصيلة مصنوعة يدوياً بأجود المكونات الطبيعية. Pâtisserie tunisienne artisanale traditionnelle.",
  keywords: ["tunisian sweets", "halawiyat", "حلويات تونسية", "pâtisserie tunisienne", "baklawa", "makroudh"],
  openGraph: {
    title: "حلويات لطيفة | Halwiyat Latifa",
    description: "حلويات تونسية أصيلة - Traditional Tunisian Pastries",
    type: "website",
    locale: "ar_TN",
    alternateLocale: ["fr_FR", "en_US"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${inter.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col font-[var(--font-body)] bg-amber-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <LanguageProvider>
          <Analytics />
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}