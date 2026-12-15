// Punto único para usar las animaciones del sitio:
//   import { Reveal, Enter, effects, staggerDelay } from "@/components/animations";
//
// Componentes
//   <Enter>           Aparece al cargar la página (fundido + leve subida)
//   <Reveal>          Aparece al llegar a la pantalla al hacer scroll
//   <RevealLine>      Línea que se dibuja dentro de un <Reveal>
//   <Typewriter>      Texto que se escribe letra por letra
//   <FlipAvatar>      Foto que gira como moneda y muestra el avatar pixel
//   <ReadingProgress> Barra dorada de progreso de lectura
//   <PageTransition>  Cargador "Cargando . . ." entre páginas principales
//   <LanguageGlitch>  Glitch RGB en todos los textos al cambiar de idioma
//                     (el botón de idioma llama a requestLanguageGlitch())
//
// Efectos (clases CSS)
//   effects.homeStagger  Los hijos aparecen uno tras otro al cargar
//   effects.hoverBounce  Pequeño salto al pasar el mouse
//   effects.cardHover    Zoom de la imagen + brillo dorado al pasar el mouse

export { default as Enter } from "./enter/enter";
export { default as Reveal, RevealLine } from "./reveal/reveal";
export { default as Typewriter } from "./typewriter/typewriter";
export { default as FlipAvatar } from "./flip-avatar/flip-avatar";
export { default as ReadingProgress } from "./reading-progress/reading-progress";
export { default as PageTransition } from "./page-transition/page-transition";
export {
  default as LanguageGlitch,
  requestLanguageGlitch,
} from "./language-glitch/language-glitch";
export { default as effects } from "./effects/effects.module.css";

// Retraso para escalonar elementos: staggerDelay(índice, paso, inicio)
// Ej.: staggerDelay(2) → 240 ms; staggerDelay(1, 90, 360) → 450 ms
export function staggerDelay(index, step = 120, start = 0) {
  return start + index * step;
}
