import { useState } from "react";

/**
 * Logo officiel ASEE TECH — African Solar Energy Engineering Technology
 * Utilise l'image réelle fournie par l'entreprise.
 * Avec fallback automatique si l'image ne charge pas.
 */
export const LOGO_URL = "https://i.ibb.co/m5dq53bR/asee-tech-logo4.png";

interface LogoProps {
  /** Hauteur du logo en pixels (largeur auto proportionnelle) */
  height?: number;
  className?: string;
  /** Affiche le logo dans un cadre blanc (recommandé sur fond sombre) */
  onWhite?: boolean;
  /** Arrondi du cadre */
  rounded?: string;
}

/**
 * Logo officiel (image réelle) avec fallback.
 * Utilisez `onWhite` pour poser le logo sur un fond blanc.
 */
export default function Logo({
  height = 44,
  className = "",
  onWhite = false,
  rounded = "rounded-lg",
}: LogoProps) {
  const [error, setError] = useState(false);

  if (error) {
    // Fallback : texte stylisé
    return (
      <span
        className={`inline-flex items-center gap-2 px-3 py-1.5 ${
          onWhite ? "" : "bg-white"
        } ${rounded}`}
        style={{ height }}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-emerald-700 text-sm font-extrabold text-white">
          A
        </span>
        <span className="flex flex-col leading-none">
          <span className="text-base font-extrabold tracking-tight text-green-900">
            ASEE<span className="text-yellow-500">TECH</span>
          </span>
          <span className="text-[6px] font-bold uppercase tracking-[0.15em] text-green-700">
            African Solar Energy
          </span>
        </span>
      </span>
    );
  }

  const img = (
    <img
      src={LOGO_URL}
      alt="ASEE TECH — African Solar Energy Engineering Technology"
      height={height}
      style={{ height, width: "auto" }}
      className={`object-contain ${className}`}
      onError={() => setError(true)}
    />
  );

  if (onWhite) {
    return (
      <span
        className={`inline-flex items-center bg-white px-3 py-1.5 shadow-md ring-1 ring-black/5 ${rounded}`}
      >
        {img}
      </span>
    );
  }

  return img;
}

/**
 * Marque seule (image seule, sans cadre) — pour usage dans les cartes.
 */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <img
      src={LOGO_URL}
      alt="ASEE TECH"
      style={{ height: size, width: "auto" }}
      className="object-contain"
    />
  );
}
