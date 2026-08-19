import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  // El eje wdth es lo que le da carácter de señalética industrial a los
  // titulares. Sin él, Archivo es una grotesca cualquiera.
  axes: ["wdth"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const titulo = `${site.nombre} — Bombas de pozo en ${site.ciudad}`;
const descripcion =
  "Venta, instalación y reparación de bombas de pozo, norias, hidropack y equipos de riego en La Serena y Coquimbo. Taller propio. KSB, Bestflow, EDR, Hyundai.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bombasdrilling.cl"),
  title: {
    default: titulo,
    template: `%s — ${site.nombre}`,
  },
  description: descripcion,
  applicationName: site.nombre,
  keywords: [
    "bombas de pozo",
    "bombas de agua La Serena",
    "bomba sumergible",
    "hidropack",
    "noria",
    "equipos de riego",
    "reparación de bombas",
    "Coquimbo",
    "La Serena",
  ],
  authors: [{ name: site.nombre }],
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: site.nombre,
    title: titulo,
    description: descripcion,
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descripcion,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#04121c",
  colorScheme: "dark",
};

/** Ficha de negocio local para buscadores. Sólo datos confirmados. */
const negocioJsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: site.nombre,
  description: site.descripcion,
  image: "https://bombasdrilling.cl/opengraph-image",
  telephone: site.telefono,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.direccion,
    addressLocality: site.comuna,
    addressRegion: "Coquimbo",
    postalCode: site.codigoPostal,
    addressCountry: "CL",
  },
  areaServed: [
    { "@type": "City", name: "La Serena" },
    { "@type": "City", name: "Coquimbo" },
  ],
  sameAs: [site.instagram],
  knowsLanguage: "es-CL",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-CL"
      className={`${archivo.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-abismo text-cal">
        <script
          type="application/ld+json"
          // Datos estructurados propios, no contenido de terceros.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(negocioJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
