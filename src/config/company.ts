/**
 * Datos de la empresa. Es el único archivo que hay que editar para publicar
 * teléfono, WhatsApp, dirección, redes y textos institucionales.
 *
 * Un valor `null` significa "todavía no confirmado": en desarrollo se muestra
 * un aviso en su lugar y en producción ese dato simplemente no aparece.
 */
type Company = {
  name: string;
  description: string;
  logo: string;
  /** Razón social y NIT; se usan en las páginas legales y en el pie. */
  legalName: string | null;
  nit: string | null;
  phone: string | null;
  /** Solo dígitos, con indicativo de país. Ejemplo de formato: 573000000000 */
  whatsapp: string | null;
  whatsappMessage: string;
  email: string | null;
  address: string | null;
  /** Enlace "Compartir" de Google Maps. Sin él se busca por la dirección. */
  mapUrl: string | null;
  hours: string | null;
  social: { facebook: string | null; instagram: string | null; linkedin: string | null; tiktok: string | null };
  /** Fecha de la política de datos vigente; se guarda con cada autorización. */
  policyVersion: string;
};

export const company: Company = {
  name: "361 SEGURIDAD",
  description:
    "Soluciones integrales de seguridad privada para personas, empresas e instituciones.",
  logo: "/brand/logo.svg",
  legalName: null,
  nit: null,
  phone: null,
  whatsapp: null,
  whatsappMessage: "Hola, quiero información sobre los servicios de 361 SEGURIDAD.",
  email: null,
  address: null,
  mapUrl: null,
  hours: null,
  social: { facebook: null, instagram: null, linkedin: null, tiktok: null },
  policyVersion: "2026-12-30",
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** En desarrollo se señalan los datos que faltan; en producción se ocultan. */
export const showMissing = process.env.NODE_ENV !== "production";

export function whatsappLink(message = company.whatsappMessage) {
  return company.whatsapp ? `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}` : null;
}
