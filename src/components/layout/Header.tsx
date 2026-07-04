"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function Header() {
  const { language, t, dir } = useLanguage();

  const navItems = [
    { href: "/", label: t("nav.home") },
    { href: "/wedding", label: t("nav.wedding") },
    { href: "/coffee", label: t("nav.coffee") }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-amber-100/50 dark:border-amber-900/20" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" aria-label={t("siteName")}>
            {/* Logo mark */}
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center shadow-lg shadow-amber-600/25 group-hover:shadow-amber-600/40 transition-shadow">
              <span className="text-white text-xl sm:text-2xl font-black">ل</span>
              {/* Decorative corner */}
              <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-amber-400 rounded-tr-lg" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-gray-800 dark:text-gray-100 leading-tight">{t("siteName")}</h1>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                {language === "ar" ? "حلويات تونسية أصيلة" : language === "fr" ? "Pâtisserie Tunisienne" : "Tunisian Pastry"}
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-xl transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Button
              variant="whatsapp"
              size="sm"
              className="hidden sm:flex"
              onClick={() => window.open(siteConfig.social.whatsapp, "_blank")}
            >
              <span>{t("nav.order")}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden border-t border-amber-100/50 dark:border-amber-900/20">
        <nav className="flex justify-around py-2" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-xs font-medium text-gray-600 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-400 rounded-lg transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}