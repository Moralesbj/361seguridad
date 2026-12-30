# 361 SEGURIDAD, sitio corporativo

Next.js (App Router), TypeScript, Tailwind CSS, GSAP, Framer Motion, React Three Fiber, Lucide y Supabase.

## Probar en este equipo

```
npm install
npm run dev
```

Sitio: http://localhost:3000. Panel: http://localhost:3000/admin

Sin Supabase, el archivo `.env.local` activa un modo de desarrollo que guarda todo en `.data/`. El correo y la contraseña del panel están en ese mismo archivo (`LOCAL_ADMIN_EMAIL` y `LOCAL_ADMIN_PASSWORD`). No lo uses con datos reales: no cifra la información.

## Antes de publicar

1. **Datos de la empresa:** completa `src/config/company.ts`. Lo que quede en `null` se señala en desarrollo y no aparece en producción. El botón de WhatsApp se activa al escribir el número.
2. **Logotipo:** `public/brand/logo.svg` es un emblema provisional. Pon el oficial en `public/brand/`, cambia `logo` en `company.ts` y reemplaza `icon.png`, `apple-icon.png` y `opengraph-image.jpg` en `src/app/`.
3. **Textos institucionales:** la misión, la visión, la historia y los valores están en `src/content/sections.ts` (`about`) como borrador.
4. **Textos legales:** `/politica-de-privacidad` y `/tratamiento-de-datos` son una base para revisión jurídica. Si cambian, actualiza `policyVersion`: se guarda con cada autorización.
5. **Fotografías:** son de archivo (ver `docs/creditos-fotografia.md`). Reemplázalas en `public/images` conservando el nombre.

## Conectar Supabase

1. Crea un proyecto y ejecuta `supabase/migrations/0001_init.sql` en el SQL Editor. Crea las tablas y el bucket privado `hojas-de-vida`.
2. En Authentication, desactiva el registro público y crea el usuario administrador.
3. Dale acceso al panel:
   ```sql
   insert into public.administradores (user_id)
   select id from auth.users where email = 'correo-del-administrador';
   ```
4. Define en el servidor las variables de `.env.example`, sin `LOCAL_*`. `IP_HASH_SECRET` es necesaria para limitar los envíos por conexión.
5. Avisos por correo (opcional): crea una cuenta en Resend y completa `RESEND_API_KEY`, `NOTIFY_FROM` y `NOTIFY_TO`. Sin ellas, las solicitudes solo se ven en el panel.

Si falta la base de datos, los formularios avisan que no se pudo enviar; nunca confirman un envío que no se guardó.

## Dónde está cada cosa

| Carpeta | Contenido |
|---|---|
| `src/config` | Datos de la empresa |
| `src/content` | Servicios, sectores, vacantes (requisitos, ubicación y tipo) y textos |
| `src/components/cards` | Tarjetas reutilizables (foto, información, vacante) y sus mosaicos por pantalla |
| `src/components/sections` | Secciones de la portada |
| `src/components/motion`, `three` | Animación por scroll y escena 3D |
| `src/components/forms` | Formularios de postulación y cotización |
| `src/app/admin` | Panel: postulaciones, cotizaciones, vacantes y servicios |
| `src/app/api` | Recepción de formularios y descarga de hojas de vida |
| `src/lib/store` | Almacenamiento: Supabase o disco local |

## Animación y 3D

- **GSAP** (`src/components/motion`) mueve lo que depende del scroll o del puntero. **Framer Motion** anima cambios de estado, como el menú. No deben controlar el mismo elemento.
- **Domo 3D** (`src/components/three`): solo se descarga en pantallas de 1024 px o más, con WebGL y sin ahorro de datos. En los demás casos queda el anillo dibujado.
- Con "reducir movimiento" activado no hay animaciones.
- `three` está fijado en 0.182 porque las versiones siguientes muestran un aviso de obsolescencia que viene de React Three Fiber.

## Seguridad

- Las tablas tienen RLS sin políticas: con las claves públicas no se puede leer ni escribir. Solo el servidor accede, después de comprobar que hay un administrador.
- Las hojas de vida se descargan únicamente con sesión. Se valida que el contenido sea PDF y que pese máximo 4 MB; no se analizan en busca de virus.
- Contra el spam: campo trampa, tiempo mínimo, verificación de origen y 5 envíos por hora por conexión. El límite usa `x-forwarded-for`, así que el alojamiento debe fijar esa cabecera (Vercel lo hace).

## Comprobaciones

```
npm run typecheck
npm run lint
npm test
npm run build
```
