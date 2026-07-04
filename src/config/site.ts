// Site configuration - Edit this file to update your site settings
export const siteConfig = {
  // WhatsApp number in international format (country code + number without + or spaces)
  // Tunisia country code is 216
  whatsappNumber: "21656644777",
  
  // Business info
  businessName: "حلويات لطيفة",
  businessNameEn: "Halwiyat Latifa",
  businessNameFr: "Halwiyat Latifa",
  
  // Contact info (update with your real info)
  phone: "+216 56 644 777",
  
  // Address - update with your real address
  address: {
    ar: "سوسة، القلعة الكبرى، روج المطاوجل",
    fr: "Sousse, Kalaa Kebira, Rue El Metjawel",
    en: "Sousse, Kalaa Kebira, Rue El Metjawel"
  },
  
  // Social links
  social: {
    facebook: "https://www.facebook.com/latifa.dardouri.3158",
    whatsapp: "https://wa.me/21656644777"
  },
  
  // Currency
  currency: "DT",
  currencySymbol: "د.ت"
};

// Product categories configuration
export const categories = {
  wedding: {
    id: "wedding",
    slug: "wedding",
    name: {
      ar: "طلبات الأعراس",
      fr: "Commandes Mariage",
      en: "Wedding Orders"
    },
    description: {
      ar: "مجموعات فاخرة للمناسبات الكبرى والأعراس",
      fr: "Collections prestigieuses pour les grandes occasions et mariages",
      en: "Premium collections for grand occasions and weddings"
    }
  },
  coffee: {
    id: "coffee",
    slug: "coffee",
    name: {
      ar: "حلويات القهوة",
      fr: "Douceurs Café",
      en: "Coffee Treats"
    },
    description: {
      ar: "حلويات يومية ترافق قهوتك الصباحية",
      fr: "Pâtisseries quotidiennes pour accompagner votre café matinal",
      en: "Daily pastries to accompany your morning coffee"
    }
  }
} as const;