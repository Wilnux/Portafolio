"use client";

import React from "react";
import { FaGithub, FaExternalLinkAlt, FaBook } from "react-icons/fa";
import Project_Card from "./project-card";
import Jobs from "../jobs/jobs.jsx";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal, staggerDelay } from "@/components/animations";

export default function Project() {
  const { t } = useLanguage();

  const projectImages = [
    "/img/project-in-services/project/project-frist-portfolio.avif",
    "/img/project-in-services/project/project-idat.avif",
    "/img/project-in-services/project/project-lazy-vim.avif",
    "/img/project-in-services/project/RMPC.avif",
    "/img/project-in-services/project/Life-Tracker.avif",
  ];

  const projectLinks = [
    [
      { href: "https://github.com/Wilnux/PortafolioV4", label: "GitHub", icon: FaGithub },
      { href: "/logbook/blog/first-portfolio?from=projects", label: t.blog.title, icon: FaBook },
    ],
    [
      { href: "https://github.com/Wilnux/Idat-Examen-Final", label: "GitHub", icon: FaGithub },
      { href: "/logbook/blog/idat-ecommerce?from=projects", label: t.blog.title, icon: FaBook },
    ],
    [
      { href: "https://github.com/Wilnux/test-nvim/tree/lazyvim", label: "GitHub", icon: FaGithub },
      { href: "/logbook/blog/neovim-lazyvim?from=projects", label: t.blog.title, icon: FaBook },
    ],
    [
      { href: "https://github.com/Wilnux/RMPC", label: "GitHub", icon: FaGithub },
      { href: "/logbook/blog/rmpc?from=projects", label: t.blog.title, icon: FaBook },
    ],
    [
      { href: "https://github.com/Wilnux/Mejora-Personal", label: "GitHub", icon: FaGithub },
      { href: "/logbook/blog/life-tracker?from=projects", label: t.blog.title, icon: FaBook },
    ],
  ];

  return (
    <>
      <article className="text-center space-y-6">
        <h2 className="text-2xl font-bold text-[#d4a574]">
          {t.projects.contactTitle}
        </h2>
        <p className="text-sm text-[#a8a8a8] max-w-2xl mx-auto leading-relaxed">
          {t.projects.contactDescription}
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4"> 
          <a
            className="bg-[#252525] border border-[#3a3a3a] hover:border-[#d4a574] text-[#e8e6e3] px-6 py-3 rounded-lg text-sm transition-colors"
            href="mailto:fishas02@gmail.com"
            target="_blank"
          >
            {t.projects.emailButton}
          </a>

          <a
            className="bg-[#252525] border border-[#3a3a3a] hover:border-[#d4a574] text-[#e8e6e3] px-6 py-3 rounded-lg text-sm transition-colors"
            href={t.projects.cvLink}
            target="_blank"
          >
            {t.projects.portfolioButton}
          </a>
        </div>
      </article>

      {/* id="projects": ancla para volver aquí desde los posts del blog */}
      <article id="projects" className="space-y-8 pt-12 scroll-mt-16">
        <h2 className="text-3xl font-bold text-center text-[#d4a574]">
          {t.projects.title}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.projects.items.map((item, index) => (
            <Reveal key={index} delay={staggerDelay(index % 3)}>
              <Project_Card
                image={projectImages[index]}
                title={item.title}
                description={item.description}
                links={projectLinks[index]}
              />
            </Reveal>
          ))}
        </div>
        <Jobs/>
      </article>
    </>
  );
}
