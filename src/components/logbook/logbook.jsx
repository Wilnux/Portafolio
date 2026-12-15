"use client";

import React from "react";
import { PageNavigation } from "../page-navigation/page-navigation";
import Education from "./education/education";
import Blog from "./blog/blog";
import { useLanguage } from "@/context/LanguageContext";
import { Typewriter } from "@/components/animations";

// Página Logbook / Bitácora: Education arriba, Blog abajo
export default function Logbook() {
  const { t } = useLanguage();

  return (
    <>
      <PageNavigation
        currentPage="logbook"
        showOnPages={["home", "services", "logbook"]}
      />

      <article>
        <h1 className="text-4xl md:text-5xl text-center mt-15">
          <Typewriter text={t.home.logbook} />
        </h1>
      </article>

      <main className="container mx-auto px-4 py-16">
        <Education />
        <Blog />
      </main>
    </>
  );
}
