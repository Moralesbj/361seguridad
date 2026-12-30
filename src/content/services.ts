import { Building2, Cctv, ClipboardCheck, Factory, HardHat, ShieldCheck, Store, UserRoundCheck, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  /** Versión panorámica para la página del servicio, si la foto de la tarjeta es vertical. */
  cover?: string;
  /** Encuadre de la foto (object-position). */
  focus?: string;
  /** Una línea para la tarjeta; el resumen completo va en la página del servicio. */
  brief: string;
  summary: string;
  detail: string;
  /** Situaciones en las que suele pedirse. */
  uses: string[];
  /** Qué conviene tener a la mano para cotizar. */
  prepare: string[];
};

export const services: Service[] = [
  {
    slug: "vigilancia-fisica",
    title: "Vigilancia física",
    icon: ShieldCheck,
    image: "/images/vigilancia-fisica.jpg",
    imageAlt: "Vigilante uniformado de 361 SEGURIDAD tomando nota en una planilla",
    focus: "50% 6%",
    brief: "Presencia profesional en porterías, recepciones y recorridos.",
    summary: "Personal de vigilancia para conjuntos residenciales, empresas, instituciones y establecimientos comerciales.",
    detail: "Un vigilante presente en el lugar observa, orienta a quien llega y reacciona ante lo que se sale de lo normal. El número de puestos, los turnos y las funciones se definen según el sitio que necesitas proteger.",
    uses: ["Porterías y recepciones", "Recorridos por áreas comunes o perimetrales", "Atención y orientación de visitantes", "Cubrimiento de turnos diurnos o nocturnos"],
    prepare: ["Dirección y tipo de instalación", "Horarios que necesitas cubrir", "Cantidad de accesos", "Novedades de seguridad recientes"],
  },
  {
    slug: "seguridad-residencial",
    title: "Seguridad residencial",
    icon: Building2,
    image: "/images/seguridad-residencial.jpg",
    imageAlt: "Persona digitando una clave en la reja de entrada de una vivienda",
    brief: "Conjuntos cerrados, edificios y unidades.",
    summary: "Protección y control de acceso para conjuntos cerrados, edificios y unidades residenciales.",
    detail: "En un conjunto entran a diario residentes, visitantes, domicilios y contratistas. El servicio se organiza alrededor de ese movimiento y de las normas de convivencia que ya tiene la copropiedad.",
    uses: ["Registro de visitantes y vehículos", "Control de domicilios y contratistas", "Recorridos por zonas comunes y parqueaderos", "Comunicación con la administración"],
    prepare: ["Número de torres, casas o unidades", "Accesos peatonales y vehiculares", "Manual de convivencia o protocolos vigentes", "Equipos instalados: cámaras, citófonos, talanqueras"],
  },
  {
    slug: "seguridad-comercial",
    title: "Seguridad comercial",
    icon: Store,
    image: "/images/seguridad-comercial.jpg",
    imageAlt: "Vigilante con chaleco reflectivo dentro de un establecimiento comercial",
    focus: "50% 60%",
    brief: "Centros comerciales, supermercados y locales.",
    summary: "Soluciones de vigilancia para centros comerciales, supermercados, locales y establecimientos comerciales.",
    detail: "La vigilancia comercial cuida el inventario y a las personas sin volver incómoda la visita. Por eso combina presencia visible con un trato cordial hacia clientes y empleados.",
    uses: ["Puntos de entrada y salida", "Apoyo en apertura y cierre", "Zonas de carga y descargue", "Temporadas de alta afluencia"],
    prepare: ["Área del establecimiento", "Horario de atención al público", "Horas de mayor movimiento", "Zonas o productos más sensibles"],
  },
  {
    slug: "seguridad-industrial",
    title: "Seguridad industrial",
    icon: Factory,
    image: "/images/seguridad-industrial.jpg",
    imageAlt: "Planta industrial iluminada durante la noche",
    brief: "Plantas, bodegas y centros logísticos.",
    summary: "Protección de instalaciones industriales, bodegas, plantas de producción y centros logísticos.",
    detail: "Materias primas, maquinaria y mercancía en tránsito exigen saber quién entra, qué sale y a qué hora. El servicio se coordina con los procedimientos internos de la planta o la bodega.",
    uses: ["Control de ingreso de personal y contratistas", "Verificación de vehículos de carga", "Recorridos perimetrales", "Custodia de áreas restringidas"],
    prepare: ["Plano o descripción del perímetro", "Turnos de operación", "Procedimientos de ingreso y salida de carga", "Requisitos internos para contratistas"],
  },
  {
    slug: "seguridad-en-obras",
    title: "Seguridad en obras",
    icon: HardHat,
    image: "/images/seguridad-obras.jpg",
    imageAlt: "Personal con casco y chaleco revisando una construcción",
    brief: "Construcciones y proyectos inmobiliarios.",
    summary: "Vigilancia y control de acceso en construcciones, proyectos inmobiliarios y obras civiles.",
    detail: "Una obra cambia cada semana: aparecen accesos nuevos, llega material y rotan las cuadrillas. La vigilancia se ajusta al avance del proyecto y a los momentos en que el sitio queda solo.",
    uses: ["Control de ingreso de cuadrillas y proveedores", "Custodia de materiales y equipos", "Vigilancia nocturna y de fines de semana", "Registro de entrada y salida de maquinaria"],
    prepare: ["Ubicación y etapa de la obra", "Duración estimada", "Horario de trabajo", "Estado del cerramiento"],
  },
  {
    slug: "escoltas",
    title: "Escoltas",
    icon: UserRoundCheck,
    image: "/images/escolta-ciudad.jpg",
    cover: "/images/escolta-panoramica.jpg",
    imageAlt: "Escolta de traje oscuro, corbata y gafas con edificios corporativos al fondo",
    focus: "92% 22%",
    brief: "Acompañamiento y protección personal, según las autorizaciones aplicables.",
    summary: "Servicios de acompañamiento y protección personal, sujetos a las autorizaciones y modalidades aplicables.",
    detail: "El acompañamiento se planea a partir de la agenda, los trayectos y el nivel de exposición de la persona. Cada solicitud se revisa de forma reservada y está sujeta a las autorizaciones y modalidades aplicables.",
    uses: ["Desplazamientos de trabajo", "Agendas con varios destinos", "Asistencia a reuniones y eventos", "Acompañamiento temporal"],
    prepare: ["Ciudades y fechas", "Número de personas por acompañar", "Tipo de desplazamientos", "Un contacto para coordinar en reserva"],
  },
  {
    slug: "supervision-operativa",
    title: "Supervisión operativa",
    icon: ClipboardCheck,
    image: "/images/supervision.jpg",
    imageAlt: "Supervisor consultando información en una tableta",
    brief: "Seguimiento y control de cada puesto.",
    summary: "Supervisores encargados del seguimiento, control y verificación de los servicios de vigilancia.",
    detail: "El supervisor comprueba que lo acordado se cumpla en cada puesto y es el puente entre el cliente y el equipo de vigilancia cuando hay que corregir o ajustar algo.",
    uses: ["Verificación de puestos y consignas", "Seguimiento de novedades", "Acompañamiento a los vigilantes", "Comunicación con el cliente"],
    prepare: ["Puestos o sedes por supervisar", "Consignas actuales", "Forma en que prefieres recibir reportes", "Persona de contacto por sede"],
  },
  {
    slug: "operadores-de-medios-tecnologicos",
    title: "Operadores de medios tecnológicos (OMT)",
    icon: Cctv,
    image: "/images/omt.jpg",
    imageAlt: "Operador observando las imágenes de varias cámaras en una pantalla",
    brief: "Monitoreo de cámaras, alarmas y plataformas.",
    summary: "Monitoreo de sistemas de seguridad, cámaras, alarmas y plataformas de control.",
    detail: "Las cámaras sirven cuando alguien las está mirando. El operador observa los sistemas disponibles, identifica situaciones que requieren atención y avisa a quien debe actuar.",
    uses: ["Observación de cámaras", "Atención de señales de alarma", "Apoyo al control de acceso", "Registro de eventos"],
    prepare: ["Cantidad y tipo de cámaras", "Plataforma o grabador en uso", "Horario de monitoreo requerido", "Espacio disponible para el operador"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
