export default function Footer() {
  const year = 2024;

  return (
    <footer className="relative py-12 border-t border-[rgba(122,158,122,0.1)]" style={{ background: "#050a05" }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo/Name */}
        <div className="text-center md:text-left">
          <p
            className="text-beige-300 font-semibold text-base mb-1"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Juan Manuel
          </p>
          <p className="text-beige-600 text-xs font-light tracking-widest uppercase">
            Arquitecto Urbanista · Sostenibilidad
          </p>
        </div>

        {/* Nav links */}
        <nav className="flex flex-wrap justify-center gap-6">
          {["#sobre-mi", "#filosofia", "#proyectos", "#servicios", "#contacto"].map(
            (href) => (
              <a
                key={href}
                href={href}
                className="text-beige-600 hover:text-sage-400 text-xs font-light tracking-widest uppercase transition-colors duration-300"
              >
                {href.replace("#", "").replace("-", " ")}
              </a>
            )
          )}
        </nav>

        {/* Copyright */}
        <p className="text-beige-700 text-xs font-light">
          © {year} Juan Manuel. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
