"use client";

import { useEffect, useState } from "react";
import { Marca } from "./Gota";
import { IconoWhatsapp } from "./iconos";
import { site, whatsappUrl } from "@/lib/site";

const enlaces = [
  { href: "#servicios", texto: "Servicios" },
  { href: "#pozo", texto: "El pozo" },
  { href: "#calculadora", texto: "Calculadora" },
  { href: "#marcas", texto: "Marcas" },
  { href: "#contacto", texto: "Contacto" },
];

const SALUDO =
  "Hola, los encontré en su sitio web. Necesito ayuda con un tema de bombas.";

export function Nav() {
  const [pegada, setPegada] = useState(false);
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    const alScroll = () => setPegada(window.scrollY > 24);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  // Con el menú abierto la página de atrás no debe moverse.
  useEffect(() => {
    document.body.style.overflow = abierta ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierta]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 lg:pl-rail ${
        pegada ? "u-vidrio border-b border-veta/60" : "border-b border-transparent"
      }`}
    >
      <div className="u-shell flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
        <a
          href="#top"
          className="shrink-0"
          aria-label={`${site.nombre}, ir al inicio`}
        >
          <Marca />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {enlaces.map((e) => (
            <a
              key={e.href}
              href={e.href}
              className="t-cota text-cal-dim transition-colors hover:text-napa"
            >
              {e.texto}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl(SALUDO)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-agua h-11 px-4 text-[0.7rem] sm:px-5"
          >
            <IconoWhatsapp className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="sm:hidden">Escribir</span>
          </a>

          <button
            type="button"
            onClick={() => setAbierta((v) => !v)}
            aria-expanded={abierta}
            aria-controls="menu-movil"
            aria-label={abierta ? "Cerrar menú" : "Abrir menú"}
            className="flex h-11 w-11 items-center justify-center border border-cal/25 text-cal transition-colors hover:border-napa hover:text-napa lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-200 ${
                  abierta ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-full bg-current transition-opacity duration-200 ${
                  abierta ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-200 ${
                  abierta ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {abierta && (
        <div
          id="menu-movil"
          className="u-vidrio border-t border-veta/60 lg:hidden"
        >
          <nav className="u-shell flex flex-col py-2" aria-label="Principal">
            {enlaces.map((e) => (
              <a
                key={e.href}
                href={e.href}
                onClick={() => setAbierta(false)}
                className="t-display flex items-baseline justify-between border-b border-veta/40 py-4 text-2xl last:border-0"
              >
                {e.texto}
                <span className="t-cota text-[9px] text-arido/60">
                  {String(enlaces.indexOf(e) + 1).padStart(2, "0")}
                </span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
