"use client";

import { useLanguage } from "@/context/LanguageContext";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { getAllProducts } from "@/data/products";

export default function CoffeePage() {
  const { language, t } = useLanguage();
  const products = getAllProducts();

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-white dark:from-gray-900 dark:to-gray-950">
      {/* Page Header */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23b45309' fill-opacity='1'%3E%3Cpath d='M30 0l30 30-30 30L0 30 30 0z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="mx-auto mb-4 h-1 w-16 bg-gradient-to-r from-amber-600 to-amber-400 rounded-full" />
            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              {t("categories.coffee.title")}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t("categories.coffee.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductGrid products={products} />
        </div>
      </section>
    </main>
  );
}