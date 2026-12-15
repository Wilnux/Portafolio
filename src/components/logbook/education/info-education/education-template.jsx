"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Enter, staggerDelay } from "@/components/animations";

export default function EducationTemplate({ post }) {
  const { t } = useLanguage();

  if (!post) return null;

  const { title, date, language, description, content, certificates } = post;

  // Convierte "texto\n\ntexto" a párrafos
  const paragraphs =
    typeof content === "string"
      ? content.split("\n\n").filter(Boolean)
      : [];

  return (
    <article className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <Enter as="header" className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-100">
          {title}
        </h2>

        <div className="mt-3 text-sm text-neutral-400 space-y-1">
          {date && <p>{t.education.postedOn}: {date}</p>}
          {language && <p>{t.education.language}: {language}</p>}
          {description && (
            <p className="text-neutral-300">{description}</p>
          )}
        </div>

        <div className="mt-6 h-px w-full bg-neutral-800" />
      </Enter>

      {/* Body text */}
      <div className="space-y-6 leading-relaxed text-neutral-200">
        {paragraphs.map((p, idx) => (
          <Enter
            as="p"
            key={idx}
            delay={staggerDelay(Math.min(idx, 6), 120, 200)}
            className="text-[15px] sm:text-base"
          >
            {p}
          </Enter>
        ))}
      </div>

      {/* Certificates mosaic */}
      {Array.isArray(certificates) && certificates.length > 0 && (
        <Enter delay={450} className="mt-12">
          <div className="mb-4 flex items-center gap-3">
            <h3 className="text-lg font-semibold text-neutral-100">
              {t.education.certificates}
            </h3>
            <div className="h-px flex-1 bg-neutral-800" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {certificates.map((c) => {
              const isPdf = c.type === "pdf";
              const imageSrc = isPdf ? c.preview : c.image;

              return (
                <div
                  key={c.id}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900"
                  title={c.title}
                >
                  {isPdf ? (
                    <a
                      href={c.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0"
                    >
                      <Image
                        src={imageSrc}
                        alt={c.title || "certificate"}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />

                      {/* Overlay PDF */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
                        <span className="rounded-md bg-neutral-900 px-3 py-1 text-xs font-medium text-neutral-100">
                          {t.education.viewPdf}
                        </span>
                      </div>
                    </a>
                  ) : (
                    <Image
                      src={imageSrc}
                      alt={c.title || "certificate"}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </Enter>
      )}
    </article>
  );
}
