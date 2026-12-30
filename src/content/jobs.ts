import { Briefcase, Cctv, ClipboardCheck, ShieldCheck, UserRoundCheck, UsersRound, Waypoints, type LucideIcon } from "lucide-react";

export type Job = {
  slug: string;
  title: string;
  text: string;
  icon: LucideIcon;
  /** Borrador: Talento Humano debe confirmar los requisitos de cada cargo. */
  requirements: string[];
  /** Ciudad o zona. Sin confirmar, la tarjeta lo dice así. */
  location?: string;
  /** Por ejemplo "Tiempo completo". Solo aparece cuando está confirmado. */
  type?: string;
};

export const jobs: Job[] = [
  { slug: "vigilante", title: "Vigilantes", text: "Protección de instalaciones, control de acceso y atención a residentes, clientes y visitantes.", icon: ShieldCheck, requirements: ["Trato respetuoso con el público", "Acreditaciones de seguridad, si ya las tienes"] },
  { slug: "supervisor", title: "Supervisores de seguridad", text: "Seguimiento a los puestos, apoyo a los vigilantes y comunicación con el cliente.", icon: ClipboardCheck, requirements: ["Experiencia guiando equipos", "Facilidad para elaborar reportes"] },
  { slug: "escolta", title: "Escoltas", text: "Acompañamiento y protección de personas en sus desplazamientos.", icon: UserRoundCheck, requirements: ["Discreción y criterio", "Disponibilidad para desplazarte"] },
  { slug: "omt", title: "Operadores de medios tecnológicos (OMT)", text: "Monitoreo de cámaras, alarmas y plataformas de control.", icon: Cctv, requirements: ["Concentración frente a pantallas", "Manejo de computador"] },
  { slug: "coordinador", title: "Coordinadores operativos", text: "Programación de turnos, coordinación de equipos y solución de novedades.", icon: Waypoints, requirements: ["Organización de turnos y personal", "Comunicación clara con el equipo"] },
  { slug: "administrativo", title: "Personal administrativo", text: "Apoyo en talento humano, contabilidad, área comercial y servicio al cliente.", icon: Briefcase, requirements: ["Formación o experiencia en el área", "Manejo de herramientas de oficina"] },
  { slug: "otros", title: "Otros cargos de la operación", text: "¿Tu perfil no está en la lista? Envíanos tu hoja de vida y cuéntanos qué sabes hacer.", icon: UsersRound, requirements: ["Hoja de vida actualizada en PDF", "Ganas de aprender"] },
];
