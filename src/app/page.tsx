import { Nav } from "@/components/Nav";
import { RielProfundidad } from "@/components/RielProfundidad";
import { Hero } from "@/components/Hero";
import { Servicios } from "@/components/Servicios";
import { Pozo } from "@/components/Pozo";
import { Calculadora } from "@/components/Calculadora";
import { Proceso } from "@/components/Proceso";
import { Marcas } from "@/components/Marcas";
import { Faq } from "@/components/Faq";
import { Contacto } from "@/components/Contacto";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#servicios"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-napa focus:px-4 focus:py-2 focus:text-abismo"
      >
        Saltar al contenido
      </a>

      <RielProfundidad />
      <Nav />

      <main className="flex-1">
        <Hero />
        <Servicios />
        <Pozo />
        <Calculadora />
        <Proceso />
        <Marcas />
        <Faq />
        <Contacto />
      </main>

      <Footer />
    </>
  );
}
