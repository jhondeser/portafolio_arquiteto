"use client";

import { useEffect, useRef } from "react";

export default function About() {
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
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: "15+", label: "Años de experiencia" },
    { value: "40+", label: "Proyectos realizados" },
    { value: "8", label: "Países" },
    { value: "12", label: "Premios de diseño" },
  ];

  return (
    <section
      id="sobre-mi"
      ref={sectionRef}
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080e08 0%, #0a1209 100%)" }}
    >
      {/* Background texture blob */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none opacity-[0.04]"
        style={{
          background:
            "radial-gradient(circle at 70% 30%, #5c7a5c 0%, transparent 65%)",
          borderRadius: "40% 60% 55% 45% / 45% 40% 60% 55%",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <div className="reveal">
            <div className="relative">
              {/* Placeholder portrait */}
              <div
                className="w-full aspect-[3/4] max-w-sm mx-auto md:mx-0 rounded-sm overflow-hidden"
                style={{
                  background:
                    "linear-gradient(145deg, #1a2e1a 0%, #243d24 40%, #2d4a2d 70%, #3d6b3d 100%)",
                }}
              >
                {/* Abstract portrait placeholder */}
                <div className="absolute inset-0 flex items-end justify-center pb-12">
                  <svg
                    width="140"
                    height="200"
                    viewBox="0 0 140 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="opacity-20"
                  >
                    <circle cx="70" cy="55" r="35" fill="#94b894" />
                    <path
                      d="M10 200 C10 140, 30 120, 70 120 C110 120, 130 140, 130 200Z"
                      fill="#94b894"
                    />
                  </svg>
                </div>
                {/* Overlay gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(8,14,8,0.6) 0%, transparent 50%)",
                  }}
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-4 md:-right-8 bg-[#111e10] border border-[rgba(122,158,122,0.2)] px-5 py-4 rounded-sm shadow-2xl">
                <p className="text-xs text-sage-500 tracking-widest uppercase mb-1">
                  Especialidad
                </p>
                <p
                  className="text-beige-300 text-base font-medium"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Urbanismo sostenible
                </p>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="pt-8 md:pt-0">
            <p className="reveal text-sage-500 text-xs tracking-[0.3em] uppercase mb-4">
              Sobre mí
            </p>
            <h2
              className="reveal reveal-delay-1 text-4xl md:text-5xl font-semibold text-beige-200 leading-tight mb-8"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Diseñando el futuro
              <br />
              de las ciudades
            </h2>

            <div className="organic-divider mb-8 reveal reveal-delay-2" />

            <p className="reveal reveal-delay-2 text-beige-400 font-light leading-relaxed mb-5 text-[15px]">
              Soy Juan Manuel, arquitecto urbanista con más de quince años
              dedicados a transformar la manera en que las ciudades crecen,
              respiran y conviven con su entorno natural. Me formé en la Escuela
              de Arquitectura de Buenos Aires y completé un máster en Diseño
              Urbano Sostenible en Barcelona.
            </p>
            <p className="reveal reveal-delay-3 text-beige-400 font-light leading-relaxed mb-10 text-[15px]">
              Mi trabajo parte de una convicción simple: las ciudades que
              prosperan son aquellas que respetan los ciclos naturales, integran
              la vegetación como infraestructura y priorizan la escala humana
              sobre el automóvil. Cada proyecto es una conversación entre el
              territorio, la comunidad y las generaciones futuras.
            </p>

            {/* Stats */}
            <div className="reveal reveal-delay-4 grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 border-sage-700 pl-4"
                >
                  <p
                    className="text-3xl font-semibold text-sage-400 mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs text-beige-500 font-light tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
