"use client";

import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import { categories } from "@/config/site";

export function CategoryGrid() {
  const { t, language, dir } = useLanguage();

  const categoryCards = [
    {
      ...categories.wedding,
      href: "/wedding",
      gradient: "from-amber-600 to-amber-800",
      shadow: "shadow-amber-600/30",
      icon: (
        <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.5 1.5 0 003 15.546M12 2l3 7h7l-5.5 4.5 2 7L12 16l-6.5 4.5 2-7L2 9h7l3-7z" />
        </svg>
      )
    },
    {
      ...categories.coffee,
      href: "/coffee",
      gradient: "from-amber-700 to-amber-950",
      shadow: "shadow-amber-900/30",
      icon: (
        <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative py-20 sm:py-28 bg-gradient-to-b from-white to-amber-50 dark:from-gray-900 dark:to-gray-900" aria-labelledby="categories-title">
      {/* Geometric accent */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23b45309' fill-opacity='1'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2l2 3-2 3zm-2-9V9H0V7h18V5l2 3-2 3z'/%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="mx-auto mb-4 h-1 w-16 bg-gradient-to-r from-amber-600 to-amber-400 rounded-full" />
          <h2
            id="categories-title"
            className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t("categories.title")}
          </h2>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
          {categoryCards.map((cat, i) => (
            <div
              key={cat.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${0.15 + i * 0.15}s` }}
            >
              <Link href={cat.href} className="block group">
                <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${cat.gradient} p-8 sm:p-10 ${cat.shadow} shadow-xl hover:shadow-2xl transition-all duration-300 group-hover:scale-[1.02]`}>
                  {/* Pattern overlay */}
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }} />

                  <div className="relative z-10 flex items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                      {cat.icon}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {cat.name[language]}
                      </h3>
                      <p className="text-white/70 text-sm leading-relaxed">
                        {cat.description[language]}
                      </p>

                      {/* CTA */}
                      <div className={`mt-4 inline-flex items-center gap-2 text-white/90 text-sm font-medium ${dir === "rtl" ? "flex-row-reverse" : ""}`}>
                        <span>{language === "ar" ? "تصفح المنتجات" : language === "fr" ? "Voir les produits" : "Browse products"}</span>
                        <svg className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${dir === "rtl" ? "rotate-180 group-hover:-translate-x-1" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}