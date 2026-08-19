import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.nombre} — Bombas de pozo en ${site.ciudad}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Tarjeta para compartir. Sin fuentes externas: `ImageResponse` no puede
 * resolver `next/font`, así que se usa la pila del sistema y el peso hace el
 * trabajo que en el sitio hace el eje wdth de Archivo.
 */
export default function Imagen() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(120% 100% at 20% -10%, #12557f 0%, #08202f 45%, #04121c 100%)",
          padding: 68,
          fontFamily: "Helvetica, Arial, sans-serif",
          color: "#EDF3F6",
        }}
      >
        {/* Cota superior */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="44" height="55" viewBox="0 0 24 30">
            <path
              d="M12 0.6c0 0 9.4 11.2 9.4 17.4A9.4 9.4 0 0 1 2.6 18C2.6 11.8 12 0.6 12 0.6Z"
              fill="#1B7FC4"
            />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 1 }}>
              BOMBAS
            </span>
            <span
              style={{
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 1,
                color: "#1B7FC4",
              }}
            >
              DRILLING
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>El agua está abajo.</span>
            <span style={{ color: "#5FD3E8" }}>Nosotros la subimos.</span>
          </div>
          {/* Satori exige un único hijo o display:flex — va como string armado. */}
          <div
            style={{
              marginTop: 26,
              fontSize: 28,
              color: "#8BA7B6",
              maxWidth: 900,
            }}
          >
            {`Bombas de pozo, norias, hidropack y riego. Venta, instalación y reparación en ${site.ciudad}.`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #14405A",
            paddingTop: 24,
            fontSize: 21,
            letterSpacing: 2,
            color: "#C89B6A",
          }}
        >
          <span>{site.direccionCorta.toUpperCase()}</span>
          <span style={{ color: "#8BA7B6" }}>{site.whatsappLegible}</span>
        </div>
      </div>
    ),
    size,
  );
}
