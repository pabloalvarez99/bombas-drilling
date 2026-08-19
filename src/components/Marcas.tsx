import { Emerger } from "./Emerger";
import { Encabezado, Seccion } from "./Seccion";
import { marcas } from "@/lib/site";

export function Marcas() {
  return (
    <Seccion id="marcas" className="py-20 sm:py-28">
      <div className="u-shell">
        <Encabezado
          cota="78 m"
          eyebrow="Con qué trabajamos"
          titulo="Marcas que se pueden reparar acá mismo."
          bajada="No traemos equipos cuyos repuestos no lleguemos a conseguir. Si una bomba no se puede abrir y arreglar en el taller, no sirve para el norte."
        />

        <ul className="mt-14 grid grid-cols-2 border-l border-t border-veta/50 sm:grid-cols-3 lg:grid-cols-5">
          {marcas.map((m, i) => (
            <Emerger
              key={m.nombre}
              as="li"
              delay={i * 60}
              className="group border-b border-r border-veta/50 px-6 py-10 text-center transition-colors duration-300 hover:bg-pozo/60"
            >
              <p className="t-display text-2xl tracking-tight text-cal transition-colors duration-300 group-hover:text-napa sm:text-3xl">
                {m.nombre}
              </p>
              <p className="t-cota mt-2 text-[0.6rem] text-arido/75">
                {m.nota}
              </p>
            </Emerger>
          ))}
        </ul>
      </div>
    </Seccion>
  );
}
