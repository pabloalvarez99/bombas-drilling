"use client";

import dynamic from "next/dynamic";
import { Encabezado, Seccion } from "./Seccion";

/**
 * El corte 3D sólo se carga en el cliente y bajo demanda: son ~600 KB de
 * three que no tienen por qué frenar el primer pintado del hero.
 */
const PozoEscena = dynamic(() => import("./PozoEscena"), {
  ssr: false,
  loading: () => (
    <div className="h-[420vh]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center bg-[radial-gradient(70%_60%_at_50%_30%,#0d2b3c_0%,#04121c_100%)]">
        <p className="t-cota text-cal-dim/60">Cargando el corte…</p>
      </div>
    </div>
  ),
});

export function Pozo() {
  return (
    <Seccion id="pozo" className="pt-20 sm:pt-28">
      <div className="u-shell">
        <Encabezado
          cota="22 m"
          eyebrow="Cómo se lee un pozo"
          titulo="Un pozo es una distancia, no un agujero."
          bajada="Baja por el corte. Estas cinco cotas son las que decidimos en cada visita, y son las mismas que separan un equipo que dura de uno que se quema el primer verano."
        />
      </div>

      <div className="mt-14">
        <PozoEscena />
      </div>
    </Seccion>
  );
}
