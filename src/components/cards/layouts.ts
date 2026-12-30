/**
 * Mosaicos por sección. Cada pantalla tiene su propia composición y todas
 * cierran sin huecos; si el panel oculta una pieza, se usa la rejilla `even`.
 *
 *   md (768)      2 columnas
 *   lg (1024)     3 columnas
 *   wide (1440)   4 columnas
 */
export const even = "grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5 wide:grid-cols-4";

/**
 * wide  A A B E     lg  A A E     md  A A
 *       A A C E         A A E         B E
 *       D F G H         B C D         C E
 *                       F G H         D F / G H
 */
export const servicesGrid = "grid gap-4 md:auto-rows-[minmax(18rem,auto)] md:grid-cols-2 lg:auto-rows-[minmax(17.5rem,auto)] lg:grid-cols-3 lg:gap-5 wide:auto-rows-[minmax(19rem,auto)] wide:grid-cols-4";
export const serviceSpots: Record<string, string> = {
  "vigilancia-fisica": "md:col-span-2 lg:row-span-2",
  "seguridad-residencial": "md:col-start-1 md:row-start-2 lg:row-start-3 wide:col-start-3 wide:row-start-1",
  "seguridad-comercial": "md:col-start-1 md:row-start-3 lg:col-start-2 wide:col-start-3 wide:row-start-2",
  escoltas: "md:col-start-2 md:row-start-2 md:row-span-2 lg:col-start-3 lg:row-start-1 wide:col-start-4",
};

/** wide  V V S E / O C A X     lg  V V S / E O C / A X X     md  V V / S E / O C / A X */
export const jobsGrid = "grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5 wide:grid-cols-4";
