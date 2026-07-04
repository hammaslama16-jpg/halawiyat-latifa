// ============================================================================
// PRODUCT DATA FILE — EDIT THIS FILE TO ADD, REMOVE, OR MODIFY PRODUCTS
// ============================================================================
//
// HOW TO ADD A NEW PRODUCT:
// 1. Copy one of the objects below (e.g., starting from { to the matching })
// 2. Paste it as a new entry in the array
// 3. Change the id to something unique (e.g., "baklawa-pistachio")
// 4. Fill in the names in all 3 languages
// 5. Set your price in Tunisian Dinars (number, no currency symbol)
// 6. Set the image path (replace with your actual photo filename in /public/products/)
// 7. Set category to either "wedding" or "coffee"
//
// HOW TO REMOVE A PRODUCT:
// Delete the entire object block for that product.
//
// HOW TO CHANGE CATEGORY:
// Change the "category" value from "wedding" to "coffee" or vice versa.
//
// IMAGE FILES:
// Place your product photos in: public/products/
// Then set the image path as: "/products/your-image-name.jpg"
// ============================================================================

import { Product } from "@/components/ui/ProductCard";

export const products: Product[] = [
  // ---------------------------------------------------------------------------
  // ALL PRODUCTS (shown in both Wedding and Coffee pages)
  // ---------------------------------------------------------------------------
  {
    id: "makroudh",
    name: {
      ar: "مقروض",
      fr: "Makroudh",
      en: "Makroudh"
    },
    price: 10,
    image: "/products/makroudh.jpg",
    category: "wedding"
  },
  {
    id: "briouats",
    name: {
      ar: "بريوات",
      fr: "Briouats",
      en: "Briouats"
    },
    price: 40,
    image: "/products/briouats.jpg",
    category: "wedding"
  },
  {
    id: "baklawa",
    name: {
      ar: "بقلاوة بوفريوة",
      fr: "Baklawa Boufriya",
      en: "Baklawa Boufriya"
    },
    price: 60,
    image: "/products/baklawa.jpg",
    category: "wedding"
  },
  {
    id: "halwa-louz",
    name: {
      ar: "حلو لوز",
      fr: "Halwa Louz",
      en: "Halwa Louz"
    },
    price: 65,
    image: "/products/halwa-louz.jpg",
    category: "wedding"
  },
  {
    id: "doubbla",
    name: {
      ar: "دبلة",
      fr: "Doubbla",
      en: "Doubbla"
    },
    price: 20,
    image: "/products/doubbla.jpg",
    category: "coffee"
  },
  {
    id: "zouza",
    name: {
      ar: "زوزة",
      fr: "Zouza",
      en: "Zouza"
    },
    price: 10,
    image: "/products/zouza.jpg",
    category: "coffee"
  },
  {
    id: "sabli",
    name: {
      ar: "صابلي",
      fr: "Sabli",
      en: "Sabli"
    },
    price: 18,
    image: "/products/sabli.jpg",
    category: "coffee"
  },
  {
    id: "samsa",
    name: {
      ar: "صامصا",
      fr: "Samsa",
      en: "Samsa"
    },
    price: 45,
    image: "/products/samsa.jpg",
    category: "coffee"
  },
  {
    id: "ghoriba",
    name: {
      ar: "غريبة حمص",
      fr: "Ghoriba Hamss",
      en: "Ghoriba Hamss"
    },
    price: 20,
    image: "/products/ghoriba.jpg",
    category: "coffee"
  }
];

// Helper function to get products by category
export function getProductsByCategory(category: "wedding" | "coffee"): Product[] {
  return products.filter(p => p.category === category);
}

// Helper function to get all products
export function getAllProducts(): Product[] {
  return products;
}