"use client";

import { use } from "react";
import Link from "next/link";
import BlogTemplate from "@/components/blog/blog-template";
import { useLanguage } from "@/context/LanguageContext";

export default function BlogPostPage({ params }) {
  const { slug } = use(params);
  const { t } = useLanguage();

  const post = t.blog.posts?.[slug];

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="mb-8">
        <Link href="/logbook" className="underline text-neutral-300">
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
