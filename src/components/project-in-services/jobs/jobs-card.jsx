"use client";
import { useState } from "react";
import Link from "next/link";
import { effects } from "@/components/animations";

export default function Jobs_Card({
  image,
  title,
  description,
  links = [], // Array de botones (cada uno con href, label, icon)
}) {
  // Si la imagen aún no existe o falla al cargar, se muestra el ícono de respaldo
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`bg-[#252525] border border-[#d4a574] rounded-lg overflow-hidden ${effects.cardHover}`}>
      <div className="h-40 overflow-hidden bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
        {image && !imageError ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="text-[#d4a574] text-4xl">🧩</div> // fallback sin imagen
        )}
      </div>

      <div className="p-4 space-y-3">
        <h3 className="text-lg font-bold text-[#e8e6e3]">{title}</h3>
        <p className="text-xs text-[#a8a8a8] leading-relaxed">{description}</p>

        {links.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-2">
            {links.map(({ href, label, icon: Icon }, i) => (
              <Link
                key={i}
                href={href}
                target="_blank"
                className="flex items-center gap-2 px-4 py-2 border-2 border-[#8b7355] bg-[#2a2a2a] text-[#e8e6e3] rounded-lg hover:bg-[#d4a574] hover:text-[#1a1a1a] transition-all duration-200 text-xs font-semibold"
              >
                {Icon && <Icon className="w-5 h-5" />}
                <p>{label}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
