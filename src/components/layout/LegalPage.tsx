import Link from "next/link";
import type { ReactNode } from "react";
import { company } from "@/config/company";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const date = new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "UTC" }).format(new Date(company.policyVersion));
  return (
    <>
      <div className="on-dark bg-night pt-36 pb-14 text-white">
        <div className="shell"><h1 className="h-section max-w-3xl">{title}</h1><p className="mt-4 text-white/75">Versión del {date}</p></div>
      </div>
      <div className="shell py-14 lg:py-20">
        <div className="max-w-[44rem] space-y-4 text-lg leading-relaxed [&_a]:font-bold [&_a]:text-deep [&_a]:underline [&_h2]:pt-7 [&_h2]:text-2xl [&_h2]:text-night [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">{children}</div>
      </div>
    </>
  );
}

/** Canal para ejercer derechos: el correo de la empresa o, mientras no exista, la sección de contacto. */
export const PrivacyChannel = () =>
  company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : <Link href="/#contacto">los canales de la sección de contacto</Link>;

export const responsible = [company.legalName ?? company.name, company.nit && `NIT ${company.nit}`, company.address].filter(Boolean).join(", ");
