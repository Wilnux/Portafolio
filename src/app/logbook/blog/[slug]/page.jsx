"use client";

import { use } from "react";
import Link from "next/link";
import BlogTemplate from "@/components/logbook/blog/blog-template";
import { ReadingProgress } from "@/components/animations";
import { useLanguage } from "@/context/LanguageContext";

export default function BlogPostPage({ params, searchParams }) {
  const { slug } = use(params);
  const { from } = use(searchParams);
  // Si se entró desde Projects in Services, "Back" regresa a su sección de proyectos
  // (con el cargador, que espera a que todo cargue); si no, vuelve directo a Logbook
  const fromProjects = from === "projects";
  const backHref = fromProjects ? "/projects-in-services#projects" : "/logbook";
  const { t } = useLanguage();

  const post = t.blog.posts?.[slug];

  return (
    <main className="container mx-auto px-4 py-16">
      <ReadingProgress />
      <div className="mb-8">
        <Link href={backHref} data-no-loader={fromProjects ? undefined : true} className="underline text-neutral-300">
          ← {t.navigation.back}
        </Link>
      </div>

      {post ? (
        <BlogTemplate post={post} />
      ) : (
        <p className="text-neutral-200">{t.blog.postNotFound}</p>
      )}
    </main>
  );
}
