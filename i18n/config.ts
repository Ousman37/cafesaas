// app/contexts/language-context.tsx
'use client'

import React, { createContext, useContext, useEffect, useState } from 'react';

// Define everything locally to avoid import issues
const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸', region: 'Global' },
  { code: 'es', name: 'Español', flag: '🇪🇸', region: 'Spain/LatAm' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', region: 'DACH' },
  { code: 'no', name: 'Norsk', flag: '🇳🇴', region: 'Nordics' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', region: 'France/Africa' }
] as const;

export type LanguageCode = typeof languages[number]['code'];
export type Region = typeof languages[number]['region'];

export const defaultLanguage: LanguageCode = 'en';

export const regionalFeatures = {
  en: {
    currency: 'USD',
    currencySymbol: '$',
    tax: 'VAT',
    taxRate: '20%',
    menuCategories: ["Coffee", "Toast", "Sandwiches", "Desserts"],
    paymentMethods: ["Card", "Cash", "Apple Pay"],
    loyalty: "Free coffee every 10"
  },
  es: {
    currency: 'EUR',
    currencySymbol: '€',
    tax: 'IVA',
    taxRate: '21%',
    menuCategories: ["Café", "Tostadas", "Bocadillos", "Postres"],
    paymentMethods: ["Tarjeta", "Bizum", "Efectivo"],
    loyalty: "Café gratis cada 10"
  },
  de: {
    currency: 'EUR', 
    currencySymbol: '€',
    tax: 'MwSt',
    taxRate: '19%',
    menuCategories: ["Kaffee", "Brötchen", "Sandwiches", "Nachspeise"],
    paymentMethods: ["Karte", "PayPal", "Bar"],
    loyalty: "Kostenloser Kaffee nach 10"
  },
  no: {
    currency: 'NOK',
    currencySymbol: 'kr',
    tax: 'MVA',
    taxRate: '25%',
    menuCategories: ["Kaffe", "Brød", "Smørbrød", "Dessert"],
    paymentMethods: ["Kort", "Vipps", "Kontant"],
    loyalty: "Gratis kaffe etter 10"
  },
  fr: {
    currency: 'EUR',
    currencySymbol: '€',
    tax: 'TVA',
    taxRate: '20%',
    menuCategories: ["Café", "Tartines", "Sandwichs", "Desserts"],
    paymentMethods: ["Carte", "Liquide", "Apple Pay"],
    loyalty: "Café gratuit tous les 10"
  }
} as const;

export const cafeTerms = {
  en: { coffee: "coffee", espresso: "espresso", table: "table", order: "order" },
  es: { coffee: "café", espresso: "café expreso", table: "mesa", order: "pedido" },
  de: { coffee: "Kaffee", espresso: "Espresso", table: "Tisch", order: "Bestellung" },
  no: { coffee: "kaffe", espresso: "espresso", table: "bord", order: "bestilling" },
  fr: { coffee: "café", espresso: "expresso", table: "table", order: "commande" }
} as const;

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  region: string;
  regionalConfig: typeof regionalFeatures.en;
  languages: typeof languages;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(defaultLanguage);

  const setLanguage = (newLanguage: LanguageCode) => {
    setLanguageState(newLanguage);
    localStorage.setItem('preferred-language', newLanguage);
    document.documentElement.lang = newLanguage;
  };

  useEffect(() => {
    // Only run on client side
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('preferred-language') as LanguageCode;
      const browserLanguage = navigator.language?.split('-')[0] as LanguageCode;
      
      const detectedLanguage = 
        savedLanguage || 
        (languages.some(lang => lang.code === browserLanguage) ? browserLanguage : defaultLanguage);
      
      setLanguageState(detectedLanguage);
      document.documentElement.lang = detectedLanguage;
    }
  }, []);

  const region = languages.find(lang => lang.code === language)?.region || 'Global';
  const regionalConfig = regionalFeatures[language as keyof typeof regionalFeatures] || regionalFeatures.en;

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      region, 
      regionalConfig,
      languages 
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}