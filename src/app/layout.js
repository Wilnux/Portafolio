import { Geist, Geist_Mono, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import LanguageSwitcher from "@/components/language-switcher/LanguageSwitcher";
import { LanguageGlitch, PageTransition } from "@/components/animations";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Javier Bernal Acosta | Full Stack Developer",
  description:
    "Full Stack Developer in Lima, Peru. Next.js, React, Headless WordPress, Shopify and WooCommerce, plus automation with n8n, Docker and AI.",
  icons: {
    icon: { url: "/img/profile-pixel-circle.png", type: "image/png" },
    apple: "/img/profile-pixel-circle.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marca que hay JavaScript antes de pintar: las animaciones de aparición
            solo ocultan contenido si esta clase existe */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pixelify.variable} antialiased`}
      >
        <LanguageProvider>
          {children}
          <LanguageSwitcher />
          <PageTransition />
          <LanguageGlitch />
        </LanguageProvider>
      </body>
    </html>
  );
}
