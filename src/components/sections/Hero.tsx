"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function Hero() {
  const { t, dir } = useLanguage();

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden" role="banner">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 dark:from-gray-900 dark:via-gray-900 dark:to-amber-950" />

      {/* Geometric pattern background */}
      <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23b45309' fill-opacity='1'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0-5.523 4.477-10 10-10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Decorative floating elements */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-amber-400/20 to-orange-400/20 rounded-full blur-xl"
      />
      <motion.div
        animate={{ y: [10, -10, 10], rotate: [0, -5, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-amber-500/15 to-red-400/15 rounded-full blur-xl"
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Decorative line */}
        <div className="mx-auto mb-8 h-1 w-24 bg-gradient-to-r from-amber-600 to-amber-400 rounded-full animate-fade-in-down" />

        <h1
          className="text-4xl sm:text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-4 leading-tight animate-fade-in-up animation-delay-200"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {t("hero.title")}
        </h1>

        <p className="text-xl sm:text-2xl text-amber-700 dark:text-amber-400 font-medium mb-6 animate-fade-in-up animation-delay-400">
          {t("hero.subtitle")}
        </p>

        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up animation-delay-500">
          {t("hero.description")}
        </p>

        <div className="animate-fade-in-up animation-delay-600">
          <Link href="/wedding">
            <Button variant="primary" size="lg">
              {t("hero.cta")}
              <svg className={`w-5 h-5 ${dir === "rtl" ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </Link>
        </div>

        {/* Decorative dots */}
        <div className="flex justify-center gap-2 mt-12 animate-fade-in animation-delay-800">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-amber-400"
              style={{ opacity: 0.3 + i * 0.15 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}