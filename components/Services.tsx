"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    number: "01",
    title: "Planificación urbana sostenible",
    description:
      "Elaboración de planes directores y planes maestros que incorporan infraestructura verde, movilidad activa y gestión eficiente del agua y la energía como fundamentos del crecimiento urbano.",
    tags: ["Plan director", "Ordenamiento territorial", "Resiliencia climática"],
  },
  {
    number: "02",
    title: "Diseño de espacios públicos",
    description:
      "Proyectos de plazas, parques, corredores peatonales y frentes de agua que priorizan la biodiversidad urbana, el confort climático y la cohesión social.",
    tags: ["Parques urbanos", "Frentes de agua", "Corredores bioclimáticos"],
  },
  {
    number: "03",
    title: "Consultoría en movilidad",
    description:
      "Estrategias integrales de movilidad que reducen la dependencia del automóvil, fomentan el transporte público de calidad y crean redes seguras para ciclistas y peatones.",
    tags: ["Infraestructura ciclista", "Transporte público", "Peatonalización"],
  },
  {
    number: "04",
    title: "Evaluación ambiental urbana",
    description:
      "Análisis de impacto ambiental, evaluación de islas de calor, auditorías de permeabilidad del suelo y estrategias de adaptación al cambio climático para municipios y desarrolladores.",
    tags: ["Isla de calor", "Biodiversidad", "Adaptación climática"],
  },
  {
    number: "05",
    title: "Regeneración de barrios",
    description:
      "Procesos participativos de renovación urbana que mejoran la calidad de vida sin gentrificación, integrando infraestructura verde, equipamientos y economía local.",
    tags: ["Participación ciudadana", "Regeneración", "Identidad local"],
  },
  {
    number: "06",
    title: "Docencia y talleres",
    description:
      "Workshops, conferencias y cursos especializados para universidades, municipios y organizaciones profesionales sobre urbanismo ecológico y diseño bioclimático.",
    tags: ["Workshops", "Conferencias", "Formación profesional"],
  },
];

export default function Services() {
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
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d1a0d 0%, #0a1209 100%)" }}
    >
      {/* Right side blob */}
      <div
        className="absolute top-1/2 -right-24 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none opacity-[0.04]"
        style={{
          background:
            "radial-gradient(circle, #7a9e7a 0%, transparent 65%)",
          borderRadius: "60% 40% 50% 50% / 50% 60% 40% 50%",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <p className="reveal text-sage-500 text-xs tracking-[0.3em] uppercase mb-4">
            Servicios
          </p>
          <h2
            className="reveal reveal-delay-1 text-4xl md:text-5xl font-semibold text-beige-200 leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Cómo puedo
            <br />
            ayudarte
          </h2>
        </div>

        {/* Services list */}
        <div className="divide-y divide-[rgba(122,158,122,0.1)]">
          {services.map((service, i) => (
            <div
              key={service.number}
              className={`reveal reveal-delay-${Math.min(i + 1, 6)} group py-8 md:py-10 grid md:grid-cols-[80px_1fr_auto] gap-6 items-start hover:bg-[rgba(122,158,122,0.02)] transition-colors duration-500 px-2 rounded-sm`}
            >
              {/* Number */}
              <span
                className="text-4xl font-semibold text-[rgba(122,158,122,0.15)] group-hover:text-[rgba(122,158,122,0.25)] transition-colors duration-300 leading-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {service.number}
              </span>

              {/* Content */}
              <div>
                <h3
                  className="text-beige-300 text-xl font-semibold mb-3 group-hover:text-beige-200 transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-beige-500 text-sm font-light leading-relaxed mb-4 max-w-xl">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-light tracking-widest uppercase px-2.5 py-1 bg-[rgba(122,158,122,0.06)] border border-[rgba(122,158,122,0.12)] text-sage-600 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex items-center justify-end pt-1">
                <div className="w-8 h-8 rounded-full border border-[rgba(122,158,122,0.15)] flex items-center justify-center text-sage-700 group-hover:border-sage-600 group-hover:text-sage-500 transition-all duration-300 group-hover:scale-110">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M2 6h8M7 3l3 3-3 3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
