import { FondoAgua } from "./FondoAgua";
import { IconoWhatsapp } from "./iconos";
import { marcas, site, whatsappUrl } from "@/lib/site";

const SALUDO =
  "Hola, los encontré en su sitio web. Necesito una bomba y quiero cotizar.";

export function Hero() {
  return (
    <section
      id="top"
      className="fx-grano relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden lg:pl-rail"
    >
      <FondoAgua />

      {/* Telón. El titular vive abajo a la izquierda: sólo ahí se apaga el
          agua, y sólo lo justo para que el texto tenga piso. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,#04121c_0%,rgba(4,18,28,0.74)_26%,rgba(4,18,28,0.22)_54%,transparent_80%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(4,18,28,0.8)_0%,rgba(4,18,28,0.38)_32%,transparent_60%)]" />

      <div className="u-shell relative pb-10 pt-28 lg:pb-14">
        <p className="t-cota mb-6 flex items-center gap-3 text-napa">
          <span className="h-px w-8 bg-napa/60" />
          {site.ciudad} · {site.region}
        </p>

        {/* Dos estados: dónde está el agua, y qué hacemos con ella. */}
        <h1 className="t-display t-display-xl max-w-[20ch]">
          <span className="block text-cal">El agua está abajo.</span>
          <span className="block text-napa">Nosotros la subimos.</span>
        </h1>

        <p className="t-cuerpo mt-7 max-w-[54ch] text-lg text-cal-dim sm:text-xl">
          Bombas de pozo, norias, hidropack y equipos de riego. Venta,
          instalación y reparación con taller propio en {site.ciudad}.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl(SALUDO)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-agua"
          >
            <IconoWhatsapp className="h-4 w-4" />
            Escribir por WhatsApp
          </a>
          <a href="#calculadora" className="btn btn-linea">
            Calcular mi bomba
          </a>
        </div>
      </div>

      {/* Franja de cierre del hero: con qué se trabaja, sin adjetivos. */}
      <div className="u-corte relative">
        <div className="u-shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {marcas.map((m) => (
              <li
                key={m.nombre}
                className="t-cota text-[0.65rem] text-cal-dim/80"
              >
                {m.nombre}
              </li>
            ))}
          </ul>
          <p className="t-cota flex items-center gap-2 text-[0.65rem] text-arido/80">
            <span className="h-1 w-1 rounded-full bg-arido" />
            Taller propio · Reparación y venta
          </p>
        </div>
      </div>
    </section>
  );
}
