"use client";

import { useMemo, useState, useId } from "react";
import { Encabezado, Seccion } from "./Seccion";
import { IconoWhatsapp } from "./iconos";
import { DIAMETROS, calcular } from "@/lib/calculo";
import { whatsappUrl } from "@/lib/site";

type Campo = {
  clave: keyof typeof INICIAL;
  etiqueta: string;
  unidad: string;
  ayuda: string;
  min: number;
  max: number;
  paso: number;
};

const INICIAL = {
  nivelDinamico: 40,
  alturaImpulsion: 8,
  largoCanieria: 60,
  caudal: 40,
  presionResidual: 15,
};

const CAMPOS: Campo[] = [
  {
    clave: "nivelDinamico",
    etiqueta: "Nivel dinámico",
    unidad: "m",
    ayuda: "A qué profundidad queda el agua con la bomba funcionando.",
    min: 0,
    max: 250,
    paso: 1,
  },
  {
    clave: "alturaImpulsion",
    etiqueta: "Altura de impulsión",
    unidad: "m",
    ayuda: "Desde la boca del pozo hasta el estanque o el punto más alto.",
    min: 0,
    max: 120,
    paso: 1,
  },
  {
    clave: "largoCanieria",
    etiqueta: "Largo de cañería",
    unidad: "m",
    ayuda: "Recorrido total de la línea, incluyendo el tramo vertical.",
    min: 1,
    max: 2000,
    paso: 5,
  },
  {
    clave: "caudal",
    etiqueta: "Caudal necesario",
    unidad: "L/min",
    ayuda: "Una casa parte en 30–50. Riego depende de la superficie.",
    min: 1,
    max: 2000,
    paso: 5,
  },
  {
    clave: "presionResidual",
    etiqueta: "Presión de trabajo",
    unidad: "mca",
    ayuda: "Presión que quieres que llegue. 15 mca ≈ 1,5 bar, lo normal en casa.",
    min: 0,
    max: 80,
    paso: 1,
  },
];

const nf = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 1 });

export function Calculadora() {
  const idBase = useId();
  const [valores, setValores] = useState(INICIAL);
  const [diametro, setDiametro] = useState<number>(DIAMETROS[1].interior);

  const r = useMemo(
    () => calcular({ ...valores, diametroInterior: diametro }),
    [valores, diametro],
  );

  const nombreDiametro =
    DIAMETROS.find((d) => d.interior === diametro)?.etiqueta ?? "";

  const mensaje = [
    "Hola, hice el cálculo en su sitio web y me da esto:",
    "",
    `• Nivel dinámico: ${valores.nivelDinamico} m`,
    `• Altura de impulsión: ${valores.alturaImpulsion} m`,
    `• Cañería: ${valores.largoCanieria} m de ${nombreDiametro}`,
    `• Caudal: ${valores.caudal} L/min`,
    `• Presión de trabajo: ${valores.presionResidual} mca`,
    "",
    `→ Altura manométrica total: ${nf.format(r.hmt)} m`,
    `→ Potencia estimada: ${nf.format(r.hpSugerido)} HP`,
    "",
    "¿Me pueden confirmar el equipo y cotizar?",
  ].join("\n");

  const filas = [
    { t: "Nivel dinámico", v: r.nivelDinamico },
    { t: "Altura de impulsión", v: r.alturaImpulsion },
    { t: "Pérdidas por roce", v: r.perdidas, nota: "incluye accesorios" },
    { t: "Presión de trabajo", v: r.presionResidual },
  ];

  return (
    <Seccion id="calculadora" className="py-20 sm:py-28">
      <div className="u-shell">
        <Encabezado
          cota="48 m"
          eyebrow="Calculadora"
          titulo="¿Cuánta bomba necesitas?"
          bajada="Es la misma cuenta que hacemos en terreno. Mueve los números y llévate el resultado por WhatsApp: llegamos a la visita sabiendo de qué se trata."
        />

        <div className="mt-14 grid gap-px border border-veta/50 bg-veta/50 lg:grid-cols-[1.05fr_1fr]">
          {/* --- Entradas --- */}
          <div className="bg-abismo p-7 sm:p-9">
            <p className="t-cota mb-7 text-cal-dim/70">Datos del pozo</p>

            <div className="space-y-6">
              {CAMPOS.map((c) => {
                const id = `${idBase}-${c.clave}`;
                return (
                  <div key={c.clave}>
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor={id}
                        className="t-cuerpo text-sm font-medium text-cal"
                      >
                        {c.etiqueta}
                      </label>
                      <span className="t-cota text-[0.6rem] text-arido/70">
                        {c.unidad}
                      </span>
                    </div>

                    <div className="relative mt-2">
                      <input
                        id={id}
                        type="number"
                        className="campo"
                        inputMode="numeric"
                        min={c.min}
                        max={c.max}
                        step={c.paso}
                        value={valores[c.clave]}
                        onChange={(ev) => {
                          const n = Number(ev.target.value);
                          setValores((v) => ({
                            ...v,
                            [c.clave]: Number.isFinite(n)
                              ? Math.min(c.max, Math.max(c.min, n))
                              : c.min,
                          }));
                        }}
                        aria-describedby={`${id}-ayuda`}
                      />
                      <span
                        aria-hidden="true"
                        className="t-dato pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-cal-dim/60"
                      >
                        {c.unidad}
                      </span>
                    </div>

                    <p
                      id={`${id}-ayuda`}
                      className="t-cuerpo mt-1.5 text-xs text-cal-dim/70"
                    >
                      {c.ayuda}
                    </p>
                  </div>
                );
              })}

              <fieldset>
                <legend className="t-cuerpo text-sm font-medium text-cal">
                  Diámetro de cañería
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {DIAMETROS.map((d) => {
                    const activo = d.interior === diametro;
                    return (
                      <button
                        key={d.etiqueta}
                        type="button"
                        onClick={() => setDiametro(d.interior)}
                        aria-pressed={activo}
                        className={`t-dato min-w-14 border px-3 py-2 text-sm transition-colors ${
                          activo
                            ? "border-napa bg-napa/15 text-napa"
                            : "border-veta text-cal-dim hover:border-agua hover:text-cal"
                        }`}
                      >
                        {d.etiqueta}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </div>

          {/* --- Resultado --- */}
          <div className="flex flex-col bg-pozo/70 p-7 sm:p-9">
            <p className="t-cota mb-7 text-cal-dim/70">Resultado</p>

            {/* Planilla: cada término que compone la altura total. */}
            <dl className="border-t border-veta/60">
              {filas.map((f) => (
                <div
                  key={f.t}
                  className="flex items-baseline justify-between gap-4 border-b border-veta/40 py-3"
                >
                  <dt className="t-cuerpo text-sm text-cal-dim">
                    {f.t}
                    {f.nota && (
                      <span className="t-cota ml-2 text-[0.55rem] text-arido/60">
                        {f.nota}
                      </span>
                    )}
                  </dt>
                  <dd className="t-dato shrink-0 text-base text-cal">
                    {nf.format(f.v)}
                    <span className="ml-1 text-xs text-cal-dim/60">m</span>
                  </dd>
                </div>
              ))}
            </dl>

            {/* Número protagonista: es el que define la bomba. */}
            <div className="mt-8">
              <p className="t-cota text-napa">Altura manométrica total</p>
              {/* A este tamaño el paso fijo de la mono abre un hueco alrededor
                  de la coma decimal; se compensa cerrando el tracking. */}
              <p className="t-dato mt-1 text-[clamp(3rem,9vw,4.75rem)] font-semibold leading-none tracking-[-0.055em] text-napa">
                {nf.format(r.hmt)}
                <span className="ml-2 text-xl font-normal text-cal-dim">m</span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-10 gap-y-5 border-t border-veta/60 pt-6">
              <div>
                <p className="t-cota text-cal-dim/70">Potencia estimada</p>
                <p className="t-dato mt-1 text-2xl text-cal">
                  {nf.format(r.hpSugerido)}
                  <span className="ml-1 text-sm text-cal-dim/70">HP</span>
                </p>
              </div>
              <div>
                <p className="t-cota text-cal-dim/70">Velocidad en cañería</p>
                <p className="t-dato mt-1 text-2xl text-cal">
                  {nf.format(r.velocidad)}
                  <span className="ml-1 text-sm text-cal-dim/70">m/s</span>
                </p>
              </div>
            </div>

            {r.avisoVelocidad && (
              <p className="t-cuerpo mt-5 border-l-2 border-arido pl-4 text-sm text-arido">
                {r.avisoVelocidad}
              </p>
            )}

            <div className="mt-auto pt-8">
              <a
                href={whatsappUrl(mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-agua w-full"
              >
                <IconoWhatsapp className="h-4 w-4" />
                Mandar este cálculo
              </a>
              <p className="t-cuerpo mt-4 text-xs leading-relaxed text-cal-dim/70">
                Estimación preliminar, con Hazen-Williams para polietileno y un
                15% de recargo por accesorios. La bomba definitiva se elige
                contra la curva del fabricante y midiendo el pozo — este número
                sirve para partir la conversación, no para cerrarla.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Seccion>
  );
}
