"use client";

import { useLanguage } from "@/context/LanguageContext";

export function About() {
  const { t, dir, language } = useLanguage();

  return (
    <section className="relative py-20 sm:py-28 bg-white dark:bg-gray-900 overflow-hidden" aria-labelledby="about-title">
      {/* Geometric accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div className="animate-fade-in-left">
            <h2
              id="about-title"
              className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {t("about.title")}
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              <p className="text-lg">{t("about.description")}</p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { number: "+50", label: { ar: "نوع", fr: "variétés", en: "varieties" } },
                { number: "+20", label: { ar: "سنة خبرة", fr: "ans d'expérience", en: "years experience" } },
                { number: "100%", label: { ar: "طبيعي", fr: "naturel", en: "natural" } }
              ].map((stat, i) => (
                <div
                  key={i}
                  className="text-center animate-fade-in-up"
                  style={{ animationDelay: `${0.2 + i * 0.1}s` }}
                >
                  <div className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {stat.label[language]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image / Visual */}
          <div className="relative animate-fade-in-right">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/40 dark:to-amber-800/30 shadow-2xl shadow-amber-200/50 dark:shadow-amber-900/30">
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23b45309' fill-opacity='0.4'%3E%3Cpath d='M50 0L100 50L50 100L0 50L50 0zm0 10L10 50l40 40 40-40L50 10z'/%3E%3C/g%3E%3C/svg%3E")`,
              }} />

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center shadow-xl">
                    <span className="text-white text-5xl font-black">ل</span>
                  </div>
                  <p className="text-amber-800 dark:text-amber-200 text-xl font-bold">
                    {language === "ar" ? "أصالة منذ أجيال" : language === "fr" ? "Authenticité depuis des générations" : "Authenticity since generations"}
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className={`absolute -bottom-4 ${dir === "rtl" ? "-left-4" : "-right-4"} bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl border border-amber-100 dark:border-amber-900/30 animate-float`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-100">
                    {language === "ar" ? "مكونات طبيعية" : language === "fr" ? "Ingrédients naturels" : "Natural Ingredients"}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {language === "ar" ? "بدون مواد حافظة" : language === "fr" ? "Sans conservateurs" : "No preservatives"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}