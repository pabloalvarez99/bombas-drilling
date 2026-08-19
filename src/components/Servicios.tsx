import { Emerger } from "./Emerger";
import { Encabezado, Seccion } from "./Seccion";
import { glifos } from "./iconos";
import { servicios } from "@/lib/site";

export function Servicios() {
  return (
    <Seccion id="servicios" className="py-20 sm:py-28">
      <div className="u-shell">
        <Encabezado
          cota="06 m"
          eyebrow="Servicios"
          titulo="Todo lo que va entre el agua y la llave."
          bajada="Ocho frentes. La mayoría de las fallas que nos llegan no son de la bomba: son de la línea, del estanque o de un cálculo que nunca se hizo."
        />

        <div className="mt-14 grid grid-cols-1 border-l border-t border-veta/50 sm:grid-cols-2 xl:grid-cols-4">
          {servicios.map((s, i) => {
            const Glifo = glifos[s.id as keyof typeof glifos];
            const destacado = "destacado" in s && s.destacado;
            return (
              <Emerger
                key={s.id}
                delay={(i % 4) * 70}
                className={`group relative border-b border-r border-veta/50 p-7 transition-colors duration-300 sm:p-8 ${
                  destacado
                    ? "bg-agua/[0.07] hover:bg-agua/[0.12]"
                    : "hover:bg-pozo/60"
                }`}
              >
                {destacado && (
                  <span className="t-cota absolute right-0 top-0 bg-agua px-2 py-1 text-[0.6rem] text-white">
                    Servicio propio
                  </span>
                )}

                <Glifo
                  className={`h-11 w-11 transition-colors duration-300 ${
                    destacado
                      ? "text-napa"
                      : "text-agua group-hover:text-napa"
                  }`}
                />

                <h3 className="t-display t-display-md mt-8 text-cal">
                  {s.titulo}
                </h3>

                <p className="t-cota mt-2 text-[0.65rem] text-arido/85">
                  {s.unidad}
                </p>

                <p className="t-cuerpo mt-4 text-[0.95rem] text-cal-dim">
                  {s.texto}
                </p>
              </Emerger>
            );
          })}
        </div>
      </div>
    </Seccion>
  );
}
