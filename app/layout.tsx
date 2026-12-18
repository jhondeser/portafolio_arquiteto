import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Juan Manuel — Arquitecto Urbanista",
  description:
    "Portfolio profesional de Juan Manuel, arquitecto urbanista especializado en sostenibilidad y diseño de ciudades en armonía con la naturaleza.",
  keywords: [
    "arquitecto",
    "urbanista",
    "sostenibilidad",
    "diseño urbano",
    "arquitectura sostenible",
  ],
  openGraph: {
    title: "Juan Manuel — Arquitecto Urbanista",
    description: "Ciudades en armonía con la naturaleza.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
