"use client";

import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";
import { Button } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

export interface Product {
  id: string;
  name: {
    ar: string;
    fr: string;
    en: string;
  };
  price: number;
  image: string;
  category: "wedding" | "coffee";
}

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { language, t } = useLanguage();

  const productName = product.name[language];
  const orderMessage = t("whatsapp.message").replace("{name}", productName);
  const orderUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;

  return (
    <article
      className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-amber-100/50 dark:border-amber-900/20 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
      role="article"
      aria-label={productName}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/20">
        {product.image ? (
          <img
            src={product.image}
            alt={productName}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center p-6">
              <svg className="w-16 h-16 mx-auto text-amber-300 dark:text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 6.75v12A2.25 2.25 0 003.75 21z" />
              </svg>
              <p className="mt-2 text-sm text-amber-400 dark:text-amber-500">{language === "ar" ? "صورة المنتج" : language === "fr" ? "Photo du produit" : "Product image"}</p>
            </div>
          </div>
        )}
        {/* Geometric pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23b45309' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Name */}
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 leading-tight min-h-[3rem]">
          {productName}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-black text-amber-700 dark:text-amber-400">
            {product.price}
          </span>
          <span className="text-sm font-medium text-amber-600/70 dark:text-amber-500/70">
            {t("product.price")}
          </span>
        </div>

        {/* Order Button */}
        <Button
          variant="whatsapp"
          size="sm"
          className="w-full"
          onClick={() => window.open(orderUrl, "_blank")}
          aria-label={t("product.orderAria").replace("{name}", productName)}
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>{t("product.order")}</span>
        </Button>
      </div>
    </article>
  );
}