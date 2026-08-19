"use client";

import {
  useEffect,
  useRef,
  type ComponentType,
  type ElementType,
  type ReactNode,
} from "react";

/** Props sueltas: el componente es polimórfico y no conoce la etiqueta destino. */
type PropsSueltas = { children?: ReactNode } & Record<string, unknown>;

/**
 * Revelado por scroll. Es la única animación de entrada del sitio: sube y
 * aclara. Un observador por elemento, que se desconecta al primer disparo.
 */
export function Emerger({
  children,
  as = "div",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([ent]) => {
        if (!ent.isIntersecting) return;
        el.classList.add("visible");
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Etiqueta = as as ComponentType<PropsSueltas>;

  return (
    <Etiqueta
      ref={ref}
      data-emerge=""
      className={className}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Etiqueta>
  );
}
