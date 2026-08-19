"use client";

import { useEffect, useRef } from "react";
import { estratos, PROFUNDIDAD_TOTAL } from "@/lib/site";

/** Escala de la cinta: píxeles por metro de pozo. */
const PX_POR_METRO = 30;
const ALTO_CINTA = PROFUNDIDAD_TOTAL * PX_POR_METRO;
/** Altura de la línea de lectura dentro del riel. */
const REFERENCIA = 0.34;

/**
 * Riel de profundidad.
 *
 * El negocio de Bombas Drilling es una distancia vertical: el agua está a
 * tantos metros y hay que subirla. La página se lee como el perfil de un pozo
 * y el riel es su cota. La cinta se dibuja una sola vez; en scroll sólo cambia
 * un `transform` y un nodo de texto, así que no hay re-render de React por
 * frame.
 */
export function RielProfundidad() {
  const cintaRef = useRef<HTMLDivElement>(null);
  const lecturaRef = useRef<HTMLSpanElement>(null);
  const cajaRef = useRef<HTMLDivElement>(null);
  const hiloRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cinta = cintaRef.current;
    const lectura = lecturaRef.current;
    const caja = cajaRef.current;
    const hilo = hiloRef.current;
    if (!lectura || !hilo) return;

    let pedido = 0;

    const pintar = () => {
      pedido = 0;
      const recorrido =
        document.documentElement.scrollHeight - window.innerHeight;
      const avance =
        recorrido > 0 ? Math.min(1, Math.max(0, window.scrollY / recorrido)) : 0;
      const metros = avance * PROFUNDIDAD_TOTAL;

      if (cinta && caja) {
        const y = caja.clientHeight * REFERENCIA - metros * PX_POR_METRO;
        cinta.style.transform = `translate3d(0, ${y}px, 0)`;
      }
      hilo.style.transform = `scaleY(${avance})`;
      lectura.textContent = metros.toFixed(1);
    };

    const alScroll = () => {
      if (pedido) return;
      pedido = requestAnimationFrame(pintar);
    };

    pintar();
    window.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", alScroll);
      window.removeEventListener("resize", alScroll);
      if (pedido) cancelAnimationFrame(pedido);
    };
  }, []);

  const marcas = [];
  for (let m = 0; m <= PROFUNDIDAD_TOTAL; m++) {
    const mayor = m % 5 === 0;
    marcas.push(
      <div
        key={m}
        className="absolute right-0 flex -translate-y-1/2 items-center justify-end gap-1.5"
        style={{ top: m * PX_POR_METRO }}
      >
        {mayor && m > 0 && (
          <span className="t-dato text-[9px] leading-none text-cal-dim/50">
            {m}
          </span>
        )}
        <span
          className={mayor ? "bg-arido/55" : "bg-veta"}
          style={{ height: 1, width: mayor ? 11 : 5 }}
        />
      </div>,
    );
  }

  return (
    <>
      {/* Riel completo — sólo hay espacio real en pantallas anchas. */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-0 z-40 hidden w-rail bg-gradient-to-r from-abismo via-abismo/92 to-abismo/70 lg:block"
      >
        <span className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-veta to-transparent" />

        <div
          ref={cajaRef}
          className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)]"
        >
          <div
            ref={cintaRef}
            className="absolute right-0 w-full will-change-transform"
            style={{ height: ALTO_CINTA }}
          >
            {marcas}

            {/* Los estratos van en la banda izquierda, lejos de las cotas. */}
            {estratos.map((e) => (
              <span
                key={e.m}
                className={`t-cota absolute left-1.5 whitespace-nowrap text-[8px] tracking-[0.2em] ${
                  e.nivel
                    ? "text-napa"
                    : e.equipo
                      ? "text-agua"
                      : "text-arido/55"
                }`}
                style={{
                  top: e.m * PX_POR_METRO,
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg) translateY(-50%)",
                  transformOrigin: "center",
                }}
              >
                {e.label}
              </span>
            ))}
          </div>
        </div>

        {/* Lectura: el número que el riel está midiendo en este momento. */}
        <div
          className="absolute inset-x-0 flex flex-col items-center"
          style={{ top: `${REFERENCIA * 100}%` }}
        >
          <span className="h-px w-full bg-napa/70" />
          <span className="t-dato mt-1 bg-abismo px-1 text-[13px] font-semibold leading-none text-napa">
            <span ref={lecturaRef}>0.0</span>
            <span className="ml-0.5 text-[8px] text-cal-dim/70">m</span>
          </span>
        </div>
      </aside>

      {/* En móvil el riel se reduce a su hilo: el avance sigue siendo profundidad. */}
      <span
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-0 z-40 w-px origin-top bg-gradient-to-b from-napa via-agua to-arido lg:hidden"
        ref={hiloRef}
        style={{ transform: "scaleY(0)" }}
      />
    </>
  );
}
