"use client";

import React from "react";
import ProjectCard from "../education/description-education/description-card";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal, RevealLine, staggerDelay } from "@/components/animations";

// Sección "Blog" dentro de la página Logbook.
// Los posts se leen de src/locales/blog/{en,es}.json -> blog.posts
export default function Blog() {
  const { t } = useLanguage();
  const posts = Object.entries(t.blog.posts || {});

  return (
    <section>
      <Reveal className="mb-6 flex items-center gap-4">
        <h2 className="text-2xl md:text-3xl text-[#f5e6d3]">{t.blog.title}</h2>
        <RevealLine className="h-px flex-1 bg-[#3a3a3a]" />
      </Reveal>

      {posts.length === 0 ? (
        <p className="text-sm text-[#8a8a8a]">{t.blog.empty}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 max-w-[1400px]">
          {posts.map(([slug, post], index) => (
            <Reveal key={slug} delay={staggerDelay(index)}>
              <ProjectCard
                href={`/logbook/blog/${slug}`}
                date={post.date}
                status={post.tag}
                title={post.title}
                description={post.description}
              />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
