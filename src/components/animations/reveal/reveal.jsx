"use client";

import { useEffect, useRef, useState } from "react";
import { whenPageReady } from "../page-ready";
import styles from "./reveal.module.css";

// Hace aparecer su contenido cuando entra en pantalla (scroll reveal).
// - variant: "up" (sube), "left" (entra desde la izquierda), "right" (desde la derecha)
// - delay: retraso en ms, útil para escalonar varios elementos (ver staggerDelay)
export default function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let observer;
    const cancel = whenPageReady(() => {
      if (!("IntersectionObserver" in window)) {
        setVisible(true);
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      observer.observe(el);
    });

    return () => {
      cancel();
      observer?.disconnect();
    };
  }, []);

  const classes = [styles.reveal, styles[variant], visible && styles.visible, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      ref={ref}
      className={classes}
      style={{ ...style, "--reveal-delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Línea que se dibuja de izquierda a derecha. Va dentro de un <Reveal>.
export function RevealLine({ className = "" }) {
  return <div className={`${styles.line} ${className}`} aria-hidden="true" />;
}
