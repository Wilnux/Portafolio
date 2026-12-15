import styles from "./enter.module.css";

// Hace aparecer su contenido al cargar la página (fundido + leve subida).
// - as: etiqueta a renderizar (div, span, h1, header, p…)
// - delay: retraso en ms, útil para escalonar varios elementos (ver staggerDelay)
export default function Enter({
  as: Tag = "div",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}) {
  return (
    <Tag
      className={`${styles.enter} ${className}`}
      style={{ ...style, "--enter-delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
