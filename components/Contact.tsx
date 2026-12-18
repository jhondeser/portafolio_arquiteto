"use client";

import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-transparent border-b border-[rgba(122,158,122,0.2)] py-3 text-beige-300 text-sm font-light placeholder-beige-700 focus:outline-none focus:border-sage-600 transition-colors duration-300";

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ background: "#080e08" }}
    >
      {/* Background accent */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] pointer-events-none opacity-[0.035]"
        style={{
          background:
            "radial-gradient(circle at 80% 80%, #3d6b3d 0%, transparent 60%)",
        }}
      />

      {/* Water-like top divider */}
      <div className="absolute top-0 left-0 right-0 h-px">
        <div className="organic-divider" />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {/* Left side */}
          <div>
            <p className="reveal text-sage-500 text-xs tracking-[0.3em] uppercase mb-4">
              Contacto
            </p>
            <h2
              className="reveal reveal-delay-1 text-4xl md:text-5xl font-semibold text-beige-200 leading-tight mb-8"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Hablemos de
              <br />
              tu proyecto
            </h2>

            <div className="organic-divider mb-8 reveal reveal-delay-2" />

            <p className="reveal reveal-delay-2 text-beige-400 font-light leading-relaxed text-[15px] mb-12 max-w-md">
              Estoy disponible para proyectos de planificación urbana, diseño de
              espacios públicos, consultoría y docencia en toda Latinoamérica y
              España. Cuéntame tu idea.
            </p>

            {/* Contact info */}
            <div className="reveal reveal-delay-3 space-y-6">
              {[
                {
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    >
                      <rect x="2" y="3" width="12" height="10" rx="1" />
                      <path d="M2 5l6 4 6-4" />
                    </svg>
                  ),
                  label: "Email",
                  value: "hola@juanmanuel.arq",
                },
                {
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    >
                      <path d="M8 2C5.24 2 3 4.24 3 7c0 4.25 5 7 5 7s5-2.75 5-7c0-2.76-2.24-5-5-5zm0 6.5c-.83 0-1.5-.67-1.5-1.5S7.17 5.5 8 5.5 9.5 6.17 9.5 7 8.83 8.5 8 8.5z" />
                    </svg>
                  ),
                  label: "Base",
                  value: "Buenos Aires — disponible globalmente",
                },
                {
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    >
                      <circle cx="8" cy="8" r="6" />
                      <path d="M8 2v6l3 2" />
                    </svg>
                  ),
                  label: "Respuesta",
                  value: "En menos de 48 horas",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="text-sage-600 mt-0.5 flex-shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-sage-600 text-[10px] tracking-widest uppercase mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-beige-400 text-sm font-light">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side — form */}
          <div className="reveal reveal-delay-2">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="text-sage-500 mb-6">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M24 6 C28 14, 38 18, 36 28 C34 38, 24 44, 24 44 C24 44, 14 38, 12 28 C10 18, 20 14, 24 6Z" />
                    <path d="M18 24 l4 4 8-8" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3
                  className="text-beige-300 text-2xl font-semibold mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Mensaje recibido
                </h3>
                <p className="text-beige-500 text-sm font-light max-w-xs">
                  Gracias por escribir. Me pondré en contacto contigo pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block text-[10px] text-sage-600 tracking-widest uppercase mb-2">
                    Nombre
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre completo"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-sage-600 tracking-widest uppercase mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="tu@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-sage-600 tracking-widest uppercase mb-2">
                    Mensaje
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Cuéntame sobre tu proyecto o consulta..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-forest-500 hover:bg-forest-400 text-beige-200 text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:-translate-y-px rounded-sm"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
