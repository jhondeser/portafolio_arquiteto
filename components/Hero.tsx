"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrollY = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrollY * 0.35}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080e08]"
    >
      {/* Organic background shapes */}
      <div ref={parallaxRef} className="absolute inset-0 pointer-events-none">
        {/* Large organic blob top-right */}
        <div
          className="absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full opacity-[0.07]"
          style={{
            background:
              "radial-gradient(circle at 40% 40%, #3d6b3d 0%, #1a2e1a 60%, transparent 80%)",
          }}
        />
        {/* Medium blob bottom-left */}
        <div
          className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full opacity-[0.06]"
          style={{
            background:
              "radial-gradient(circle at 60% 60%, #7a9e7a 0%, #2d4a2d 50%, transparent 75%)",
          }}
        />
        {/* Leaf-like accent top-left */}
        <div
          className="absolute top-1/4 left-1/4 w-[300px] h-[300px] opacity-[0.04]"
          style={{
            background:
              "radial-gradient(ellipse at center, #94b894 0%, transparent 70%)",
            borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
          }}
        />
      </div>

      {/* SVG leaf decoration */}
      <div className="absolute top-24 right-12 md:right-20 opacity-[0.08] hidden sm:block">
        <svg
          width="180"
          height="280"
          viewBox="0 0 180 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M90 20 C120 60, 160 100, 150 160 C140 220, 90 260, 90 260 C90 260, 40 220, 30 160 C20 100, 60 60, 90 20Z"
            fill="#7a9e7a"
          />
          <line
            x1="90"
            y1="260"
            x2="90"
            y2="20"
            stroke="#0a1209"
            strokeWidth="2"
            opacity="0.6"
          />
          <line
            x1="90"
            y1="140"
            x2="55"
            y2="110"
            stroke="#0a1209"
            strokeWidth="1"
            opacity="0.4"
          />
          <line
            x1="90"
            y1="160"
            x2="130"
            y2="130"
            stroke="#0a1209"
            strokeWidth="1"
            opacity="0.4"
          />
          <line
            x1="90"
            y1="180"
            x2="50"
            y2="158"
            stroke="#0a1209"
            strokeWidth="1"
            opacity="0.4"
          />
          <line
            x1="90"
            y1="200"
            x2="125"
            y2="182"
            stroke="#0a1209"
            strokeWidth="1"
            opacity="0.4"
          />
        </svg>
      </div>

      {/* Small leaf bottom left */}
      <div className="absolute bottom-32 left-8 md:left-16 opacity-[0.06] rotate-12 hidden sm:block">
        <svg
          width="80"
          height="120"
          viewBox="0 0 80 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M40 8 C55 28, 72 48, 68 74 C64 100, 40 112, 40 112 C40 112, 16 100, 12 74 C8 48, 25 28, 40 8Z"
            fill="#94b894"
          />
          <line
            x1="40"
            y1="112"
            x2="40"
            y2="8"
            stroke="#0a1209"
            strokeWidth="1.5"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Eyebrow */}
        <p
          className="text-sage-500 text-xs font-light tracking-[0.35em] uppercase mb-8 opacity-0"
          style={{ animation: "fadeUp 0.8s ease-out 0.2s forwards" }}
        >
          Arquitecto Urbanista · Sostenibilidad
        </p>

        {/* Main title */}
        <h1
          className="opacity-0"
          style={{
            animation: "fadeUp 0.9s ease-out 0.4s forwards",
            fontFamily: "'Playfair Display', Georgia, serif",
          }}
        >
          <span className="block text-5xl md:text-7xl lg:text-8xl font-semibold text-beige-200 leading-tight tracking-tight">
            Juan Manuel
          </span>
          <span className="block text-2xl md:text-3xl lg:text-4xl font-normal text-sage-500 mt-3 tracking-wide">
            Arquitecto Urbanista
          </span>
        </h1>

        {/* Organic divider */}
        <div
          className="organic-divider my-8 mx-auto max-w-xs opacity-0"
          style={{ animation: "fadeUp 0.8s ease-out 0.65s forwards" }}
        />

        {/* Tagline */}
        <p
          className="text-lg md:text-xl text-beige-400 font-light max-w-xl mx-auto leading-relaxed opacity-0"
          style={{ animation: "fadeUp 0.9s ease-out 0.75s forwards" }}
        >
          Ciudades en armonía con la naturaleza
        </p>

        {/* CTA */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 opacity-0"
          style={{ animation: "fadeUp 0.8s ease-out 0.95s forwards" }}
        >
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-forest-500 hover:bg-forest-400 text-beige-200 text-sm font-medium tracking-wider uppercase transition-all duration-300 rounded-sm hover:-translate-y-px"
          >
            Ver proyectos
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M2 7h10M8 3l4 4-4 4" />
            </svg>
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-[rgba(122,158,122,0.3)] text-sage-400 text-sm font-light tracking-wider uppercase transition-all duration-300 hover:border-sage-500 hover:text-sage-300 rounded-sm"
          >
            Contactar
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] font-light tracking-[0.3em] uppercase text-beige-500">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-sage-600 to-transparent" />
      </div>

    </section>
  );
}
