import { describe, expect, it } from "vitest";
import { ageOn, applicationSchema, checkPdf, fieldErrors, looksLikePdf, MAX_PDF_BYTES, quoteSchema } from "@/lib/validation";
import { application, quote } from "./fixtures";

const errorsOf = (schema: typeof applicationSchema | typeof quoteSchema, data: object) => {
  const r = schema.safeParse(data);
  return r.success ? {} : fieldErrors(r.error);
};

describe("postulación", () => {
  it("acepta datos completos y normaliza celular, documento y correo", () => {
    const r = applicationSchema.parse({ ...application, celular: "+57 300 123 4567", numero_documento: "1.020.304", correo: " Ana@Correo.CO " });
    expect(r).toMatchObject({ celular: "3001234567", numero_documento: "1020304", correo: "ana@correo.co" });
  });
  it("marca todos los campos obligatorios vacíos con mensajes en español", () => {
    const e = errorsOf(applicationSchema, {});
    expect(Object.keys(e)).toHaveLength(15); // todos menos formación
    expect(Object.values(e).join()).not.toMatch(/invalid|expected|required/i);
  });
  it.each([
    ["celular", "6015551234"], ["celular", "300123"], ["correo", "ana@"], ["cargo", "presidente"],
    ["numero_documento", "12-34"], ["fecha_nacimiento", "2020-01-01"], ["fecha_nacimiento", "1990-02-31"], ["fecha_nacimiento", ""],
  ])("rechaza %s = %s", (k, v) => expect(errorsOf(applicationSchema, { ...application, [k]: v })).toHaveProperty(k));
  it("exige la autorización de datos", () => {
    const { acepta_datos: _, ...rest } = application;
    expect(errorsOf(applicationSchema, rest)).toHaveProperty("acepta_datos");
  });
  it("calcula la edad el día anterior y el día del cumpleaños", () => {
    expect(ageOn("2000-06-15", new Date(2018, 5, 14))).toBe(17);
    expect(ageOn("2000-06-15", new Date(2018, 5, 15))).toBe(18);
  });
});

describe("cotización", () => {
  it("deja los puestos opcionales y los convierte a número", () => {
    expect(quoteSchema.parse({ ...quote, puestos: "" }).puestos).toBeNull();
    expect(quoteSchema.parse(quote).puestos).toBe(3);
  });
  it.each(["0", "-2", "tres", "1.5"])("rechaza puestos = %s", (puestos) => expect(errorsOf(quoteSchema, { ...quote, puestos })).toHaveProperty("puestos"));
});

describe("PDF", () => {
  it("comprueba extensión, tamaño y presencia", () => {
    expect(checkPdf(null)).toMatch(/Adjunta/);
    expect(checkPdf({ name: "cv.docx", size: 10 })).toMatch(/PDF/);
    expect(checkPdf({ name: "cv.pdf", size: MAX_PDF_BYTES + 1 })).toMatch(/4 MB/);
    expect(checkPdf({ name: "CV.PDF", size: 10 })).toBeNull();
  });
  it("reconoce el contenido real", () => {
    expect(looksLikePdf(new TextEncoder().encode("%PDF-1.7"))).toBe(true);
    expect(looksLikePdf(new TextEncoder().encode("<html>"))).toBe(false);
  });
});
