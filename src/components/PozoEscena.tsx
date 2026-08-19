"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* --------------------------------------------------------------------------
   Escala del mundo. El pozo real de referencia tiene 120 m; acá se comprime a
   44 unidades para que la cámara no tenga que viajar una distancia absurda.
--------------------------------------------------------------------------- */
const K = 0.3667;
/** Metros de pozo → altura en el mundo 3D. */
const Y = (m: number) => -m * K;

const NIVEL_ESTATICO = 22;
const NIVEL_DINAMICO = 48;
const BOMBA = 78;
const REJILLA = 92;
const FONDO = 112;

const R_POZO = 1.15;

/* Geometría del corte.
   La cara del terreno y la del entubado están en el MISMO plano (z = 0). Eso
   es lo que hace que la escena se lea como un perfil de pozo y no como un tubo
   flotando delante de una pared: el terreno tiene el hueco justo del sondaje,
   y la mitad delantera de los dos está cortada por igual. */
/** Semi-ancho del hueco del terreno: calza exacto con el entubado. */
const CORTE = 1.15;
/** Semi-ancho del terreno. */
const TERRENO_X = 17;
/** z de la cara del corte. */
const FRENTE = 0;
/** z del fondo del bloque de terreno. */
const ZFONDO = -11;

/** Estratos del terreno, de la superficie hacia abajo. */
const CAPAS: { desde: number; hasta: number; color: string }[] = [
  { desde: 0, hasta: 6, color: "#6a5133" },
  { desde: 6, hasta: 14, color: "#57432c" },
  { desde: 14, hasta: 34, color: "#463825" },
  { desde: 34, hasta: 48, color: "#382e21" },
  { desde: 48, hasta: 62, color: "#2f2822" },
  { desde: 62, hasta: 92, color: "#262622" },
  { desde: 92, hasta: 120, color: "#1c2024" },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function suave(t: number) {
  return t * t * (3 - 2 * t);
}
/** Misma tierra, en sombra: las paredes del corte no reciben el sol. */
function oscuro(hex: string, k: number) {
  return "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
}

/* --- Terreno en corte ---------------------------------------------------- */

function Terreno() {
  const anchoLado = TERRENO_X - CORTE;
  const centroLado = CORTE + anchoLado / 2;
  const prof = FRENTE - ZFONDO;
  const zCentro = (FRENTE + ZFONDO) / 2;

  return (
    <group>
      {CAPAS.map((c) => {
        const alto = (c.hasta - c.desde) * K;
        const centro = Y((c.desde + c.hasta) / 2);
        return (
          <group key={c.desde}>
            {/* Los dos bloques de terreno, uno a cada lado de la excavación. */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * centroLado, centro, zCentro]}>
                <boxGeometry args={[anchoLado, alto, prof]} />
                <meshStandardMaterial
                  color={c.color}
                  roughness={0.98}
                  metalness={0}
                />
              </mesh>
            ))}

            {/* Relleno detrás del sondaje: cierra el hueco, en sombra. */}
            <mesh position={[0, centro, -1.35 + (ZFONDO + 1.35) / 2]}>
              <boxGeometry args={[CORTE * 2, alto, Math.abs(ZFONDO) - 1.35]} />
              <meshStandardMaterial
                color={oscuro(c.color, 0.42)}
                roughness={1}
                metalness={0}
              />
            </mesh>

            {/* Hilos de separación sobre la cara del corte: son lo que hace
                legible el perfil. */}
            {[-1, 1].map((s) => (
              <mesh
                key={`h${s}`}
                position={[s * centroLado, Y(c.desde), FRENTE + 0.015]}
              >
                <boxGeometry args={[anchoLado, 0.05, 0.02]} />
                <meshBasicMaterial color="#100d09" />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

/* --- Entubado, agua y columna -------------------------------------------- */

function Sondaje() {
  return (
    <group>
      {/* Entubado: media caña, vista por dentro. */}
      <mesh position={[0, Y(FONDO / 2), 0]}>
        <cylinderGeometry
          args={[R_POZO, R_POZO, FONDO * K, 40, 1, true, Math.PI / 2, Math.PI]}
        />
        {/* Emisivo a propósito: adentro de un pozo no llega luz, y sin esto el
            entubado —que es el sujeto— desaparece contra la tierra. */}
        <meshStandardMaterial
          color="#8a9aa4"
          emissive="#2d4c5c"
          emissiveIntensity={0.9}
          roughness={0.5}
          metalness={0.5}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Los dos cantos del entubado sobre el plano de corte. Es la línea que
          dibuja un perfil de pozo en papel, y acá hace lo mismo. */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * R_POZO, Y(FONDO / 2), 0.02]}>
          <boxGeometry args={[0.05, FONDO * K, 0.02]} />
          <meshBasicMaterial color="#b6c7d0" />
        </mesh>
      ))}

      {/* Rejilla: el tramo ranurado por donde entra el agua. */}
      {Array.from({ length: 26 }, (_, i) => {
        const m = REJILLA + (i / 25) * (FONDO - REJILLA);
        return (
          <mesh key={i} position={[0, Y(m), -0.5]}>
            <boxGeometry args={[2.1, 0.05, 0.02]} />
            <meshBasicMaterial color="#0d161c" />
          </mesh>
        );
      })}

      {/* Columna de agua. En un corte el agua se dibuja como superficie llena,
          no como un tubo transparente: si no, no se ve dónde está, que es
          justamente lo único que hay que ver. */}
      <mesh position={[0, (Y(NIVEL_ESTATICO) + Y(FONDO)) / 2, -0.62]}>
        <boxGeometry
          args={[
            (R_POZO - 0.05) * 2,
            (FONDO - NIVEL_ESTATICO) * K,
            0.02,
          ]}
        />
        <meshStandardMaterial
          color="#1b7fc4"
          emissive="#1268a6"
          emissiveIntensity={1.2}
          transparent
          opacity={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Nivel estático: la cota en reposo. */}
      <mesh position={[0, Y(NIVEL_ESTATICO), -0.55]}>
        <boxGeometry args={[3.0, 0.05, 0.02]} />
        <meshBasicMaterial color="#7fc4d6" />
      </mesh>

      {/* Nivel dinámico: la cota que de verdad manda en el cálculo, y por eso
          es la única línea doble de la escena. */}
      <mesh position={[0, Y(NIVEL_DINAMICO), -0.5]}>
        <boxGeometry args={[3.7, 0.06, 0.02]} />
        <meshBasicMaterial color="#5fd3e8" />
      </mesh>
      <mesh position={[0, Y(NIVEL_DINAMICO) - 0.16, -0.5]}>
        <boxGeometry args={[3.7, 0.03, 0.02]} />
        <meshBasicMaterial color="#5fd3e8" />
      </mesh>

      {/* Columna de impulsión, desde la boca hasta la bomba. */}
      <mesh position={[0.34, (Y(0.5) + Y(BOMBA)) / 2, -0.3]}>
        <cylinderGeometry args={[0.14, 0.14, (BOMBA - 0.5) * K, 14]} />
        <meshStandardMaterial color="#8d99a1" roughness={0.4} metalness={0.8} />
      </mesh>

      {/* Cable eléctrico amarrado a la columna. */}
      <mesh position={[0.02, (Y(0.5) + Y(BOMBA)) / 2, -0.34]}>
        <cylinderGeometry args={[0.05, 0.05, (BOMBA - 0.5) * K, 8]} />
        <meshStandardMaterial color="#171b1d" roughness={0.85} />
      </mesh>
    </group>
  );
}

/* --- Bomba sumergible ---------------------------------------------------- */

function BombaSumergible() {
  const yTop = Y(BOMBA);
  return (
    <group position={[0.34, yTop, -0.3]}>
      {/* Descarga */}
      <mesh position={[0, -0.18, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.36, 20]} />
        <meshStandardMaterial color="#b9c4ca" roughness={0.3} metalness={0.9} />
      </mesh>

      {/* Cuerpo hidráulico: los pisos son las etapas, y son lo que se cambia. */}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[0, -0.52 - i * 0.2, 0]}>
          <cylinderGeometry args={[0.29, 0.29, 0.17, 22]} />
          <meshStandardMaterial
            color="#9fabb3"
            roughness={0.32}
            metalness={0.88}
          />
        </mesh>
      ))}

      {/* Filtro de aspiración */}
      <mesh position={[0, -2.28, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.3, 22]} />
        <meshStandardMaterial
          color="#5d6a72"
          roughness={0.65}
          metalness={0.5}
        />
      </mesh>

      {/* Motor */}
      <mesh position={[0, -2.95, 0]}>
        <cylinderGeometry args={[0.27, 0.27, 1.05, 22]} />
        <meshStandardMaterial
          color="#2f3a41"
          roughness={0.45}
          metalness={0.75}
        />
      </mesh>
      <mesh position={[0, -3.55, 0]}>
        <cylinderGeometry args={[0.2, 0.14, 0.2, 16]} />
        <meshStandardMaterial color="#232c31" roughness={0.6} metalness={0.6} />
      </mesh>

      {/* Luz de trabajo: sin esto la bomba se pierde en el fondo. */}
      <pointLight
        position={[0.6, -1.4, 1.2]}
        intensity={9}
        distance={7}
        color="#8fe3f5"
      />
    </group>
  );
}

/* --- Instalación de superficie ------------------------------------------- */

function Superficie() {
  return (
    <group>
      {/* Radier, a ambos lados de la boca. */}
      {[-1, 1].map((s) => (
        <mesh
          key={s}
          position={[s * (CORTE + (TERRENO_X - CORTE) / 2), 0.08, -3.3]}
        >
          <boxGeometry args={[TERRENO_X - CORTE, 0.16, 6.6]} />
          <meshStandardMaterial color="#6b6357" roughness={1} />
        </mesh>
      ))}

      {/* Brocal: cortado en el mismo plano que todo lo demás. */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry
          args={[
            R_POZO + 0.17,
            R_POZO + 0.17,
            0.48,
            28,
            1,
            true,
            Math.PI / 2,
            Math.PI,
          ]}
        />
        <meshStandardMaterial
          color="#8a969d"
          roughness={0.5}
          metalness={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Salida del pozo y línea al estanque, apoyada sobre el terreno firme */}
      <mesh position={[2.3, 0.66, -1.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.13, 0.13, 4.0, 14]} />
        <meshStandardMaterial color="#8d99a1" roughness={0.4} metalness={0.8} />
      </mesh>
      <mesh position={[0.34, 0.5, -0.95]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 1.9, 14]} />
        <meshStandardMaterial color="#8d99a1" roughness={0.4} metalness={0.8} />
      </mesh>

      {/* Estanque hidroneumático */}
      <mesh position={[4.4, 1.16, -1.9]}>
        <capsuleGeometry args={[0.62, 0.9, 6, 20]} />
        <meshStandardMaterial color="#8f231c" roughness={0.42} metalness={0.35} />
      </mesh>
      <mesh position={[4.4, 0.34, -1.9]}>
        <cylinderGeometry args={[0.42, 0.42, 0.32, 16]} />
        <meshStandardMaterial color="#2b3238" roughness={0.7} />
      </mesh>

      {/* Tablero */}
      <mesh position={[-4.3, 1.16, -2.1]}>
        <boxGeometry args={[0.9, 1.2, 0.45]} />
        <meshStandardMaterial color="#2c3a44" roughness={0.6} metalness={0.4} />
      </mesh>
    </group>
  );
}

/* --- Cámara -------------------------------------------------------------- */

/**
 * Recorrido de cámara por fotogramas clave, uno por etapa del relato.
 * `p` cae en el centro de su etapa para que el texto y lo que se ve en
 * pantalla hablen de lo mismo. `mira` es cuánto más abajo apunta la cámara;
 * `x` desplaza el encuadre para que el sondaje quede a la derecha y el texto
 * tenga la mitad izquierda libre.
 */
const CAM = [
  { p: 0.05, y: -2.0, z: 24.0, mira: 3.8, x: -4.3 },
  { p: 0.3, y: Y(NIVEL_ESTATICO) + 1.2, z: 11.0, mira: 1.6, x: -2.0 },
  { p: 0.5, y: Y(NIVEL_DINAMICO) + 1.0, z: 9.5, mira: 1.3, x: -1.7 },
  { p: 0.72, y: Y(BOMBA) - 1.8, z: 8.5, mira: 0.0, x: -1.5 },
  { p: 0.94, y: Y(REJILLA) - 2.8, z: 9.5, mira: 0.2, x: -1.7 },
];

function Camara({
  avance,
  quieto,
}: {
  avance: React.RefObject<number>;
  quieto: boolean;
}) {
  const { camera } = useThree();
  const meta = useRef(new THREE.Vector3());
  const mira = useRef(new THREE.Vector3());
  const miraSuave = useRef(new THREE.Vector3(-4.3, -7.0, -0.4));

  useFrame((_, dt) => {
    const p = Math.min(1, Math.max(0, avance.current ?? 0));

    // Ubicar el tramo de keyframes que contiene a p.
    let i = 0;
    while (i < CAM.length - 2 && p > CAM[i + 1].p) i++;
    const a = CAM[i];
    const b = CAM[i + 1];
    const t = suave(
      Math.min(1, Math.max(0, (p - a.p) / Math.max(b.p - a.p, 1e-6))),
    );

    const y = lerp(a.y, b.y, t);
    const z = lerp(a.z, b.z, t);
    const x = lerp(a.x, b.x, t);
    const m = lerp(a.mira, b.mira, t);

    meta.current.set(0, y, z);
    mira.current.set(x, y - m, -0.4);

    // Amortiguado por tiempo real: el scroll salta, la cámara no. Con
    // `prefers-reduced-motion` la cámara salta con el scroll: quien pide menos
    // movimiento igual tiene que ver la etapa de la que habla el texto.
    const k = quieto ? 1 : 1 - Math.pow(0.0018, Math.min(dt, 0.05));
    camera.position.lerp(meta.current, k);
    miraSuave.current.lerp(mira.current, k);
    camera.lookAt(miraSuave.current);
  });

  return null;
}

/* --- Escena -------------------------------------------------------------- */

const ETAPAS = [
  {
    cota: "0 m",
    titulo: "Superficie",
    texto:
      "Acá se ve la tapa, el tablero y el estanque. Nada de lo que decide si el equipo dura diez años o diez meses está a esta altura.",
  },
  {
    cota: "22 m",
    titulo: "Nivel estático",
    texto:
      "El agua en reposo, con la bomba apagada. Es el número que casi todos nos dan cuando les preguntamos por su pozo, y no es el que manda.",
  },
  {
    cota: "48 m",
    titulo: "Nivel dinámico",
    texto:
      "Cuando la bomba trabaja, el agua baja hasta acá. Desde esta cota se mide la altura real. Elegir por el nivel estático es exactamente como se queman los motores.",
  },
  {
    cota: "78 m",
    titulo: "Bomba sumergible",
    texto:
      "Va colgada de la columna: siempre por debajo del nivel dinámico y siempre por encima de la rejilla. Ni tan arriba que aspire aire, ni tan abajo que chupe arena.",
  },
  {
    cota: "92 m",
    titulo: "Rejilla",
    texto:
      "Por las ranuras entra el agua del acuífero. Si la bomba queda pegada al fondo, entra arena y los impulsores se comen solos en una temporada.",
  },
] as const;

export default function PozoEscena() {
  const contRef = useRef<HTMLDivElement>(null);
  const avance = useRef(0);
  const [etapa, setEtapa] = useState(0);
  const [activo, setActivo] = useState(false);
  const [quieto, setQuieto] = useState(false);

  useEffect(() => {
    setQuieto(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const cont = contRef.current;
    if (!cont) return;
    let pedido = 0;

    const medir = () => {
      pedido = 0;
      const r = cont.getBoundingClientRect();
      const recorrido = r.height - window.innerHeight;
      const p =
        recorrido > 0 ? Math.min(1, Math.max(0, -r.top / recorrido)) : 0;
      avance.current = p;

      const i = Math.min(
        ETAPAS.length - 1,
        Math.floor(p * ETAPAS.length + 0.0001),
      );
      setEtapa((prev) => (prev === i ? prev : i));
    };

    const alScroll = () => {
      if (pedido) return;
      pedido = requestAnimationFrame(medir);
    };

    medir();
    window.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll, { passive: true });

    const io = new IntersectionObserver(([e]) => setActivo(e.isIntersecting), {
      threshold: 0,
    });
    io.observe(cont);

    return () => {
      window.removeEventListener("scroll", alScroll);
      window.removeEventListener("resize", alScroll);
      io.disconnect();
      if (pedido) cancelAnimationFrame(pedido);
    };
  }, []);

  const luces = useMemo(
    () => (
      <>
        <ambientLight intensity={0.22} color="#6f9ab4" />
        {/* Sol rasante sobre el terreno */}
        <directionalLight
          position={[3, 14, 9]}
          intensity={1.0}
          color="#fff3dd"
        />
        {/* El sol que entra por la boca del corte. Cae con la distancia: por eso
            el fondo se oscurece solo, sin trucos de niebla. */}
        <pointLight
          position={[0, 5.5, 5.0]}
          intensity={42}
          distance={34}
          color="#ffe6c2"
        />
        <directionalLight
          position={[-8, 4, 6]}
          intensity={0.45}
          color="#2f7fb8"
        />
      </>
    ),
    [],
  );

  const actual = ETAPAS[etapa];

  return (
    <div ref={contRef} className="relative h-[420vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Canvas
          className="!absolute inset-0"
          dpr={[1, 1.75]}
          frameloop={activo ? "always" : "never"}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          camera={{ fov: 42, near: 0.1, far: 120, position: [0, -2.0, 24.0] }}
        >
          <color attach="background" args={["#04121c"]} />
          <fog attach="fog" args={["#04121c", 26, 80]} />
          {luces}
          <Terreno />
          <Sondaje />
          <BombaSumergible />
          <Superficie />
          <Camara avance={avance} quieto={quieto} />
        </Canvas>

        {/* Telón: el texto vive a la izquierda, así que ahí el fondo se apaga. */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#04121c_0%,rgba(4,18,28,0.92)_28%,rgba(4,18,28,0.55)_48%,transparent_72%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-abismo to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-abismo/90 to-transparent" />

        {/* Anotación de la etapa en curso. */}
        <div className="pointer-events-none absolute inset-0 lg:pl-rail">
          <div className="u-shell flex h-full items-end pb-16 sm:items-center sm:pb-0">
            <div className="max-w-md">
              <p className="t-cota mb-4 flex items-center gap-3 text-napa">
                <span className="h-px w-8 bg-napa/60" />
                {actual.cota}
              </p>
              <h3
                key={`t-${etapa}`}
                className="t-display t-display-lg text-cal [animation:emerger_.5s_cubic-bezier(.16,1,.3,1)_both]"
              >
                {actual.titulo}
              </h3>
              <p
                key={`p-${etapa}`}
                className="t-cuerpo mt-4 text-base text-cal-dim sm:text-lg [animation:emerger_.5s_.08s_cubic-bezier(.16,1,.3,1)_both]"
              >
                {actual.texto}
              </p>

              <ol className="mt-8 flex gap-1.5" aria-hidden="true">
                {ETAPAS.map((e, i) => (
                  <li
                    key={e.cota}
                    className={`h-0.5 w-9 transition-colors duration-300 ${
                      i <= etapa ? "bg-napa" : "bg-veta"
                    }`}
                  />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
