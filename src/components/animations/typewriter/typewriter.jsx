"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion, whenPageReady } from "../page-ready";
import styles from "./typewriter.module.css";

// Escribe el texto letra por letra con un cursor parpadeante.
// Reserva el ancho del texto completo para que nada se mueva mientras escribe,
// y vuelve a escribir cuando cambia el texto (por ejemplo, al cambiar de idioma).
export default function Typewriter({ text, speed = 90, startDelay = 200 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setCount(text.length);
      return;
    }

    setCount(0);
    let interval;
    let startTimer;
    const cancel = whenPageReady(() => {
      startTimer = setTimeout(() => {
        interval = setInterval(() => {
          setCount((c) => {
            if (c >= text.length) {
              clearInterval(interval);
              return c;
            }
            return c + 1;
          });
        }, speed);
      }, startDelay);
    });

    return () => {
      cancel();
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return (
    <span className={styles.typewriter} aria-label={text}>
      {/* Texto completo invisible: reserva el espacio */}
      <span className={styles.ghost} aria-hidden="true">
        {text}
      </span>
      <span className={styles.typed} aria-hidden="true">
        {text.slice(0, count)}
        <span className={styles.caret} />
      </span>
    </span>
  );
}
