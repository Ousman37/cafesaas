// app/hooks/use-translation.ts
'use client'

import { useLanguage } from '../contexts/language-context';

// Simple inline translations
const translations = {
  en: {
    features: {
      title: "Everything Your Café Needs",
      subtitle: "Streamline operations, boost revenue, and create exceptional customer experiences",
      qr: {
        title: "QR Code Ordering",
        description: "Customers scan, order, and pay in 30 seconds. No app download. No waiting for the waiter.",
        benefits: [
          "Reduce order errors by 90%",
          "Increase table turnover by 25%", 
          "Works on any smartphone"
        ],
        stats: "30s avg. order time"
      },
      loyalty: {
        title: "Digital Loyalty",
        description: "Automatic \"buy 10, get 1 free\" tracking via phone number. No plastic cards. No stamping.",
        benefits: [
          "40% higher retention rate",
          "SMS notifications for rewards",
          "Customer lifetime value tracking"
        ],
        stats: "40% retention boost"
      },
      waste: {
        title: "Waste Tracking", 
        description: "Log unsold items daily. Get AI-powered prep suggestions. Save €200–400/month.",
        benefits: [
          "Reduce waste by 18–25%",
          "Optimize daily prep quantities",
          "Track cost of waste automatically"
        ],
        stats: "€300/mo avg. savings"
      }
    }
  },
  es: {
    features: {
      title: "Todo lo que tu Cafetería Necesita",
      subtitle: "Optimiza operaciones, aumenta ingresos y crea experiencias excepcionales para clientes",
      qr: {
        title: "Pedidos con Código QR",
        description: "Los clientes escanean, piden y pagan en 30 segundos. Sin descargar app. Sin esperar al camarero.",
        benefits: [
          "Reduce errores de pedido en 90%",
          "Aumenta rotación de mesas en 25%",
          "Funciona en cualquier smartphone"
        ],
        stats: "30s tiempo promedio de pedido"
      },
      loyalty: {
        title: "Fidelización Digital",
        description: "Seguimiento automático \"compra 10, lleva 1 gratis\" por teléfono. Sin tarjetas de plástico. Sin sellos.",
        benefits: [
          "40% más de tasa de retención",
          "Notificaciones SMS para recompensas", 
          "Seguimiento del valor de vida del cliente"
        ],
        stats: "40% aumento en retención"
      },
      waste: {
        title: "Control de Desperdicios",
        description: "Registra productos no vendidos diariamente. Recibe sugerencias de preparación con IA. Ahorra €200–400/mes.",
        benefits: [
          "Reduce desperdicios en 18–25%",
          "Optimiza cantidades de preparación diaria",
          "Seguimiento automático del costo de desperdicios"
        ],
        stats: "€300/mes de ahorro promedio"
      }
    }
  },
  de: {
    features: {
      title: "Alles, was Ihr Café braucht",
      subtitle: "Optimieren Sie Abläufe, steigern Sie Umsätze und schaffen Sie außergewöhnliche Kundenerlebnisse",
      qr: {
        title: "QR-Code Bestellung",
        description: "Kunden scannen, bestellen und zahlen in 30 Sekunden. Kein App-Download. Kein Warten auf Kellner.",
        benefits: [
          "Reduziert Bestellfehler um 90%",
          "Erhöht Tischumsatz um 25%",
          "Funktioniert auf jedem Smartphone"
        ],
        stats: "30s durchschn. Bestellzeit"
      }
    }
  },
  no: {
    features: {
      title: "Alt din kafé trenger",
      subtitle: "Strømlinjeform operasjoner, øk inntekter og skap enestående kundeopplevelser",
      qr: {
        title: "QR-kode bestilling",
        description: "Kunder skanner, bestiller og betaler på 30 sekunder. Ingen app-nedlasting. Ingen venting på servitør.",
        benefits: [
          "Reduser bestillingsfeil med 90%",
          "Øk bordomsetning med 25%",
          "Fungerer på alle smarttelefoner"
        ],
        stats: "30s gjenomsnittlig bestillingstid"
      }
    }
  },
  fr: {
    features: {
      title: "Tout ce dont votre café a besoin",
      subtitle: "Rationalisez les opérations, augmentez les revenus et créez des expériences client exceptionnelles",
      qr: {
        title: "Commande par code QR",
        description: "Les clients scannent, commandent et paient en 30 secondes. Aucun téléchargement d'application. Aucune attente du serveur.",
        benefits: [
          "Réduit les erreurs de commande de 90%",
          "Augmente le turnover des tables de 25%",
          "Fonctionne sur n'importe quel smartphone"
        ],
        stats: "30s temps de commande moyen"
      }
    }
  }
};

export function useTranslation() {
  const { language } = useLanguage();

  const t = (key: string, params?: Record<string, any>) => {
    const keys = key.split('.');
    
    // Get the translation for the current language, fallback to English
    const langTranslations = (translations as any)[language] || translations.en;
    
    let value: any = langTranslations;
    
    // Navigate through the nested keys
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) {
        // Fallback to English
        let fallbackValue: any = translations.en;
        for (const k of keys) {
          fallbackValue = fallbackValue?.[k];
        }
        value = fallbackValue;
        break;
      }
    }

    // Handle string interpolation
    if (typeof value === 'string' && params) {
      return value.replace(/\{\{(\w+)\}\}/g, (_, param) => params[param] || '');
    }

    return value || key;
  };

  return { t, language };
}