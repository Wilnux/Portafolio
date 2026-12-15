"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { prefersReducedMotion } from "../page-ready";
import styles from "./language-glitch.module.css";

// Glitch RGB al cambiar de idioma (~320 ms): todos los textos se "rompen" un
// instante con una sombra roja y otra cian desplazadas, dan un par de sacudidas
// y se asientan con el texto nuevo, como interferencia de pantalla de videojuego.
//
// - Las sombras RGB: CSS en el <body> (text-shadow se hereda a todos los textos).
// - Las sacudidas: Web Animations API con la propiedad `translate`, para no pisar
//   las animaciones que ya tienen algunos textos (por ejemplo <Enter>).

const DURATION_MS = 320;
const TEXT_SELECTOR = "h1, h2, h3, h4, h5, h6, p, li, button, label";
const SHAKE = [
  { translate: "0 0" },
  { translate: "-3px 1px" },
  { translate: "3px -1px" },
  { translate: "-2px 0" },
  { translate: "1px 1px" },
  { translate: "0 0" },
];

// El botón de idioma llama a esto antes de cambiar el idioma. Así el glitch sale
// solo con el clic, y no cuando el sitio restaura el idioma guardado al cargar.
let requested = false;
export function requestLanguageGlitch() {
  requested = true;
}

export default function LanguageGlitch() {
  const { language } = useLanguage();
  const previous = useRef(language);
  const timer = useRef(null);

  useEffect(() => {
    if (previous.current === language) return;
    previous.current = language;
    if (!requested) return;
    requested = false;
    if (prefersReducedMotion()) return;

    // Este efecto corre cuando React ya pintó el texto nuevo
    const body = document.body;
    clearTimeout(timer.current);
    body.classList.remove(styles.glitch);
    void body.offsetWidth; // reinicia la animación si se presiona varias veces seguidas
    body.classList.add(styles.glitch);
    timer.current = setTimeout(() => body.classList.remove(styles.glitch), DURATION_MS);

    // Sacudidas solo en los textos visibles en pantalla (los demás no se ven)
    const viewport = window.innerHeight;
    document.querySelectorAll(TEXT_SELECTOR).forEach((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < 0 || top > viewport) return;
      el.animate(SHAKE, { duration: DURATION_MS, easing: "steps(5, end)" });
    });
  }, [language]);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      document.body.classList.remove(styles.glitch);
    },
    []
  );

  return null;
}
