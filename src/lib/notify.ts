import "server-only";
import { siteUrl } from "@/config/company";

/**
 * Aviso por correo al administrador. Es un complemento: el registro ya está
 * guardado, así que un fallo aquí se anota pero no afecta a quien envió.
 */
export async function notifyAdmin(subject: string, lines: string[], path: string) {
  const { RESEND_API_KEY, NOTIFY_FROM, NOTIFY_TO } = process.env;
  if (!RESEND_API_KEY || !NOTIFY_FROM || !NOTIFY_TO) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: NOTIFY_FROM,
        to: NOTIFY_TO.split(",").map((s) => s.trim()),
        subject: subject.replace(/[\r\n]+/g, " "),
        text: [...lines, "", `Ver en el panel: ${siteUrl}${path}`].join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Resend respondió", res.status);
  } catch (e) {
    console.error("No se pudo enviar el aviso", e);
  }
}
