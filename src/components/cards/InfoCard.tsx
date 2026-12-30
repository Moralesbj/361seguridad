import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const tones = {
  white: { box: "bg-white ring-1 ring-line/70 hover:ring-cyan hover:shadow-[0_24px_44px_-28px_rgb(1_26_56/.45)]", title: "text-night", text: "text-slate", icon: "text-electric" },
  mist: { box: "bg-mist hover:bg-white hover:ring-1 hover:ring-cyan hover:shadow-[0_24px_44px_-28px_rgb(1_26_56/.45)]", title: "text-night", text: "text-slate", icon: "text-electric" },
  navy: { box: "bg-night text-white hover:shadow-[0_28px_50px_-26px_rgb(5_131_198/.8)]", title: "text-white", text: "text-white/80", icon: "text-cream" },
};

type Props = {
  title: string;
  text?: string;
  icon?: LucideIcon;
  tone?: keyof typeof tones;
  size?: "sm" | "md" | "lg";
  /** `row` pone el icono al lado en móvil: menos alto, misma información. */
  layout?: "stack" | "row";
  children?: ReactNode;
  className?: string;
};

/** Tarjeta sobria para atributos, valores y textos institucionales. */
export function InfoCard({ title, text, icon: Icon, tone = "white", size = "md", layout = "stack", children, className = "" }: Props) {
  const t = tones[tone];
  const row = layout === "row";
  return (
    <article className={`group relative isolate flex h-full overflow-clip rounded-2xl transition duration-500 ease-guard hover:-translate-y-1 ${row ? "gap-4 sm:flex-col sm:gap-0" : "flex-col"} ${size === "sm" ? "p-4 sm:p-5" : size === "md" ? "p-6 lg:p-7" : "p-6 sm:p-8 lg:p-9"} ${t.box} ${className}`}>
      {Icon && <Icon size={size === "lg" ? 40 : 30} strokeWidth={1.5} aria-hidden="true" className={`shrink-0 transition-transform duration-500 ease-guard group-hover:scale-110 ${t.icon}`} />}
      <div className={row ? "sm:mt-auto sm:pt-8" : Icon ? "mt-auto pt-6" : ""}>
        <h3 className={`${t.title} ${size === "sm" ? "text-[0.92rem] [font-stretch:100%] sm:text-lg" : size === "md" ? "text-xl" : "text-2xl lg:text-[1.9rem]"}`}>{title}</h3>
        {text && <p className={`mt-2 leading-relaxed ${size === "lg" ? "text-lg" : ""} ${t.text}`}>{text}</p>}
      </div>
      {children}
    </article>
  );
}
