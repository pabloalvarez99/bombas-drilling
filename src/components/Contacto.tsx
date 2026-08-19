import { Emerger } from "./Emerger";
import { Encabezado, Seccion } from "./Seccion";
import {
  IconoInstagram,
  IconoMail,
  IconoMapa,
  IconoTelefono,
  IconoWhatsapp,
} from "./iconos";
import { site, whatsappUrl } from "@/lib/site";

const SALUDO =
  "Hola, los encontré en su sitio web. Cuéntenme cómo seguimos, por favor.";

const vias = [
  {
    Icono: IconoWhatsapp,
    etiqueta: "WhatsApp",
    valor: site.whatsappLegible,
    href: whatsappUrl(SALUDO),
    nota: "La vía más rápida",
    externo: true,
    destacado: true,
  },
  {
    Icono: IconoTelefono,
    etiqueta: "Teléfono",
    valor: site.telefono,
    href: `tel:${site.telefonoTel}`,
  },
  {
    Icono: IconoMail,
    etiqueta: "Correo",
    valor: site.email,
    href: `mailto:${site.email}`,
  },
  {
    Icono: IconoInstagram,
    etiqueta: "Instagram",
    valor: site.instagramHandle,
    href: site.instagram,
    nota: "Trabajos y equipos",
    externo: true,
  },
];

export function Contacto() {
  return (
    <Seccion id="contacto" className="py-20 sm:py-28">
      <div className="u-shell">
        <Encabezado
          cota="110 m"
          eyebrow="Contacto"
          titulo={
            <>
              Cuéntanos qué pasa con tu agua.
              <br />
              Del resto nos preocupamos nosotros.
            </>
          }
          bajada="Si ya hiciste el cálculo, mándalo por WhatsApp y llegamos preparados. Si no tienes idea por dónde partir, también sirve: para eso está la visita."
        />

        <div className="mt-14 grid gap-px border border-veta/50 bg-veta/50 lg:grid-cols-[1.15fr_1fr]">
          {/* Vías de contacto */}
          <ul className="bg-abismo">
            {vias.map(({ Icono, ...v }, i) => (
              <Emerger
                key={v.etiqueta}
                as="li"
                delay={i * 60}
                className="border-b border-veta/40 last:border-0"
              >
                <a
                  href={v.href}
                  {...(v.externo
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`group flex items-center gap-5 p-6 transition-colors duration-300 sm:gap-6 sm:p-8 ${
                    v.destacado ? "bg-agua/[0.07] hover:bg-agua/[0.13]" : "hover:bg-pozo/60"
                  }`}
                >
                  <Icono
                    className={`h-6 w-6 shrink-0 transition-colors duration-300 ${
                      v.destacado
                        ? "text-napa"
                        : "text-agua group-hover:text-napa"
                    }`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="t-cota block text-[0.6rem] text-cal-dim/70">
                      {v.etiqueta}
                    </span>
                    <span className="t-dato mt-1 block truncate text-lg text-cal sm:text-xl">
                      {v.valor}
                    </span>
                  </span>
                  {v.nota && (
                    <span className="t-cota hidden shrink-0 text-[0.55rem] text-arido/70 sm:block">
                      {v.nota}
                    </span>
                  )}
                </a>
              </Emerger>
            ))}
          </ul>

          {/* Taller */}
          <Emerger className="flex flex-col justify-between gap-10 bg-pozo/70 p-8 sm:p-10">
            <div>
              <p className="t-cota text-cal-dim/70">Taller</p>
              <p className="t-display mt-4 text-2xl leading-tight text-cal sm:text-3xl">
                {site.direccionCorta}
              </p>
              <p className="t-cuerpo mt-2 text-cal-dim">
                Villa El Indio, {site.comuna}
                <br />
                {site.region}, {site.pais}
              </p>

              <p className="t-cuerpo mt-6 max-w-[42ch] text-sm text-cal-dim/80">
                Acá se repara, se prueba y se entrega. Atendemos {site.comuna} y
                Coquimbo; si estás más afuera de la región, escríbenos igual y
                lo vemos.
              </p>
            </div>

            <a
              href={site.mapa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-linea self-start"
            >
              <IconoMapa className="h-4 w-4" />
              Cómo llegar
            </a>
          </Emerger>
        </div>
      </div>
    </Seccion>
  );
}
