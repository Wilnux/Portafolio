"use client";

import React from "react";
import Description_Education from "./description-education/description-education";
import { useLanguage } from "@/context/LanguageContext";

// Sección "Education" dentro de la página Logbook
export default function Education() {
  const { t } = useLanguage();

  return (
    <section className="mb-16">
      <div className="mb-6 flex items-center gap-4">
        <h2 className="text-2xl md:text-3xl text-[#f5e6d3]">{t.education.title}</h2>
        <div className="h-px flex-1 bg-[#3a3a3a]" />
      </div>
      <Description_Education />
    </section>
  );
}
