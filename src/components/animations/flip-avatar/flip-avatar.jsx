"use client";

import { useState } from "react";
import styles from "./flip-avatar.module.css";

// Foto de perfil que gira como una moneda y muestra la otra cara.
// - Computadora: gira al pasar el mouse (solo con CSS).
// - Celular: gira al tocarla y vuelve al tocarla otra vez.
// - Teclado: se activa con Enter o Espacio.
export default function FlipAvatar({
  front = "/img/J-B-C.avif",
  back = "/img/profile-pixel.avif",
  frontAlt = "profile-photo",
  backAlt = "profile-pixel",
  className = "",
}) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((prev) => !prev);

  // Con mouse el giro lo hace el hover; el toque solo se usa en pantallas táctiles
  const handlePointerUp = (e) => {
    if (e.pointerType !== "mouse") toggle();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label="Flip profile photo"
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`${styles.avatar} ${flipped ? styles.flipped : ""} ${className}`}
    >
      <div className={styles.coin}>
        <img src={front} alt={frontAlt} className={styles.face} />
        <img src={back} alt={backAlt} className={`${styles.face} ${styles.back}`} />
      </div>
    </div>
  );
}
