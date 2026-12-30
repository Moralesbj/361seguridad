"use client";

import { LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, type FormEvent, type RefObject } from "react";
import { Button } from "@/components/ui/Button";
import { options } from "@/lib/options";
import { fieldErrors, quoteSchema } from "@/lib/validation";
import { Consent, Honeypot, SelectField, TextArea, TextField } from "./Field";
import { FormMessage, FormSuccess } from "./FormStatus";
import { focusFirstError, useSubmit } from "./useSubmit";

/** Servicios y sectores enlazan con /?servicio=…#solicitar-servicio o /?instalacion=… */
function Preselect({ form }: { form: RefObject<HTMLFormElement | null> }) {
  const params = useSearchParams();
  useEffect(() => {
    for (const key of ["servicio", "instalacion"] as const) {
      const value = params.get(key);
      const select = form.current?.elements.namedItem(key) as HTMLSelectElement | null;
      if (value && select && options[key].some(([v]) => v === value)) select.value = value;
    }
  }, [params, form]);
  return null;
}

export function QuoteForm() {
  const form = useRef<HTMLFormElement>(null);
  const { status, message, setMessage, errors, setErrors, send, clear, reset } = useSubmit("/api/cotizaciones");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const parsed = quoteSchema.safeParse(Object.fromEntries(data));
    const found = parsed.success ? await send(data) : fieldErrors(parsed.error);
    if (!parsed.success) {
      setErrors(found!);
      setMessage("Revisa los campos marcados.");
    }
    if (found) focusFirstError(form.current, found);
  }

  if (status === "sent") {
    return (
      <FormSuccess title="Recibimos tu solicitud" action={<Button variant="quiet" onClick={reset}>Hacer otra solicitud</Button>}>
        Nuestro equipo la revisará y te contactará al teléfono o correo que nos dejaste.
      </FormSuccess>
    );
  }
  return (
    <form ref={form} onSubmit={onSubmit} onChange={(e) => clear((e.target as unknown as HTMLInputElement).name)} noValidate aria-label="Solicitud de cotización" className="border-beam relative rounded-3xl bg-white p-6 text-slate shadow-[0_40px_90px_-30px_rgb(5_131_198/.7)] sm:p-9">
      <Suspense><Preselect form={form} /></Suspense>
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="nombre" label="Nombre de la empresa o persona" autoComplete="organization" error={errors.nombre} wide />
        <TextField name="contacto" label="Nombre del contacto" autoComplete="name" error={errors.contacto} />
        <TextField name="telefono" label="Teléfono" type="tel" inputMode="tel" autoComplete="tel" error={errors.telefono} />
        <TextField name="correo" label="Correo electrónico" type="email" autoComplete="email" error={errors.correo} />
        <TextField name="ciudad" label="Ciudad" autoComplete="address-level2" error={errors.ciudad} />
        <SelectField name="servicio" label="Tipo de servicio" options={options.servicio} error={errors.servicio} />
        <SelectField name="instalacion" label="Tipo de instalación" options={options.instalacion} error={errors.instalacion} />
        <TextField name="puestos" label="Puestos de vigilancia aproximados" inputMode="numeric" optional error={errors.puestos} wide />
        <TextArea name="descripcion" label="¿Qué necesitas proteger?" placeholder="Por ejemplo: un conjunto de 3 torres con dos porterías" error={errors.descripcion} wide />
      </div>
      <div className="mt-6 space-y-6">
        <Consent error={errors.acepta_datos} purpose="responder esta solicitud" />
        <FormMessage>{message}</FormMessage>
        <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
          {status === "sending" ? <><LoaderCircle size={18} className="animate-spin" aria-hidden="true" />Enviando</> : "SOLICITAR COTIZACIÓN"}
        </Button>
      </div>
    </form>
  );
}
