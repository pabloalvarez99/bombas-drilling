"use client";

import { useEffect, useRef } from "react";

/**
 * Fondo del hero: columna de agua vista desde adentro.
 *
 * Es un solo triángulo a pantalla completa con un fragment shader — sin
 * geometría, sin luces, sin carga de modelos. Cuesta casi nada y es lo único
 * que puede dar cáusticas y rayos de luz de verdad.
 *
 * Three se importa de forma diferida para que no entre al bundle inicial.
 */
export function FondoAgua({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let vivo = true;
    let limpiar: (() => void) | undefined;

    (async () => {
      let THREE: typeof import("three");
      try {
        THREE = await import("three");
      } catch {
        return; // sin WebGL queda el degradado CSS de abajo, que ya se ve bien
      }
      if (!vivo) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const quieto = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(host.clientWidth, host.clientHeight, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      host.appendChild(renderer.domElement);

      const escena = new THREE.Scene();
      const camara = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const uniforms = {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uPunt: { value: new THREE.Vector2(0.5, 0.5) },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          precision highp float;

          varying vec2 vUv;
          uniform float uTime;
          uniform vec2  uRes;
          uniform vec2  uPunt;

          const float TAU = 6.28318530718;

          // Paleta de la marca, en lineal aproximado.
          const vec3 C_NAPA   = vec3(0.373, 0.827, 0.910);
          const vec3 C_AGUA   = vec3(0.106, 0.498, 0.769);
          const vec3 C_POZO   = vec3(0.031, 0.126, 0.185);
          const vec3 C_ABISMO = vec3(0.016, 0.071, 0.110);

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }

          float ruido(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                       mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
                       f.y);
          }

          // Cáusticas: red de líneas que deja el oleaje al refractar la luz.
          // Se acumulan cinco pasadas desfasadas en el tiempo.
          float causticas(vec2 uv, float t) {
            vec2 p = mod(uv * TAU, TAU) - 250.0;
            vec2 i = p;
            float c = 1.0;
            const float inten = 0.0045;

            for (int n = 0; n < 5; n++) {
              float tt = t * (1.0 - (3.5 / float(n + 1)));
              i = p + vec2(cos(tt - i.x) + sin(tt + i.y),
                           sin(tt - i.y) + cos(tt + i.x));
              c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten),
                                     p.y / (cos(i.y + tt) / inten)));
            }
            c /= 5.0;
            c = 1.17 - pow(c, 1.4);
            return clamp(pow(abs(c), 7.0), 0.0, 1.0);
          }

          void main() {
            vec2 uv = vUv;
            float aspecto = uRes.x / max(uRes.y, 1.0);
            vec2 p = vec2((uv.x - 0.5) * aspecto, uv.y - 0.5);

            float t = uTime;
            // Profundidad: 0 en la superficie, 1 en el fondo del encuadre.
            float prof = 1.0 - uv.y;

            // --- Volumen de agua -------------------------------------------
            vec3 col = mix(C_POZO, C_ABISMO, smoothstep(0.15, 1.0, prof));
            col = mix(col, C_AGUA * 0.55, (1.0 - smoothstep(0.0, 0.55, prof)) * 0.65);

            // --- Cáusticas --------------------------------------------------
            // Se proyectan con perspectiva: más juntas arriba, abiertas abajo.
            vec2 cuv = vec2(p.x / (prof * 1.5 + 0.35), prof * 0.85);
            float ca = causticas(cuv * 0.9 + vec2(0.0, t * 0.02), t * 0.42);
            // Sólo iluminan cerca de la superficie; el fondo no las recibe.
            float alcance = 1.0 - smoothstep(0.05, 0.92, prof);
            col += mix(C_AGUA, C_NAPA, 0.55) * ca * alcance * 0.72;

            // --- Rayos de luz -----------------------------------------------
            float foco = uPunt.x * aspecto - 0.5 * aspecto;
            float x = p.x - foco * 0.35;
            float haz = 0.0;
            for (int k = 0; k < 3; k++) {
              float fk = float(k);
              float ancho = 0.16 + fk * 0.13;
              float desf = sin(t * (0.13 + fk * 0.05) + fk * 2.1) * 0.34;
              float d = abs(x - desf - (prof - 0.5) * (0.24 + fk * 0.1));
              haz += smoothstep(ancho, 0.0, d) * (0.5 - fk * 0.12);
            }
            haz *= ruido(vec2(p.x * 3.0, t * 0.25)) * 0.55 + 0.6;
            haz *= 1.0 - smoothstep(0.1, 1.0, prof);
            col += C_NAPA * haz * 0.155;

            // --- Partículas en suspensión ------------------------------------
            vec2 gp = vec2(p.x, uv.y + t * 0.012) * 26.0;
            vec2 gi = floor(gp);
            float sem = hash(gi);
            if (sem > 0.965) {
              vec2 gf = fract(gp) - 0.5;
              float d = length(gf * vec2(1.0, 1.0));
              float brillo = smoothstep(0.24, 0.0, d);
              col += C_NAPA * brillo * 0.5 * (1.0 - prof * 0.55);
            }

            // --- Espejo de agua ---------------------------------------------
            // La franja de arriba es la superficie vista desde abajo.
            float onda = sin(p.x * 7.0 + t * 0.7) * 0.006
                       + sin(p.x * 13.0 - t * 0.45) * 0.0035;
            float sup = smoothstep(0.955 + onda, 1.0 + onda, uv.y);
            col = mix(col, mix(C_NAPA, vec3(1.0), 0.35), sup * 0.5);
            col += C_NAPA * smoothstep(0.9, 0.985 + onda, uv.y) * 0.06;

            // --- Cierre ------------------------------------------------------
            float vineta = smoothstep(1.25, 0.28, length(vec2(p.x * 0.72, p.y)));
            col *= 0.35 + vineta * 0.65;
            // Grano fino: mata el banding de los degradados oscuros.
            col += (hash(uv * uRes + t) - 0.5) * 0.014;

            float alfa = 1.0 - smoothstep(0.55, 1.0, prof) * 0.35;
            gl_FragColor = vec4(col, alfa);
          }
        `,
      });

      const malla = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
      malla.frustumCulled = false;
      escena.add(malla);

      const medir = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        uniforms.uRes.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
      };
      medir();

      const ro = new ResizeObserver(medir);
      ro.observe(host);

      // El puntero mueve el foco de luz muy poco: es ambiente, no un juguete.
      const alMover = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        uniforms.uPunt.value.set(
          (e.clientX - r.left) / Math.max(r.width, 1),
          (e.clientY - r.top) / Math.max(r.height, 1),
        );
      };
      if (!quieto) window.addEventListener("pointermove", alMover, { passive: true });

      const reloj = new THREE.Clock();
      let cuadro = 0;
      let visible = true;

      const bucle = () => {
        if (!visible) {
          cuadro = 0;
          return;
        }
        cuadro = requestAnimationFrame(bucle);
        uniforms.uTime.value = reloj.getElapsedTime();
        renderer.render(escena, camara);
      };

      // Sólo se anima mientras el hero está a la vista.
      const io = new IntersectionObserver(
        ([ent]) => {
          visible = ent.isIntersecting;
          if (visible && !quieto && cuadro === 0) bucle();
        },
        { threshold: 0 },
      );
      io.observe(host);

      if (quieto) {
        // Sin movimiento: un solo cuadro, con la escena ya asentada.
        uniforms.uTime.value = 14.0;
        renderer.render(escena, camara);
      } else {
        bucle();
      }

      limpiar = () => {
        if (cuadro) cancelAnimationFrame(cuadro);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", alMover);
        malla.geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      vivo = false;
      limpiar?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,#12557f_0%,#08202f_45%,#04121c_100%)] ${className}`}
    />
  );
}
