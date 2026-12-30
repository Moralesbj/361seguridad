import {
  BadgeCheck, Cctv, ClipboardList, Clock, Compass, Eye, Fingerprint, Footprints, HeartHandshake, MonitorCog,
  Puzzle, Scale, ShieldCheck, Target, UserCheck, type LucideIcon,
} from "lucide-react";

/** `place` es el valor de "Tipo de instalación" que se deja elegido en la cotización. */
export const sectors = [
  { title: "Conjuntos residenciales", place: "residencial", image: "/images/sector-conjuntos.jpg", alt: "Edificio de apartamentos al atardecer", text: "Convivencia tranquila para residentes, visitantes y administración." },
  { title: "Centros comerciales", place: "comercial", image: "/images/sector-comercial.jpg", alt: "Interior de un centro comercial de varios niveles", text: "Presencia visible y trato amable en espacios de alta circulación." },
  { title: "Empresas y oficinas", place: "oficina", image: "/images/sector-empresas.jpg", alt: "Edificio corporativo de vidrio que refleja la ciudad", text: "Ingreso ordenado de empleados, visitantes y proveedores." },
  { title: "Bodegas y centros logísticos", place: "bodega", image: "/images/sector-bodegas.jpg", alt: "Pasillo de una bodega con estanterías altas", text: "Control sobre la mercancía que entra, permanece y sale." },
  { title: "Obras de construcción", place: "obra", image: "/images/sector-obras.jpg", alt: "Trabajadores en una obra vista desde arriba", text: "Cuidado de materiales, equipos y accesos en cada etapa." },
  { title: "Instituciones educativas", place: "educativa", image: "/images/sector-educacion.jpg", alt: "Campus con edificios modernos y zonas verdes", text: "Entornos protegidos para estudiantes, docentes y familias." },
  { title: "Instalaciones industriales", place: "industrial", image: "/images/sector-industria.jpg", alt: "Línea de producción dentro de una planta", text: "Vigilancia coordinada con los procedimientos de la planta." },
  { title: "Eventos y espacios especiales", place: "evento", image: "/images/sector-eventos.jpg", alt: "Público en un evento con luces azules", text: "Organización de accesos y acompañamiento al público." },
];

export type TechItem = { title: string; text: string; icon: LucideIcon; image: string; alt: string };
export const technology: TechItem[] = [
  { title: "Monitoreo mediante cámaras de seguridad", text: "Observación de los puntos que más importan dentro de la instalación.", icon: Cctv, image: "/images/tec-camaras.jpg", alt: "Cámara de seguridad sobre una fachada azul" },
  { title: "Control de acceso", text: "Registro y verificación de quién entra, quién sale y a dónde se dirige.", icon: Fingerprint, image: "/images/tec-acceso.jpg", alt: "Teclado numérico de control de acceso" },
  { title: "Supervisión operativa", text: "Seguimiento al cumplimiento de las consignas de cada puesto.", icon: Eye, image: "/images/supervision.jpg", alt: "Supervisor con una tableta" },
  { title: "Gestión de novedades", text: "Cada situación se reporta, se escala y queda registrada.", icon: ClipboardList, image: "/images/tec-novedades.jpg", alt: "Persona registrando información en una tableta" },
  { title: "Seguimiento de rondas", text: "Recorridos definidos por puntos, horarios y responsables.", icon: Footprints, image: "/images/tec-rondas.jpg", alt: "Vigilante en un recorrido por un espacio abierto" },
  { title: "Medios tecnológicos de seguridad", text: "Operadores que trabajan con los sistemas disponibles en el servicio.", icon: MonitorCog, image: "/images/tec-medios.jpg", alt: "Operador frente a monitores con imágenes de cámaras" },
];

export const reasons: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Compromiso con la seguridad", text: "Lo que nos confías se cuida con la seriedad que merece, todos los días.", icon: ShieldCheck },
  { title: "Personal seleccionado y capacitado", text: "Buscamos personas idóneas para cada cargo y para cada puesto.", icon: UserCheck },
  { title: "Atención oportuna", text: "Escuchamos primero y respondemos con claridad sobre los pasos que siguen.", icon: Clock },
  { title: "Supervisión y seguimiento", text: "El servicio se revisa después de iniciar, no solo antes de firmar.", icon: ClipboardList },
  { title: "Soluciones adaptadas a cada cliente", text: "Una bodega y un colegio no se protegen igual. La propuesta parte de tu caso.", icon: Puzzle },
  { title: "Responsabilidad y profesionalismo", text: "Trato respetuoso, presentación cuidada y discreción con tu información.", icon: Scale },
];

/** Textos institucionales: borrador para que la empresa los reemplace por los propios. */
export const about = {
  intro: "361 SEGURIDAD trabaja para proteger a las personas y los bienes que nuestros clientes nos confían. Creemos en una seguridad cercana: firme cuando hace falta y respetuosa siempre.",
  history: "Detrás de cada puesto de vigilancia hay personas que cuidan a otras personas. Con esa idea construimos nuestra empresa y elegimos a quienes hacen parte de ella.",
  mission: "Prestar soluciones de seguridad privada que den tranquilidad a personas, empresas e instituciones, con un equipo humano comprometido y un servicio ajustado a cada necesidad.",
  vision: "Ser una empresa reconocida por la confianza de sus clientes, el bienestar de sus colaboradores y la calidad de su servicio.",
  values: [
    { title: "Confianza", icon: HeartHandshake },
    { title: "Responsabilidad", icon: BadgeCheck },
    { title: "Vocación de servicio", icon: Compass },
    { title: "Disciplina", icon: Target },
  ] as { title: string; icon: LucideIcon }[],
};
