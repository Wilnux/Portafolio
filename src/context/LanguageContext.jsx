"use client";

import { createContext, useContext, useState, useEffect } from "react";

// Importar JSONs fragmentados por sección - EN
import homeEn from "@/locales/home/en.json";
import educationEn from "@/locales/education/en.json";
import blogEn from "@/locales/blog/en.json";
import portfolioEn from "@/locales/portfolio/en.json";
import projectsInServicesEn from "@/locales/projects-in-services/en.json";
import commonEn from "@/locales/common/en.json";

// Importar JSONs fragmentados por sección - ES
import homeEs from "@/locales/home/es.json";
import educationEs from "@/locales/education/es.json";
import blogEs from "@/locales/blog/es.json";
import portfolioEs from "@/locales/portfolio/es.json";
import projectsInServicesEs from "@/locales/projects-in-services/es.json";
import commonEs from "@/locales/common/es.json";

// Combinar todos los fragmentos en un solo objeto por idioma
const translations = {
  en: {
    ...commonEn,
    ...homeEn,
    ...educationEn,
    ...blogEn,
    ...portfolioEn,
    ...projectsInServicesEn,
  },
  es: {
    ...commonEs,
    ...homeEs,
    ...educationEs,
    ...blogEs,
    ...portfolioEs,
    ...projectsInServicesEs,
  },
};

const LanguageContext = createContext();

// Guarda solo el idioma elegido con el botón. No se reutiliza la clave anterior
// ("language") porque guardaba "en" en cada visita aunque nadie lo eligiera.
const STORAGE_KEY = "language-choice";

// Idioma elegido por el visitante; si no hay, inglés solo con el navegador en inglés
function getInitialLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && translations[saved]) return saved;
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : "es";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("es");

  useEffect(() => {
    setLanguage(getInitialLanguage());
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    const next = language === "en" ? "es" : "en";
    localStorage.setItem(STORAGE_KEY, next);
    setLanguage(next);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
