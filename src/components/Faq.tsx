import { Emerger } from "./Emerger";
import { Encabezado, Seccion } from "./Seccion";
import { faq } from "@/lib/site";

export function Faq() {
  return (
    <Seccion className="py-20 sm:py-28">
      <div className="u-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Encabezado
          cota="92 m"
          eyebrow="Preguntas"
          titulo="Lo que nos preguntan todas las semanas."
          className="lg:sticky lg:top-28 lg:self-start"
        />

        <div className="border-t border-veta/50">
          {faq.map((f, i) => (
            <Emerger key={f.p} as="div" delay={i * 50}>
              <details className="group border-b border-veta/50">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="t-display text-lg leading-snug text-cal transition-colors group-hover:text-napa sm:text-xl">
                    {f.p}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="relative mt-1.5 h-3.5 w-3.5 shrink-0 text-arido"
                  >
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="t-cuerpo max-w-[62ch] pb-7 pr-8 text-[0.95rem] text-cal-dim">
                  {f.r}
                </p>
              </details>
            </Emerger>
          ))}
        </div>
      </div>
    </Seccion>
  );
}
