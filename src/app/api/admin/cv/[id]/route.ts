import { currentAdmin } from "@/lib/auth";
import { getStore } from "@/lib/store";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await currentAdmin())) return new Response("No autorizado", { status: 401 });
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response("No encontrado", { status: 404 });
  const cv = await getStore()?.readCv(id);
  if (!cv) return new Response("No encontrado", { status: 404 });
  const name = cv.nombres.normalize("NFD").replace(/[^\w ]/g, "").trim().replace(/\s+/g, "-") || "aspirante";
  return new Response(Buffer.from(cv.bytes), {
    headers: {
      "Content-Type": "application/pdf",
      // Descarga, no vista previa: el archivo lo sube un tercero y no debe abrirse en este dominio.
      "Content-Disposition": `attachment; filename="hoja-de-vida-${name}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
