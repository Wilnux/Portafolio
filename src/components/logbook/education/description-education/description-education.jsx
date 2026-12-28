"use client";

import React from "react";
import Link from "next/link";
import ProjectCard from "./description-card";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal, staggerDelay } from "@/components/animations";

export default function Description_Blog_Education() {
  const { t } = useLanguage();

  return (
    <>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 max-w-[1400px]">
          <Reveal delay={staggerDelay(0)}>
            <ProjectCard
              href="/logbook/education/Idat"
              date={t.education.cards.idat.date}
              status={t.education.cards.idat.status}
              title={t.education.cards.idat.title}
              description={t.education.cards.idat.description}
            />
          </Reveal>

          <Reveal delay={staggerDelay(1)}>
            <ProjectCard
              href="/logbook/education/Platzi"
              date={t.education.cards.platzi.date}
              status={t.education.cards.platzi.status}
              title={t.education.cards.platzi.title}
              description={t.education.cards.platzi.description}
            />
          </Reveal>

          <Reveal delay={staggerDelay(2)}>
            <ProjectCard
              href="/logbook/education/IBM"
              date={t.education.cards.ibm.date}
              status={t.education.cards.ibm.status}
              title={t.education.cards.ibm.title}
              description={t.education.cards.ibm.description}
            />
          </Reveal>

          <Reveal delay={staggerDelay(3)}>
            <ProjectCard
              href="/logbook/education/Cibertec"
              date={t.education.cards.cibertec.date}
              status={t.education.cards.cibertec.status}
              title={t.education.cards.cibertec.title}
              description={t.education.cards.cibertec.description}
            />
          </Reveal>
          <Reveal delay={staggerDelay(4)}>
            <ProjectCard
              href="/logbook/education/Coursera"
              date={t.education.cards.coursera.date}
              status={t.education.cards.coursera.status}
              title={t.education.cards.coursera.title}
              description={t.education.cards.coursera.description}
            />
          </Reveal>
        </div>
    </>
  );
}
