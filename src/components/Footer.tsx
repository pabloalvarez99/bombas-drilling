import { Marca } from "./Gota";
import { IconoInstagram, IconoWhatsapp } from "./iconos";
import { site, whatsappUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="u-corte relative lg:pl-rail">
      <div className="u-shell flex flex-col gap-10 py-14">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <Marca />
            <p className="t-cuerpo mt-4 max-w-[38ch] text-sm text-cal-dim">
              {site.descripcion}
            </p>
          </div>

          <div className="flex gap-2">
            <a
              href={whatsappUrl("Hola, los encontré en su sitio web.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribir por WhatsApp"
              className="flex h-11 w-11 items-center justify-center border border-cal/20 text-cal-dim transition-colors hover:border-napa hover:text-napa"
            >
              <IconoWhatsapp className="h-4 w-4" />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${site.instagramHandle}`}
              className="flex h-11 w-11 items-center justify-center border border-cal/20 text-cal-dim transition-colors hover:border-napa hover:text-napa"
            >
              <IconoInstagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <dl className="grid gap-x-8 gap-y-6 border-t border-veta/50 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Taller", v: `${site.direccionCorta}, Villa El Indio` },
            { t: "Ciudad", v: `${site.comuna}, ${site.region}` },
            { t: "WhatsApp", v: site.whatsappLegible },
            { t: "Correo", v: site.email },
          ].map((d) => (
            <div key={d.t}>
              <dt className="t-cota text-[0.6rem] text-arido/70">{d.t}</dt>
              <dd className="t-cuerpo mt-1.5 text-sm text-cal-dim">{d.v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-veta/50 pt-8">
          <p className="t-cota text-[0.6rem] text-cal-dim/50">
            © {new Date().getFullYear()} {site.nombre} · {site.comuna}, Chile
          </p>
          <p className="t-cota text-[0.6rem] text-cal-dim/40">
            Bombas de superficie · Norias · Piscinas · Riego · Válvulas ·
            Hidropack · Fierro fundido
          </p>
        </div>
      </div>
    </footer>
  );
}
