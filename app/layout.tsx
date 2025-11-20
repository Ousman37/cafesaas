// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from 'next/font/google'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import { AuthProvider } from './contexts/auth-context'
import { LanguageProvider } from './contexts/language-context'
import "./globals.css";


const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: "CafeOS - Smart Café Platform",
    template: "%s | CafeOS"
  },
  description: "QR ordering, loyalty, and waste tracking for cafés. Built for café owners by café owners.",
  openGraph: {
    title: "CafeOS - Smart Café Platform",
    description: "The modern POS system for cafés. QR menus, digital loyalty, waste tracking.",
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased bg-amber-50 text-amber-900 flex flex-col min-h-screen`} suppressHydrationWarning>
        {/* Wrap everything in AuthProvider */}
        <LanguageProvider>
        <AuthProvider>
          {/* Navbar appears on ALL pages now */}
          <Navbar />
          
          {/* Main Content - Grows to fill space */}
          <main className="flex-grow">
            {children}
          </main>

          {/* Footer - Sticks to bottom */}
          <Footer />
        </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}