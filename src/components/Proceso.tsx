import { Emerger } from "./Emerger";
import { Encabezado, Seccion } from "./Seccion";
import { proceso } from "@/lib/site";

/**
 * Los cuatro pasos van numerados porque son una secuencia real: sin la visita
 * no hay medición, sin medición no hay cálculo, y sin cálculo la instalación
 * es una apuesta.
 */
export function Proceso() {
  return (
    <Seccion className="py-20 sm:py-28">
      <div className="u-shell">
        <Encabezado
          cota="62 m"
          eyebrow="Cómo trabajamos"
          titulo="Cuatro pasos, siempre en este orden."
        />

        <ol className="mt-14 grid gap-px bg-veta/50 sm:grid-cols-2 lg:grid-cols-4">
          {proceso.map((p, i) => (
            <Emerger
              key={p.n}
              as="li"
              delay={i * 80}
              className="relative bg-abismo p-7 pt-16 sm:p-8 sm:pt-20"
            >
              <span
                aria-hidden="true"
                className="t-dato absolute left-7 top-6 text-5xl font-semibold leading-none text-veta sm:left-8"
              >
                {p.n}
              </span>
              <span className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-agua to-transparent" />

              <h3 className="t-display t-display-md text-cal">{p.titulo}</h3>
              <p className="t-cuerpo mt-3 text-[0.95rem] text-cal-dim">
                {p.texto}
              </p>
            </Emerger>
          ))}
        </ol>
      </div>
    </Seccion>
  );
}
