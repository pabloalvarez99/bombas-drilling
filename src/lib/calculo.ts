/**
 * Cálculo de altura manométrica total (HMT).
 *
 * Es la misma cuenta que se hace en terreno antes de elegir una bomba:
 * cuántos metros hay que vencer entre el agua y el punto de entrega, sumando
 * lo que se pierde por roce en la cañería.
 *
 * Todo esto es una estimación preliminar. La selección final se hace contra la
 * curva del fabricante y midiendo el pozo, no con una calculadora web.
 */

/** Diámetros comerciales con su diámetro interior aproximado, en metros. */
export const DIAMETROS = [
  { etiqueta: '1"', interior: 0.0262 },
  { etiqueta: '1¼"', interior: 0.0328 },
  { etiqueta: '1½"', interior: 0.0409 },
  { etiqueta: '2"', interior: 0.0512 },
  { etiqueta: '3"', interior: 0.0757 },
] as const;

/** Coeficiente de Hazen-Williams para polietileno y PVC. */
const C_HAZEN = 140;
/** Recargo por fitting, codos y válvulas sobre la pérdida en la recta. */
const RECARGO_ACCESORIOS = 0.15;
/** Rendimiento conjunto bomba + motor, típico en equipos chicos. */
const RENDIMIENTO = 0.55;

/** Potencias comerciales de motor, en HP. */
const HP_COMERCIALES = [0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 7.5, 10, 15, 20];

/**
 * Pérdida de carga por roce, en metros de columna de agua.
 * Hazen-Williams: hf = 10.67 · L · Q^1.852 / (C^1.852 · D^4.87)
 */
export function perdidaCarga(
  caudalLmin: number,
  largoM: number,
  diametroInteriorM: number,
): number {
  if (caudalLmin <= 0 || largoM <= 0 || diametroInteriorM <= 0) return 0;
  const q = caudalLmin / 60000; // L/min → m³/s
  const recta =
    (10.67 * largoM * Math.pow(q, 1.852)) /
    (Math.pow(C_HAZEN, 1.852) * Math.pow(diametroInteriorM, 4.87));
  return recta * (1 + RECARGO_ACCESORIOS);
}

/** Potencia al eje estimada, en HP. */
export function potenciaHP(caudalLmin: number, hmt: number): number {
  if (caudalLmin <= 0 || hmt <= 0) return 0;
  // P[HP] = ρ·g·Q·H / (745.7 · η), con Q en L/min ⇒ constante 4561.
  return (caudalLmin * hmt) / (4561 * RENDIMIENTO);
}

/** Sube a la potencia comercial inmediatamente superior. */
export function hpComercial(hp: number): number {
  return HP_COMERCIALES.find((v) => v >= hp) ?? Math.ceil(hp);
}

/** Velocidad del agua en la cañería, en m/s. Sobre 2 m/s conviene subir el diámetro. */
export function velocidad(
  caudalLmin: number,
  diametroInteriorM: number,
): number {
  if (caudalLmin <= 0 || diametroInteriorM <= 0) return 0;
  const area = Math.PI * Math.pow(diametroInteriorM / 2, 2);
  return caudalLmin / 60000 / area;
}

export type Entrada = {
  nivelDinamico: number;
  alturaImpulsion: number;
  largoCanieria: number;
  diametroInterior: number;
  caudal: number;
  presionResidual: number;
};

export type Resultado = {
  nivelDinamico: number;
  alturaImpulsion: number;
  perdidas: number;
  presionResidual: number;
  hmt: number;
  hp: number;
  hpSugerido: number;
  velocidad: number;
  /** Advertencia si la velocidad se pasa del rango recomendado. */
  avisoVelocidad: string | null;
};

export function calcular(e: Entrada): Resultado {
  const perdidas = perdidaCarga(e.caudal, e.largoCanieria, e.diametroInterior);
  const hmt =
    e.nivelDinamico + e.alturaImpulsion + perdidas + e.presionResidual;
  const hp = potenciaHP(e.caudal, hmt);
  const v = velocidad(e.caudal, e.diametroInterior);

  let avisoVelocidad: string | null = null;
  if (v > 2.5) {
    avisoVelocidad =
      "El agua va muy rápida para ese diámetro. Sube una medida de cañería: gastarás menos en bomba y en luz.";
  } else if (v > 0 && v < 0.5) {
    avisoVelocidad =
      "La cañería está sobredimensionada para ese caudal. No es un error, pero se puede ahorrar en material.";
  }

  return {
    nivelDinamico: e.nivelDinamico,
    alturaImpulsion: e.alturaImpulsion,
    perdidas,
    presionResidual: e.presionResidual,
    hmt,
    hp,
    hpSugerido: hpComercial(hp),
    velocidad: v,
    avisoVelocidad,
  };
}
