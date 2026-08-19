import type { ReactNode } from "react";
import { Emerger } from "./Emerger";

/**
 * Encabezado de sección. La cota de la izquierda no es adorno: es la
 * profundidad a la que esta sección queda dentro del perfil de la página.
 */
export function Encabezado({
  cota,
  eyebrow,
  titulo,
  bajada,
  className = "",
}: {
  cota: string;
  eyebrow: string;
  titulo: ReactNode;
  bajada?: ReactNode;
  className?: string;
}) {
  return (
    <Emerger className={`max-w-3xl ${className}`}>
      <p className="t-cota mb-5 flex items-center gap-3 text-arido">
        <span className="text-cal-dim/50">{cota}</span>
        <span className="h-px w-6 bg-arido/50" />
        {eyebrow}
      </p>
      <h2 className="t-display t-display-lg text-cal">{titulo}</h2>
      {bajada && (
        <p className="t-cuerpo mt-5 max-w-[54ch] text-base text-cal-dim sm:text-lg">
          {bajada}
        </p>
      )}
    </Emerger>
  );
}

export function Seccion({
  id,
  children,
  className = "",
  corte = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  corte?: boolean;
}) {
  return (
    <section
      id={id}
      className={`${corte ? "u-corte" : ""} relative scroll-mt-20 lg:pl-rail ${className}`}
    >
      {children}
    </section>
  );
}
