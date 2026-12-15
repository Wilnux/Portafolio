// Coordina las animaciones de entrada con el cargador de transición de páginas.
// Mientras el cargador está visible, <html> tiene la clase "is-page-loading";
// las animaciones esperan a que termine para que se vean completas.

export const PAGE_LOADING_CLASS = "is-page-loading";
export const PAGE_READY_EVENT = "page-transition:ready";

export function isPageLoading() {
  return (
    typeof document !== "undefined" &&
    document.documentElement.classList.contains(PAGE_LOADING_CLASS)
  );
}

// Ejecuta `callback` cuando la página esté lista (de inmediato si no hay cargador).
// Devuelve una función para cancelar la espera.
export function whenPageReady(callback) {
  if (!isPageLoading()) {
    callback();
    return () => {};
  }
  const handler = () => callback();
  window.addEventListener(PAGE_READY_EVENT, handler, { once: true });
  return () => window.removeEventListener(PAGE_READY_EVENT, handler);
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
