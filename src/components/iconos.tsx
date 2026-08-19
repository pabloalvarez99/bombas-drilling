import type { SVGProps } from "react";

/**
 * Glifos de servicio.
 *
 * Dibujados con el vocabulario del oficio: donde existe un símbolo de
 * cañería (válvula, bomba, estanque) se usa ese y no una metáfora. Trazo
 * fino y constante, como un plano.
 */

type P = SVGProps<SVGSVGElement>;

function Base({ children, ...p }: P & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.45}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...p}
    >
      {children}
    </svg>
  );
}

/** Pozo entubado con sumergible y espejo de agua. */
export const IcoPozo = (p: P) => (
  <Base {...p}>
    <path d="M9 3v26M23 3v26" />
    <path d="M9 12h14" strokeDasharray="1.5 2" opacity={0.75} />
    <path d="M16 12v-9" />
    <rect x="13" y="17" width="6" height="10" rx="1" />
    <path d="M14.5 19.5h3M14.5 22h3M14.5 24.5h3" opacity={0.6} />
    <path d="M16 17v-5" />
  </Base>
);

/** Bomba centrífuga de superficie: voluta y motor. */
export const IcoSuperficie = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="16" r="7" />
    <path d="M12 9V5h6" />
    <rect x="19" y="11" width="9" height="10" rx="1" />
    <path d="M12 23v5H5" />
    <circle cx="12" cy="16" r="2" />
  </Base>
);

/** Noria: brocal en corte con la aspiración adentro. */
export const IcoNoria = (p: P) => (
  <Base {...p}>
    <path d="M6 10h20v18H6z" />
    <path d="M4 10h24" />
    <path d="M6 19c4-1.6 6.5 1.6 10 0s4-1.6 10 0" opacity={0.8} />
    <path d="M16 4v18" />
    <path d="M13.5 22h5" />
  </Base>
);

/** Hidropack: estanque, bomba y manómetro. */
export const IcoHidropack = (p: P) => (
  <Base {...p}>
    <rect x="4" y="6" width="12" height="17" rx="5" />
    <path d="M4 14h12" strokeDasharray="1.5 2" opacity={0.7} />
    <path d="M7 23v4h6v-4" />
    <circle cx="24" cy="10" r="4" />
    <path d="M24 10l2-2" />
    <path d="M24 14v5h-4" />
    <rect x="20" y="19" width="8" height="6" rx="1" />
  </Base>
);

/** Riego: lateral con emisores. */
export const IcoRiego = (p: P) => (
  <Base {...p}>
    <path d="M3 9h26" />
    <path d="M8 9v4M16 9v4M24 9v4" />
    <path d="M8 17c0 1.4-1 2.2-1 3.4A1.6 1.6 0 0 0 8 22a1.6 1.6 0 0 0 1-1.6c0-1.2-1-2-1-3.4Z" />
    <path d="M16 19c0 1.4-1 2.2-1 3.4A1.6 1.6 0 0 0 16 24a1.6 1.6 0 0 0 1-1.6c0-1.2-1-2-1-3.4Z" />
    <path d="M24 17c0 1.4-1 2.2-1 3.4A1.6 1.6 0 0 0 24 22a1.6 1.6 0 0 0 1-1.6c0-1.2-1-2-1-3.4Z" />
    <path d="M3 27h26" opacity={0.5} strokeDasharray="2 2.5" />
  </Base>
);

/** Piscina: vaso con lámina de agua y retorno. */
export const IcoPiscina = (p: P) => (
  <Base {...p}>
    <path d="M4 11v16h24V11" />
    <path d="M4 16c3.5-2 5.5 2 9 0s5.5-2 9 0 3.5 0 6-1" />
    <path d="M4 21c3.5-2 5.5 2 9 0s5.5-2 9 0 3.5 0 6-1" opacity={0.55} />
    <path d="M4 11h24" />
    <path d="M22 7h6v4" />
  </Base>
);

/** Válvula: el símbolo de dos conos enfrentados, como en un plano. */
export const IcoValvula = (p: P) => (
  <Base {...p}>
    <path d="M6 10l10 6-10 6z" />
    <path d="M26 10l-10 6 10 6z" />
    <path d="M16 16v-6" />
    <path d="M11 8h10" />
    <path d="M2 16h4M26 16h4" />
  </Base>
);

/** Taller: impulsor desarmado sobre el eje. */
export const IcoTaller = (p: P) => (
  <Base {...p}>
    <path d="M16 3v26" />
    <ellipse cx="16" cy="9" rx="9" ry="3" />
    <ellipse cx="16" cy="17" rx="9" ry="3" />
    <ellipse cx="16" cy="25" rx="6" ry="2.2" />
    <path d="M9.5 8.2c3-1.2 10-1.2 13 0" opacity={0.55} />
    <path d="M9.5 16.2c3-1.2 10-1.2 13 0" opacity={0.55} />
  </Base>
);

export const glifos = {
  pozo: IcoPozo,
  superficie: IcoSuperficie,
  norias: IcoNoria,
  hidropack: IcoHidropack,
  riego: IcoRiego,
  piscinas: IcoPiscina,
  valvulas: IcoValvula,
  taller: IcoTaller,
} as const;

/* --- Iconos de contacto ------------------------------------------------- */

export const IconoWhatsapp = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.4.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.57-.35M12.05 21.8h-.02a9.8 9.8 0 0 1-4.98-1.37l-.36-.21-3.7.97.99-3.61-.24-.37a9.77 9.77 0 0 1-1.5-5.22c0-5.4 4.4-9.79 9.81-9.79a9.74 9.74 0 0 1 6.93 2.87 9.72 9.72 0 0 1 2.87 6.93c0 5.4-4.4 9.8-9.8 9.8m8.34-18.13A11.7 11.7 0 0 0 12.05 0C5.58 0 .31 5.27.3 11.74c0 2.07.54 4.09 1.57 5.87L.2 24l6.55-1.72a11.7 11.7 0 0 0 5.3 1.26h.01c6.47 0 11.74-5.27 11.75-11.75 0-3.14-1.22-6.09-3.44-8.31" />
  </svg>
);

export const IconoInstagram = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.38A5.87 5.87 0 0 0 .63 4.14c-.3.76-.5 1.64-.56 2.9C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.12a5.87 5.87 0 0 0 2.12 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.72 2.12-1.38a5.87 5.87 0 0 0 1.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.87 5.87 0 0 0-1.38-2.12A5.87 5.87 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0m0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32m0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0" />
  </svg>
);

export const IconoMail = (p: P) => (
  <Base viewBox="0 0 24 24" {...p}>
    <rect x="2.5" y="5" width="19" height="14" rx="1.5" />
    <path d="M3 6.5l9 6.5 9-6.5" />
  </Base>
);

export const IconoTelefono = (p: P) => (
  <Base viewBox="0 0 24 24" {...p}>
    <path d="M6.5 3h3l1.5 4-2 1.4a12 12 0 0 0 5.6 5.6L16 12l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3Z" />
  </Base>
);

export const IconoMapa = (p: P) => (
  <Base viewBox="0 0 24 24" {...p}>
    <path d="M12 21.5s7-6.2 7-11.1a7 7 0 1 0-14 0c0 4.9 7 11.1 7 11.1Z" />
    <circle cx="12" cy="10.2" r="2.6" />
  </Base>
);

export const IconoFlecha = (p: P) => (
  <Base viewBox="0 0 24 24" {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);
