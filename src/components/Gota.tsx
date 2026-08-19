/** Marca de la empresa: la gota. Redibujada como vector para que escale. */
export function Gota({
  className = "",
  plana = false,
}: {
  className?: string;
  plana?: boolean;
}) {
  const id = plana ? undefined : "gota-grad";
  return (
    <svg
      viewBox="0 0 24 30"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {!plana && (
        <defs>
          <linearGradient id={id} x1="6" y1="2" x2="19" y2="28">
            <stop stopColor="#5FD3E8" />
            <stop offset="0.45" stopColor="#1B7FC4" />
            <stop offset="1" stopColor="#0E4E7C" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M12 0.6c0 0 9.4 11.2 9.4 17.4A9.4 9.4 0 0 1 2.6 18C2.6 11.8 12 0.6 12 0.6Z"
        fill={plana ? "currentColor" : `url(#${id})`}
      />
      {!plana && (
        <path
          d="M8.1 20.4a4.6 4.6 0 0 0 3.1 4.3"
          stroke="#BDEEF8"
          strokeOpacity="0.75"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

/** Lockup completo para la barra y el pie. */
export function Marca({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Gota className="h-7 w-auto shrink-0" />
      <span className="leading-[0.86]">
        <span className="t-display block text-[0.95rem] tracking-[0.02em]">
          BOMBAS
        </span>
        <span className="t-display block text-[0.95rem] tracking-[0.02em] text-agua">
          DRILLING
        </span>
      </span>
    </span>
  );
}
