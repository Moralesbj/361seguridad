import Image from "next/image";
import { company } from "@/config/company";

export function Logo({ size = 52, priority = false }: { size?: number; priority?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image src={company.logo} alt="" width={size} height={size} unoptimized loading={priority ? "eager" : "lazy"} />
      <span className="text-[1.05rem] font-extrabold leading-none tracking-tight text-white [font-stretch:115%]">{company.name}</span>
    </span>
  );
}
