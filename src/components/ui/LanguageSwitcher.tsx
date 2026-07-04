"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "./Button";

const languages = [
  { code: "ar" as const, label: "العربية", flag: "🇹🇳", dir: "rtl" as const },
  { code: "fr" as const, label: "Français", flag: "🇫🇷", dir: "ltr" as const },
  { code: "en" as const, label: "English", flag: "🇬🇧", dir: "ltr" as const }
] as const;

export function LanguageSwitcher() {
  const { language, setLanguage, dir } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        className="flex items-center gap-2 min-w-[120px] justify-between"
        aria-label={dir === "rtl" ? "تغيير اللغة" : "Change language"}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg">{languages.find(l => l.code === language)?.flag}</span>
        <span className="font-medium">{languages.find(l => l.code === language)?.label}</span>
        <svg className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </Button>

      {isOpen && (
        <div
          className="absolute top-full right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-amber-100 dark:border-amber-900/30 py-1 z-50 animate-fade-in-down"
          role="listbox"
          aria-label={dir === "rtl" ? "اختر اللغة" : "Select language"}
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-2 text-sm flex items-center gap-3 transition-colors ${
                language === lang.code
                  ? "bg-amber-50 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200"
                  : "text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-amber-900/20"
              }`}
              role="option"
              aria-selected={language === lang.code}
            >
              <span className="text-lg">{lang.flag}</span>
              <span className="font-medium">{lang.label}</span>
              {language === lang.code && (
                <svg className="w-4 h-4 text-amber-600 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}