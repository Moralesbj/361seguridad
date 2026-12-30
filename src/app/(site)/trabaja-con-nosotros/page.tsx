import type { Metadata } from "next";
import { Recruitment } from "@/components/sections/Recruitment";
import { closedJobs, getHiddenCatalog } from "@/lib/store";

export const metadata: Metadata = {
  title: "Trabaja con nosotros",
  description: "Vacantes para vigilantes, supervisores, escoltas, operadores de medios tecnológicos y personal administrativo. Envía tu hoja de vida en línea.",
  alternates: { canonical: "/trabaja-con-nosotros" },
};

export default async function JobsPage() {
  return <Recruitment as="h1" closed={closedJobs(await getHiddenCatalog())} />;
}
