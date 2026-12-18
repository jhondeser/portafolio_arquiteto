"use client";

import { useEffect, useRef } from "react";

const principles = [
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 4 C20 10, 26 14, 24 22 C22 28, 16 30, 16 30 C16 30, 10 28, 8 22 C6 14, 12 10, 16 4Z" />
        <line x1="16" y1="30" x2="16" y2="4" />
        <line x1="16" y1="20" x2="10" y2="15" />
        <line x1="16" y1="24" x2="22" y2="19" />
      </svg>
    ),
    title: "Ecología como estructura",
    body: "La vegetación, el agua y el suelo no son adornos: son la infraestructura fundamental de cualquier espacio urbano resiliente.",
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="16" cy="16" r="2.5" />
        <circle cx="16" cy="16" r="7" />
        <circle cx="16" cy="16" r="12" opacity="0.4" />
        <line x1="16" y1="4" x2="16" y2="8.5" />
        <line x1="16" y1="23.5" x2="16" y2="28" />
        <line x1="4" y1="16" x2="8.5" y2="16" />
        <line x1="23.5" y1="16" x2="28" y2="16" />
      </svg>
    ),
    title: "Escala humana",
    body: "Diseño para el peatón, el ciclista, el niño. Las ciudades justas se miden en tiempo de camino a pie, no en kilómetros por hora.",
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 24 L12 14 L18 20 L22 10 L26 16" />
        <path d="M4 28 L28 28" />
        <circle cx="26" cy="8" r="3" opacity="0.6" />
        <path d="M8 4 Q12 2, 14 6 Q16 10, 12 10 Q8 10, 8 6Z" opacity="0.5" />
      </svg>
    ),
    title: "Memoria del territorio",
    body: "Cada lugar tiene una historia ecológica y cultural que el diseño debe escuchar antes de intervenir. El pasado del suelo informa el futuro de la ciudad.",
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 20 Q6 10, 16 8 Q26 6, 26 16 Q26 26, 16 26 Q8 26, 6 20Z" />
        <path d="M12 16 Q14 12, 16 14 Q18 16, 20 14" opacity="0.6" />
        <line x1="16" y1="26" x2="16" y2="30" />
        <line x1="10" y1="28" x2="22" y2="28" opacity="0.4" />
      </svg>
    ),
    title: "Ciclos, no líneas",
    body: "El metabolismo urbano sostenible reutiliza energía, agua y materiales en bucles cerrados. Una ciudad que desperdicia es una ciudad que agota.",
  },
];

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll(".reveal")
              .forEach((el) => el.classList.add("visible"));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="filosofia"
      ref={sectionRef}
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a1209 0%, #0d1a0d 100%)" }}
    >
      {/* Subtle background watermark */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.018]">
        <svg
          width="700"
          height="700"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 10 C130 30, 170 60, 160 110 C150 160, 100 190, 100 190 C100 190, 50 160, 40 110 C30 60, 70 30, 100 10Z"
            fill="#7a9e7a"
          />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <p className="reveal text-sage-500 text-xs tracking-[0.3em] uppercase mb-4">
            Filosofía de diseño
          </p>
          <h2
            className="reveal reveal-delay-1 text-4xl md:text-5xl font-semibold text-beige-200 leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Arquitectura que
            <br />
            escucha a la tierra
          </h2>
          <div className="organic-divider mb-6 reveal reveal-delay-2" />
          <p className="reveal reveal-delay-2 text-beige-400 font-light leading-relaxed text-[15px] max-w-xl">
            Creo en un urbanismo que integra sostenibilidad ambiental, justicia
            social y belleza cotidiana. No se trata solo de paneles solares o
            azoteas verdes: se trata de rediseñar la relación entre las personas
            y su entorno, creando espacios que alimenten la vida en lugar de
            agotarla.
          </p>
        </div>

        {/* Principles grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(122,158,122,0.1)] rounded-sm overflow-hidden">
          {principles.map((p, i) => (
            <div
              key={p.title}
              className={`reveal reveal-delay-${i + 1} bg-[#0d1a0d] p-8 group hover:bg-[#111e10] transition-colors duration-500`}
            >
              <div className="text-sage-600 group-hover:text-sage-500 transition-colors duration-300 mb-6">
                {p.icon}
              </div>
              <h3
                className="text-beige-300 text-base font-semibold mb-3 leading-snug"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {p.title}
              </h3>
              <p className="text-beige-500 text-sm font-light leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
