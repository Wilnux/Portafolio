"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { PAGE_LOADING_CLASS, PAGE_READY_EVENT } from "../page-ready";
import styles from "./page-transition.module.css";

// Páginas grandes (más recursos): solo al ir a estas se muestra el cargador.
// En las páginas livianas (posts del blog, detalle de Education) cambia directo.
const LOADER_PAGES = ["/", "/portfolio", "/logbook", "/projects-in-services"];

// Tiempo mínimo que se muestra el cargador para que se aprecie "Cargando . . ."
const MIN_VISIBLE_MS = 900;
// Duración del fundido de salida (debe coincidir con .leaving en page-transition.module.css)
const FADE_OUT_MS = 900;
// Las animaciones de la página empiezan un poco después de que el cargador
// comienza a irse, para que se vean entrar y no terminen tapadas por él
const PAGE_ANIMATIONS_DELAY_MS = 350;
// Fundido de entrada de toda la página (títulos y botones sin animación propia)
const PAGE_FADE_IN_MS = 1000;
// Por seguridad, si la navegación nunca termina, el cargador se oculta igual
const MAX_VISIBLE_MS = 6000;

// Máximo que se espera a las imágenes de la página nueva antes de mostrarla
const IMAGES_MAX_WAIT_MS = 4000;

// Espera a que las imágenes de la página terminen de cargar (o fallen), con un
// límite de tiempo. Las imágenes "lazy" no se esperan: cargan al hacer scroll.
function waitForImages(maxWait) {
  return new Promise((resolve) => {
    // Un frame para que React pinte la página nueva
    requestAnimationFrame(() => {
      const pending = [...document.querySelectorAll("main img")].filter(
        (img) => !img.complete && img.loading !== "lazy"
      );
      if (pending.length === 0) return resolve();

      const loads = pending.map(
        (img) =>
          new Promise((done) => {
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
          })
      );
      Promise.race([
        Promise.all(loads),
        new Promise((done) => setTimeout(done, maxWait)),
      ]).then(resolve);
    });
  });
}

// Fundido de entrada de la página completa. Solo opacidad: un transform en un
// contenedor movería los elementos fijos (botón "Back", selector de idioma).
// Los elementos con data-no-page-fade se excluyen: la animación forzaría su
// opacidad a 1 y, por ejemplo, haría visible el menú móvil aunque esté cerrado.
function fadeInPage() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document
    .querySelectorAll(
      'body > main, body > div:not([role="status"]):not([data-no-page-fade])'
    )
    .forEach((el) =>
      el.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: PAGE_FADE_IN_MS,
        easing: "ease-in-out",
      })
    );
}

// Duración del desplazamiento suave hasta la sección del ancla
const HASH_SCROLL_MS = 1400;
// Pausa arriba antes de empezar a bajar, para que se vea el inicio de la página
const HASH_SCROLL_DELAY_MS = 250;

// Sección del ancla de la dirección (#projects, etc.), si existe en la página
function getHashTarget() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return (id && document.getElementById(id)) || null;
}

// Baja suavemente hasta `target` (empieza lento, acelera y frena al llegar).
// Si la persona usa la rueda o toca la pantalla, se detiene y la deja en control.
function smoothScrollTo(target, duration) {
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const startY = window.scrollY;
  const endY = target.getBoundingClientRect().top + startY - margin;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: endY, behavior: "instant" });
    return;
  }

  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let frame;
  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
  };
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });

  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1);
    window.scrollTo({ top: startY + (endY - startY) * ease(t), behavior: "instant" });
    if (t < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  frame = requestAnimationFrame(step);
}

// Transición entre páginas: al hacer clic en un enlace hacia una página grande
// aparece un cargador en el centro ("Cargando . . ." / "Loading . . ."), cambia
// la página y luego se desvanece. No se muestra en la primera carga del sitio.
export default function PageTransition() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [state, setState] = useState("hidden"); // hidden | visible | leaving
  const startedAt = useRef(0);
  const targetPath = useRef(null);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  // Quita el cargador: se desvanece despacio, la página entra con un fundido y,
  // un instante después, arrancan sus animaciones (Enter, Reveal, stagger…)
  const finish = () => {
    clearTimers();
    setState("leaving");
    fadeInPage();
    timers.current.push(
      setTimeout(() => {
        document.documentElement.classList.remove(PAGE_LOADING_CLASS);
        window.dispatchEvent(new Event(PAGE_READY_EVENT));
      }, PAGE_ANIMATIONS_DELAY_MS),
      setTimeout(() => setState("hidden"), FADE_OUT_MS)
    );
    targetPath.current = null;
  };

  // Detecta clics en enlaces internos que cambian de página
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const link = e.target.closest?.("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      // Enlaces de regreso ("Back") marcados con data-no-loader: cambian directo
      if (link.hasAttribute("data-no-loader")) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      // Archivos (PDF, imágenes) no son páginas
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return;
      // Solo las páginas grandes muestran el cargador
      const path = url.pathname.replace(/\/$/, "") || "/";
      if (!LOADER_PAGES.includes(path)) return;

      clearTimers();
      targetPath.current = url.pathname;
      startedAt.current = performance.now();
      document.documentElement.classList.add(PAGE_LOADING_CLASS);
      setState("visible");
      timers.current.push(setTimeout(finish, MAX_VISIBLE_MS));
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cuando la nueva página ya está montada: espera a que carguen sus imágenes y
  // la muestra desde arriba. Si la dirección trae un ancla (#projects), después
  // de desvanecer el cargador baja suavemente hasta esa sección.
  useEffect(() => {
    if (!targetPath.current) return;
    let cancelled = false;

    waitForImages(IMAGES_MAX_WAIT_MS).then(() => {
      if (cancelled) return;
      const hashTarget = getHashTarget();
      // El navegador salta directo al ancla: la página se muestra arriba primero
      if (hashTarget) window.scrollTo({ top: 0, behavior: "instant" });

      const elapsed = performance.now() - startedAt.current;
      const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
      timers.current.push(
        setTimeout(() => {
          finish();
          if (hashTarget) {
            timers.current.push(
              setTimeout(
                () => smoothScrollTo(hashTarget, HASH_SCROLL_MS),
                FADE_OUT_MS + HASH_SCROLL_DELAY_MS
              )
            );
          }
        }, wait)
      );
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => clearTimers, []);

  if (state === "hidden") return null;

  return (
    <div
      className={`${styles.loader} ${state === "leaving" ? styles.leaving : ""}`}
      role="status"
      aria-live="polite"
    >
      <p className={styles.text}>
        {t.navigation.loading}
        <span className={styles.dots} aria-hidden="true">
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </p>
    </div>
  );
}
