/**
 * Datos del negocio. Fuente: tarjeta de presentación y perfil de Instagram
 * @bombas_drilling. Nada acá es inventado — si un dato no está confirmado,
 * no está en este archivo.
 */

export const site = {
  nombre: "Bombas Drilling",
  bajada: "Bombas de pozo",
  descripcion: "Empresa dedicada a dar solución a necesidades hidráulicas.",
  ciudad: "La Serena",
  region: "Región de Coquimbo",
  direccion: "Avenida Gabriel González Videla 4424, Villa El Indio",
  direccionCorta: "Av. Gabriel González Videla 4424",
  comuna: "La Serena",
  codigoPostal: "1700000",
  pais: "Chile",
  email: "bombasdrilling@gmail.com",
  instagram: "https://www.instagram.com/bombas_drilling/",
  instagramHandle: "@bombas_drilling",
  /** Número de WhatsApp en formato E.164 sin signos, para wa.me */
  whatsapp: "56984330670",
  whatsappLegible: "+56 9 8433 0670",
  telefono: "+56 2 2793 5784",
  telefonoTel: "+56227935784",
  mapa:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Avenida Gabriel Gonzalez Videla 4424, La Serena, Chile",
    ),
} as const;

/** Arma un enlace de WhatsApp con el mensaje ya redactado. */
export function whatsappUrl(mensaje: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const servicios = [
  {
    id: "pozo",
    titulo: "Bombas de pozo profundo",
    unidad: "sumergibles 4\"",
    texto:
      "Sumergibles para pozo entubado. Elegimos la bomba por la profundidad del nivel dinámico y el caudal que necesitas, no por catálogo.",
  },
  {
    id: "superficie",
    titulo: "Bombas de superficie",
    unidad: "centrífugas · periféricas",
    texto:
      "Para napa somera, trasvasije y presión domiciliaria. Centrífugas, periféricas y autocebantes.",
  },
  {
    id: "norias",
    titulo: "Norias",
    unidad: "pozo excavado",
    texto:
      "Instalación y recambio en norias. Cuando el nivel baja, cambia el punto de aspiración: hay que rehacer el cálculo.",
  },
  {
    id: "hidropack",
    titulo: "Hidropack y estanques",
    unidad: "presión constante",
    texto:
      "Equipos de presión con estanque hidroneumático. Presión pareja en la casa y menos partidas del motor.",
  },
  {
    id: "riego",
    titulo: "Equipos de riego",
    unidad: "m³/h",
    texto:
      "Riego para parcela, parronal y huerto. Dimensionamos por caudal y por la altura real hasta el último gotero.",
  },
  {
    id: "piscinas",
    titulo: "Piscinas",
    unidad: "recirculación",
    texto:
      "Bombas de recirculación y filtrado. Recambio de equipo y armado de la línea completa.",
  },
  {
    id: "valvulas",
    titulo: "Válvulas y fierro fundido",
    unidad: "cañería · fitting",
    texto:
      "Válvulas, fitting, fierro fundido y cañería de polietileno. La bomba correcta con la línea mal armada igual falla.",
  },
  {
    id: "taller",
    titulo: "Reparación en taller",
    unidad: "servicio propio",
    texto:
      "Desarme, rodamientos, sello mecánico, impulsores y motor. Reparamos lo que vendemos y también lo que no.",
    destacado: true,
  },
] as const;

/** Marcas vistas en el taller y en las publicaciones del negocio. */
export const marcas = [
  { nombre: "KSB", nota: "Alemana" },
  { nombre: "Bestflow", nota: "Sumergibles" },
  { nombre: "EDR", nota: "Periféricas" },
  { nombre: "Hyundai", nota: "Superficie" },
  { nombre: "Flowmak", nota: "Generadores" },
] as const;

export const proceso = [
  {
    n: "01",
    titulo: "Visita y diagnóstico",
    texto:
      "Vamos a ver el pozo. Medimos nivel estático, nivel dinámico y el recorrido real de la cañería.",
  },
  {
    n: "02",
    titulo: "Cálculo",
    texto:
      "Con esos metros sale la altura manométrica total y el caudal. Recién ahí se elige la bomba y los HP.",
  },
  {
    n: "03",
    titulo: "Instalación",
    texto:
      "Columna, cable, tablero, válvulas y estanque. Se prueba con agua corriendo antes de irnos.",
  },
  {
    n: "04",
    titulo: "Mantención",
    texto:
      "Revisión del equipo y del estanque hidroneumático. Un sello a tiempo cuesta menos que un motor.",
  },
] as const;

export const faq = [
  {
    p: "¿Cuánto cuesta instalar una bomba?",
    r: "Depende de tres cosas: a qué profundidad está el agua cuando la bomba trabaja, cuánto caudal necesitas y a qué altura hay que subirla. Sin esos tres datos, cualquier precio es un número inventado. Por eso partimos con una visita.",
  },
  {
    p: "¿Qué bomba necesito para mi pozo?",
    r: "No lo define la profundidad del pozo sino el nivel dinámico: dónde queda el agua mientras la bomba está funcionando. Puedes estimarlo con la calculadora de esta página y nosotros lo confirmamos en terreno.",
  },
  {
    p: "¿Reparan o solamente venden?",
    r: "Las dos. Tenemos taller propio: desarmamos el equipo, cambiamos rodamientos, sello mecánico e impulsores, y se prueba antes de entregarlo. También reparamos equipos que no compraste con nosotros.",
  },
  {
    p: "¿Trabajan con norias?",
    r: "Sí. Noria, pozo entubado y napa somera. En noria lo más común es que el nivel haya bajado y la bomba ya no alcance a aspirar; ahí se cambia el punto de aspiración o se pasa a sumergible.",
  },
  {
    p: "¿Por qué se me corta la presión en la casa?",
    r: "Casi siempre es el estanque hidroneumático: pierde la precarga de aire y la bomba parte y para a cada rato. Se revisa la membrana y la precarga. Si el motor ya venía partiendo así hace meses, conviene revisarlo también.",
  },
  {
    p: "¿Hasta dónde van?",
    r: "El taller está en Avenida Gabriel González Videla 4424, Villa El Indio, La Serena. Atendemos La Serena y Coquimbo. Para trabajos más afuera de la región, escríbenos y lo vemos.",
  },
] as const;

/** Estratos del riel de profundidad. `m` = metros a los que aparece la marca. */
export const estratos: {
  m: number;
  label: string;
  /** Cota de agua: se pinta en cian. */
  nivel?: boolean;
  /** Equipo instalado: se pinta en azul. */
  equipo?: boolean;
}[] = [
  { m: 0, label: "Superficie" },
  { m: 6, label: "Suelo · relleno" },
  { m: 14, label: "Grava" },
  { m: 22, label: "Nivel estático", nivel: true },
  { m: 34, label: "Arcilla" },
  { m: 48, label: "Nivel dinámico", nivel: true },
  { m: 62, label: "Roca fracturada" },
  { m: 78, label: "Bomba sumergible", equipo: true },
  { m: 92, label: "Rejilla" },
  { m: 110, label: "Fondo del pozo" },
];

/** Profundidad total que representa el largo de la página, en metros. */
export const PROFUNDIDAD_TOTAL = 120;
