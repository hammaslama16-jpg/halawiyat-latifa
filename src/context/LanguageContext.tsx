"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from "react";
import ar from "@/i18n/ar.json";
import fr from "@/i18n/fr.json";
import en from "@/i18n/en.json";

export type Language = "ar" | "fr" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: "rtl" | "ltr";
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "ar",
  setLanguage: () => {},
  dir: "rtl",
  t: (key: string) => key
});

const translations: Record<Language, Record<string, unknown>> = {
  ar,
  fr,
  en
};

function getNestedValue(obj: Record<string, unknown>, key: string): string {
  const keys = key.split(".");
  let current: unknown = obj;
  for (const k of keys) {
    if (current && typeof current === "object" && k in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[k];
    } else {
      return key;
    }
  }
  return typeof current === "string" ? current : key;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ar");
  const [dir, setDir] = useState<"rtl" | "ltr">("rtl");

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language | null;
    if (savedLang && ["ar", "fr", "en"].includes(savedLang)) {
      setLanguageState(savedLang);
      setDir(savedLang === "ar" ? "rtl" : "ltr");
      document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = savedLang;
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setDir(lang === "ar" ? "rtl" : "ltr");
    localStorage.setItem("language", lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  const t = (key: string) => {
    return getNestedValue(translations[language], key) || key;
  };

  const value = useMemo(() => ({ language, setLanguage, dir, t }), [language, dir]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}