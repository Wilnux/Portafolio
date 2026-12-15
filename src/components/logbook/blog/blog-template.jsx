"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Enter, staggerDelay } from "@/components/animations";

// Vista de detalle de un post del blog.
// "content" es un string; cada bloque separado por "\n\n" es un párrafo.
// Convierte las URLs de un párrafo en enlaces
function renderWithLinks(text) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#d4a574] underline break-all"
      >
        {part}
      </a>
    ) : (
      part
    )
  );
}

export default function BlogTemplate({ post }) {
  const { t } = useLanguage();

  if (!post) return null;

  const { title, date, tag, description, content } = post;

  const paragraphs =
    typeof content === "string" ? content.split("\n\n").filter(Boolean) : [];

  return (
    <article className="w-full max-w-4xl mx-auto">
      <Enter as="header" className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-100">
          {title}
        </h2>

        <div className="mt-3 text-sm text-neutral-400 space-y-1">
          {date && <p>{t.blog.postedOn}: {date}</p>}
          {tag && <p>{t.blog.tag}: {tag}</p>}
          {description && <p className="text-neutral-300">{description}</p>}
        </div>

        <div className="mt-6 h-px w-full bg-neutral-800" />
      </Enter>

      <div className="space-y-6 leading-relaxed text-neutral-200">
        {paragraphs.map((p, idx) => (
          <Enter
            as="p"
            key={idx}
            delay={staggerDelay(Math.min(idx, 6), 120, 200)}
            className="text-[15px] sm:text-base"
          >
            {renderWithLinks(p)}
          </Enter>
        ))}
      </div>
    </article>
  );
}
