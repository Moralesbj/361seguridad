import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[0.95rem] font-bold leading-tight transition duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[.97] disabled:pointer-events-none disabled:opacity-60";
const variants = {
  bright: "sheen bg-cyan text-night hover:bg-white hover:shadow-[0_0_36px_rgb(98_177_217/.45)]",
  solid: "sheen bg-deep text-white hover:bg-night hover:shadow-[0_10px_30px_-8px_rgb(5_131_198/.7)]",
  outline: "border border-white/45 text-white hover:border-cyan hover:bg-white/10",
  quiet: "border border-line text-slate hover:border-deep hover:text-deep",
};
type Variant = { variant?: keyof typeof variants };

export function ButtonLink({ variant = "solid", className = "", ...props }: ComponentProps<typeof Link> & Variant) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
export function Button({ variant = "solid", className = "", ...props }: ComponentProps<"button"> & Variant) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
