"use client";

import { useState } from "react";
import { Icon } from "./Icon";

/** Bouton « Copier » pour un numéro de compte ou une référence. */
export function CopyButton({ value, label, copiedLabel, className = "btn btn-outline btn-sm" }: { value: string; label: string; copiedLabel: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 2500);
        } catch {
          /* presse-papiers indisponible : le texte reste sélectionnable */
        }
      }}
    >
      <Icon name={done ? "check" : "doc"} />
      <span aria-live="polite">{done ? copiedLabel : label}</span>
    </button>
  );
}
