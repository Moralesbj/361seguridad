import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, TiktokIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { company, showMissing, whatsappLink } from "@/config/company";

type Row = { icon: LucideIcon | ComponentType<{ size?: number }>; label: string; value: string | null; href?: string | null };

export function Contact() {
  const map = company.mapUrl ?? (company.address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`);
  const rows: Row[] = [
    { icon: Phone, label: "Teléfono", value: company.phone, href: company.phone && `tel:${company.phone.replace(/[^\d+]/g, "")}` },
    { icon: WhatsAppIcon, label: "WhatsApp", value: company.whatsapp && `+${company.whatsapp}`, href: whatsappLink() },
    { icon: Mail, label: "Correo electrónico", value: company.email, href: company.email && `mailto:${company.email}` },
    { icon: MapPin, label: "Dirección", value: company.address },
    { icon: MapPin, label: "Ubicación", value: map ? "Ver en el mapa" : null, href: map },
    { icon: Clock, label: "Horario de atención", value: company.hours },
  ];
  const shown = rows.filter((r) => r.value || showMissing);
  const social = [
    { name: "Facebook", icon: FacebookIcon, href: company.social.facebook },
    { name: "Instagram", icon: InstagramIcon, href: company.social.instagram },
    { name: "LinkedIn", icon: LinkedinIcon, href: company.social.linkedin },
    { name: "TikTok", icon: TiktokIcon, href: company.social.tiktok },
  ].filter((s) => s.href || showMissing);

  return (
    <section id="contacto" className="on-dark relative isolate bg-night py-16 text-white lg:py-24">
      <div className="grid-lines absolute inset-0 -z-10" />
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-14 wide:gap-20">
        <Reveal>
          <h2 className="h-section">Hablemos de lo que necesitas proteger</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">Déjanos tus datos en el formulario y te contactamos.</p>
          <ButtonLink href="/#solicitar-servicio" variant="bright" className="mt-7">Solicitar cotización</ButtonLink>
          {social.length > 0 && (
            <ul className="mt-9 flex gap-3" aria-label="Redes sociales">
              {social.map(({ name, icon: Icon, href }) => (
                <li key={name}>
                  {href
                    ? <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="grid size-12 place-items-center rounded-full bg-white/10 text-white transition duration-300 hover:-translate-y-1 hover:bg-cyan hover:text-night"><Icon /></a>
                    : <span title={`${name} sin configurar`} className="grid size-12 place-items-center rounded-full border border-dashed border-white/35 text-white/50"><Icon /></span>}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
        {shown.length > 0 && (
          <Reveal>
            <Spotlight as="dl" className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {shown.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="glow flex gap-4 rounded-2xl border border-white/12 bg-white/[.045] p-5 transition duration-500 hover:-translate-y-1 hover:bg-white/[.08] lg:p-6">
                  <span className="mt-0.5 text-cyan"><Icon size={24} /></span>
                  <div className="min-w-0">
                    <dt className="text-[0.95rem] text-white/75">{label}</dt>
                    <dd className="mt-1 text-lg font-bold break-words">
                      {value ? (href ? <a href={href} className="relative z-4 underline decoration-cyan/50 underline-offset-4 transition hover:decoration-cyan" {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{value}</a> : value) : <span className="text-base font-normal text-white/65 italic">Por configurar</span>}
                    </dd>
                  </div>
                </div>
              ))}
            </Spotlight>
          </Reveal>
        )}
      </div>
    </section>
  );
}
