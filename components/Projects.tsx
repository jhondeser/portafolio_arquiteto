"use client";

import { useEffect, useRef } from "react";

const projects = [
  {
    id: 1,
    name: "Corredor Verde Norte",
    city: "Buenos Aires",
    year: "2023",
    tag: "Espacios verdes",
    description:
      "Transformación de 4.2 km de avenida degradada en un corredor bioclimático con arbolado nativo, canales de escorrentía y carriles bici segregados.",
    color: "#1a2e1a",
    accent: "#3d6b3d",
  },
  {
    id: 2,
    name: "Distrito de Movilidad Activa",
    city: "Medellín",
    year: "2022",
    tag: "Movilidad urbana",
    description:
      "Rediseño de 18 manzanas del centro histórico priorizando al peatón, con plazas de estancia, pavimentos permeables y micromovilidad integrada.",
    color: "#1e2c18",
    accent: "#4e7550",
  },
  {
    id: 3,
    name: "Humedal Urbano Palermo",
    city: "Montevideo",
    year: "2021",
    tag: "Agua y ecología",
    description:
      "Recuperación de un área de inundación periódica como humedal público. Infraestructura verde que filtra aguas pluviales y crea biodiversidad en 8 hectáreas.",
    color: "#1a2a22",
    accent: "#5c7a5c",
  },
  {
    id: 4,
    name: "Barrio Termita",
    city: "Santiago",
    year: "2020",
    tag: "Vivienda social",
    description:
      "Plan maestro de 320 viviendas sociales con criterios de diseño pasivo, energía comunitaria compartida y huertos colectivos en cada bloque.",
    color: "#22241a",
    accent: "#7a9e7a",
  },
  {
    id: 5,
    name: "Mercado de la Tierra",
    city: "Ciudad de México",
    year: "2019",
    tag: "Economía circular",
    description:
      "Reconversión de una zona industrial en un mercado de abasto con techo vegetal de 3.000 m², captación de agua de lluvia y cero residuos orgánicos.",
    color: "#211d14",
    accent: "#8b7355",
  },
  {
    id: 6,
    name: "Pasaje del Viento",
    city: "Lima",
    year: "2018",
    tag: "Bioclimático",
    description:
      "Corredor peatonal en zona de alta temperatura que aprovecha la ventilación natural, vegetación xerófita y materiales locales para reducir la isla de calor.",
    color: "#1c1a15",
    accent: "#a08060",
  },
];

const tagColors: Record<string, string> = {
  "Espacios verdes": "bg-forest-500/20 text-sage-400 border-forest-500/30",
  "Movilidad urbana": "bg-[#1e3020]/40 text-sage-500 border-sage-800/50",
  "Agua y ecología": "bg-[#182420]/40 text-sage-400 border-sage-700/40",
  "Vivienda social": "bg-[#1e2210]/40 text-beige-400 border-beige-700/30",
  "Economía circular": "bg-[#211e10]/40 text-stone-400 border-stone-600/30",
  Bioclimático: "bg-[#1c1810]/40 text-stone-300 border-stone-500/30",
};

export default function Projects() {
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
      id="proyectos"
      ref={sectionRef}
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ background: "#080e08" }}
    >
      {/* Background organic blobs */}
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[400px] pointer-events-none opacity-[0.035]"
        style={{
          background:
            "radial-gradient(ellipse at 30% 70%, #5c7a5c 0%, transparent 65%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <p className="reveal text-sage-500 text-xs tracking-[0.3em] uppercase mb-4">
            Proyectos
          </p>
          <h2
            className="reveal reveal-delay-1 text-4xl md:text-5xl font-semibold text-beige-200 leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Trabajo realizado
          </h2>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgba(122,158,122,0.08)]">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`reveal reveal-delay-${Math.min(i + 1, 6)} group relative flex flex-col overflow-hidden bg-[#080e08] hover:bg-[#0d1a0d] transition-colors duration-500 cursor-pointer`}
            >
              {/* Image placeholder */}
              <div
                className="relative w-full aspect-[4/3] overflow-hidden"
                style={{ background: project.color }}
              >
                {/* Abstract landscape SVG */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-40 group-hover:opacity-55 transition-opacity duration-500"
                  viewBox="0 0 400 300"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                >
                  {/* Sky gradient */}
                  <rect width="400" height="300" fill="transparent" />
                  {/* Ground */}
                  <path
                    d="M0 200 Q100 185, 200 195 Q300 205, 400 188 L400 300 L0 300Z"
                    fill={project.accent}
                    opacity="0.3"
                  />
                  {/* Building silhouettes */}
                  <rect
                    x="60"
                    y="120"
                    width="28"
                    height="80"
                    fill={project.accent}
                    opacity="0.4"
                  />
                  <rect
                    x="95"
                    y="100"
                    width="20"
                    height="100"
                    fill={project.accent}
                    opacity="0.5"
                  />
                  <rect
                    x="120"
                    y="130"
                    width="35"
                    height="70"
                    fill={project.accent}
                    opacity="0.35"
                  />
                  <rect
                    x="260"
                    y="110"
                    width="25"
                    height="90"
                    fill={project.accent}
                    opacity="0.45"
                  />
                  <rect
                    x="290"
                    y="90"
                    width="18"
                    height="110"
                    fill={project.accent}
                    opacity="0.5"
                  />
                  <rect
                    x="315"
                    y="125"
                    width="30"
                    height="75"
                    fill={project.accent}
                    opacity="0.38"
                  />
                  {/* Trees */}
                  <ellipse
                    cx="190"
                    cy="160"
                    rx="18"
                    ry="28"
                    fill={project.accent}
                    opacity="0.6"
                  />
                  <line
                    x1="190"
                    y1="188"
                    x2="190"
                    y2="200"
                    stroke={project.accent}
                    strokeWidth="2.5"
                    opacity="0.5"
                  />
                  <ellipse
                    cx="230"
                    cy="155"
                    rx="14"
                    ry="22"
                    fill={project.accent}
                    opacity="0.55"
                  />
                  <line
                    x1="230"
                    y1="177"
                    x2="230"
                    y2="200"
                    stroke={project.accent}
                    strokeWidth="2"
                    opacity="0.5"
                  />
                  <ellipse
                    cx="155"
                    cy="168"
                    rx="12"
                    ry="18"
                    fill={project.accent}
                    opacity="0.5"
                  />
                  <line
                    x1="155"
                    y1="186"
                    x2="155"
                    y2="200"
                    stroke={project.accent}
                    strokeWidth="2"
                    opacity="0.5"
                  />
                  {/* Sun/moon */}
                  <circle
                    cx="340"
                    cy="55"
                    r="22"
                    fill={project.accent}
                    opacity="0.15"
                  />
                  <circle
                    cx="340"
                    cy="55"
                    r="14"
                    fill={project.accent}
                    opacity="0.2"
                  />
                </svg>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-[#0d1a0d]/0 group-hover:bg-[#0d1a0d]/20 transition-colors duration-500" />

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`text-[10px] font-medium tracking-widest uppercase px-2.5 py-1 border rounded-sm ${tagColors[project.tag] ?? "bg-forest-700/30 text-sage-400 border-forest-600/30"}`}
                  >
                    {project.tag}
                  </span>
                </div>
              </div>

              {/* Card content */}
              <div className="flex flex-col flex-1 p-6 border border-t-0 border-[rgba(122,158,122,0.08)]">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3
                    className="text-beige-300 font-semibold text-lg leading-snug group-hover:text-beige-200 transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {project.name}
                  </h3>
                  <span className="text-beige-600 text-xs font-light tracking-wider whitespace-nowrap pt-1">
                    {project.year}
                  </span>
                </div>

                <p className="text-sage-600 text-xs tracking-widest uppercase mb-3 flex items-center gap-1.5">
                  <svg
                    width="10"
                    height="12"
                    viewBox="0 0 10 12"
                    fill="currentColor"
                    opacity="0.7"
                  >
                    <path d="M5 0C2.24 0 0 2.24 0 5c0 3.75 5 7 5 7s5-3.25 5-7c0-2.76-2.24-5-5-5zm0 6.5C4.17 6.5 3.5 5.83 3.5 5S4.17 3.5 5 3.5 6.5 4.17 6.5 5 5.83 6.5 5 6.5z" />
                  </svg>
                  {project.city}
                </p>

                <p className="text-beige-500 text-sm font-light leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="mt-5 flex items-center gap-1.5 text-sage-600 text-xs font-light tracking-wider group-hover:text-sage-400 transition-colors">
                  <span>Ver proyecto</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  >
                    <path d="M2 6h8M7 3l3 3-3 3" />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
