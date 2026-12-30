import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { showMissing, whatsappLink } from "@/config/company";

export function WhatsAppButton() {
  const link = whatsappLink();
  const style = "fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-night shadow-[0_8px_28px_rgb(1_26_56/.35)] transition duration-300 hover:scale-105 sm:right-6 sm:bottom-6";
  if (link) return <a href={link} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className={style}><span aria-hidden="true" className="halo absolute inset-0 -z-10 rounded-full bg-[#25d366]/60" /><WhatsAppIcon size={28} /></a>;
  if (!showMissing) return null;
  return <a href="#contacto" aria-label="WhatsApp sin configurar" title="Falta el número: src/config/company.ts" className={`${style} opacity-60 grayscale`}><WhatsAppIcon size={28} /></a>;
}
