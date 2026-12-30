import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/company";
import { services } from "@/content/services";
import { getHiddenCatalog } from "@/lib/store";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const hidden = await getHiddenCatalog();
  const pages = ["", "/trabaja-con-nosotros", ...services.filter((s) => !hidden.has(`servicio:${s.slug}`)).map((s) => `/servicios/${s.slug}`), "/politica-de-privacidad", "/tratamiento-de-datos"];
  return pages.map((p) => ({ url: `${siteUrl}${p}` }));
}
