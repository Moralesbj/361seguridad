import type { Metadata } from "next";
import { LegalPage, PrivacyChannel, responsible } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Tratamiento de datos personales", alternates: { canonical: "/tratamiento-de-datos" } };

export default function DataPolicy() {
  return (
    <LegalPage title="Política de tratamiento de datos personales">
      <p>Esta política explica cómo tratamos los datos que nos entregas en este sitio, de acuerdo con la Ley 1581 de 2012 de Colombia y las normas que la reglamentan.</p>
      <h2>Responsable del tratamiento</h2>
      <p>{responsible}.</p>
      <h2>Qué datos recogemos y para qué</h2>
      <ul>
        <li><strong>Solicitudes de cotización:</strong> nombre, contacto, correo, teléfono, ciudad y descripción de la necesidad. Los usamos para responder la solicitud y preparar una propuesta.</li>
        <li><strong>Postulaciones laborales:</strong> identificación, fecha de nacimiento, datos de contacto y residencia, formación, experiencia, acreditaciones y hoja de vida. Los usamos para evaluar tu perfil en procesos de selección y comunicarnos contigo.</li>
      </ul>
      <p>No incluyas en tu hoja de vida datos sensibles que no hagan falta para el cargo, como información de salud, creencias u orientación política. No estás obligado a entregarlos.</p>
      <h2>Cómo los protegemos</h2>
      <p>Las hojas de vida se guardan en un espacio privado y solo las consulta el personal autorizado. No publicamos ni vendemos tus datos. Los proveedores tecnológicos que alojan la información actúan por encargo nuestro.</p>
      <h2>Cuánto tiempo los conservamos</h2>
      <p>Los conservamos mientras sean necesarios para la finalidad autorizada o mientras una norma nos obligue a hacerlo. Después los eliminamos.</p>
      <h2>Tus derechos</h2>
      <ul>
        <li>Conocer, actualizar y corregir tus datos.</li>
        <li>Pedir prueba de la autorización que nos diste.</li>
        <li>Saber qué uso les hemos dado.</li>
        <li>Revocar la autorización o pedir que los eliminemos, cuando no exista un deber legal de conservarlos.</li>
        <li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li>
      </ul>
      <h2>Cómo ejercerlos</h2>
      <p>Escríbenos a <PrivacyChannel /> con tu nombre, tu documento y lo que solicitas. Respondemos las consultas en un máximo de diez días hábiles y los reclamos en quince días hábiles, prorrogables en los casos que prevé la ley.</p>
    </LegalPage>
  );
}
