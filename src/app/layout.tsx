import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { company, siteUrl } from "@/config/company";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${company.name} | Seguridad privada para empresas y conjuntos residenciales`, template: `%s | ${company.name}` },
  description: "Vigilancia física, seguridad residencial, comercial e industrial, escoltas y operadores de medios tecnológicos. Solicita una cotización o postúlate a nuestro equipo.",
  openGraph: { type: "website", locale: "es_CO", siteName: company.name },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#011a38" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO" className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
