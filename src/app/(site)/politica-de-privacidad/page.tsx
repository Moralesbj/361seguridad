import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, PrivacyChannel, responsible } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Política de privacidad", alternates: { canonical: "/politica-de-privacidad" } };

export default function Privacy() {
  return (
    <LegalPage title="Política de privacidad">
      <p>Aquí explicamos qué información se genera cuando visitas este sitio, operado por {responsible}.</p>
      <h2>Información que tú nos das</h2>
      <p>Solo recibimos datos personales cuando envías un formulario. Su uso se describe en la <Link href="/tratamiento-de-datos">política de tratamiento de datos personales</Link>.</p>
      <h2>Información técnica</h2>
      <p>Para evitar envíos automáticos guardamos junto a cada formulario un código derivado de la dirección IP. Ese código no permite leer la dirección original. El proveedor de alojamiento también puede conservar registros técnicos de las visitas por seguridad.</p>
      <h2>Cookies</h2>
      <p>Las páginas públicas no instalan cookies de publicidad ni de analítica. Solo se usa una cookie de sesión para el personal que ingresa al panel administrativo.</p>
      <h2>Enlaces externos</h2>
      <p>Los enlaces a WhatsApp, mapas o redes sociales llevan a servicios de terceros, que aplican sus propias políticas.</p>
      <h2>Contacto</h2>
      <p>Si tienes preguntas sobre esta política, usa <PrivacyChannel />.</p>
    </LegalPage>
  );
}
