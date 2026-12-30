"use client";

import { Check, FileText, IdCard, LoaderCircle, Phone, ShieldCheck, Upload } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { options } from "@/lib/options";
import { applicationSchema, checkPdf, fieldErrors, type FieldErrors } from "@/lib/validation";
import { Consent, Honeypot, SelectField, TextArea, TextField } from "./Field";
import { FormMessage, FormSuccess } from "./FormStatus";
import { focusFirstError, useSubmit } from "./useSubmit";

const steps = [
  { title: "Tus datos", icon: IdCard, hint: "Cargo e identificación", fields: ["cargo", "nombres", "tipo_documento", "numero_documento", "fecha_nacimiento"] },
  { title: "Contacto", icon: Phone, hint: "Dónde encontrarte", fields: ["celular", "correo", "ciudad", "direccion"] },
  { title: "Experiencia", icon: ShieldCheck, hint: "Lo que sabes hacer", fields: ["nivel_educativo", "tiempo_experiencia", "experiencia_laboral", "formacion", "acreditaciones", "disponibilidad"] },
  { title: "Hoja de vida", icon: FileText, hint: "Adjunta tu PDF", fields: ["cv", "acepta_datos"] },
];

type Props = { role: string; onRole: (slug: string) => void; roles: readonly (readonly [string, string])[] };

/** Cuatro pasos cortos. Todos siguen montados, así volver atrás no borra nada. */
export function JobApplicationForm({ role, onRole, roles }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const { status, message, setMessage, errors, setErrors, send, clear, reset } = useSubmit("/api/postulaciones");
  const isLast = step === steps.length - 1;

  function validate(data: FormData): FieldErrors {
    const parsed = applicationSchema.safeParse(Object.fromEntries([...data].filter(([, v]) => typeof v === "string")));
    const found = parsed.success ? {} : fieldErrors(parsed.error);
    const cv = checkPdf(data.get("cv") as File | null);
    return cv ? { ...found, cv } : found;
  }
  function show(found: FieldErrors) {
    const first = steps.findIndex((s) => s.fields.some((f) => f in found));
    if (first >= 0) setStep(first);
    setErrors(found);
    focusFirstError(form.current, found);
  }
  function go(to: number) {
    setMessage("");
    setStep(to);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "center" });
    });
  }
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const all = validate(data);
    if (!isLast) {
      const here = Object.fromEntries(Object.entries(all).filter(([k]) => steps[step].fields.includes(k)));
      if (Object.keys(here).length) return show(here);
      setErrors({});
      return go(step + 1);
    }
    if (Object.keys(all).length) return show(all);
    const rejected = await send(data);
    if (rejected && Object.keys(rejected).length) show(rejected);
  }

  if (status === "sent") {
    return (
      <FormSuccess title="Tu postulación quedó registrada" action={<Button variant="quiet" onClick={() => { reset(); setStep(0); setFile(null); onRole(""); }}>Enviar otra postulación</Button>}>
        Recibimos tu hoja de vida. Si tu perfil avanza en el proceso, te contactaremos al celular o correo que registraste.
      </FormSuccess>
    );
  }

  const panel = (i: number) => ({ hidden: i !== step, className: i === step ? "step-in grid gap-5 sm:grid-cols-2" : "hidden" });
  return (
    <form ref={form} onSubmit={onSubmit} onChange={(e) => clear((e.target as unknown as HTMLInputElement).name)} noValidate aria-label="Formulario de postulación" className="relative overflow-hidden rounded-3xl bg-white shadow-[0_40px_90px_-45px_rgb(1_26_56/.6)] lg:grid lg:grid-cols-[21rem_1fr]">
      <Honeypot />
      <aside className="on-dark relative isolate hidden overflow-hidden bg-night p-9 text-white lg:flex lg:flex-col">
        <Image src="/images/equipo-3.jpg" alt="" fill sizes="21rem" className="-z-20 object-cover object-[50%_60%] saturate-[.35]" />
        <div className="absolute inset-0 -z-10 bg-electric/25" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-night via-night/80 to-night/35" />
        <p className="text-2xl leading-tight font-bold [font-stretch:112%]">Tu postulación</p>
        <ol className="mt-8">
          {steps.map((s, i) => {
            const finished = i < step;
            const Icon = finished ? Check : s.icon;
            return (
              <li key={s.title} aria-current={i === step ? "step" : undefined} className={`relative pb-8 last:pb-0 not-last:before:absolute not-last:before:top-12 not-last:before:bottom-1 not-last:before:left-[1.4rem] not-last:before:w-0.5 not-last:before:rounded-full not-last:before:transition-colors not-last:before:duration-500 ${finished ? "not-last:before:bg-cyan" : "not-last:before:bg-white/20"}`}>
                <button type="button" disabled={!finished} onClick={() => go(i)} className="flex items-center gap-4 text-left enabled:hover:text-cyan disabled:cursor-default">
                  <span className={`grid size-[2.9rem] shrink-0 place-items-center rounded-full transition duration-500 ${i === step ? "bg-cyan text-night shadow-[0_0_30px_rgb(98_177_217/.6)]" : finished ? "bg-electric text-white" : "bg-white/12 text-white/80"}`}><Icon size={20} aria-hidden="true" /></span>
                  <span><span className="block font-bold">{s.title}</span><span className="block text-sm text-white/75">{s.hint}</span></span>
                </button>
              </li>
            );
          })}
        </ol>
      </aside>
      <div className="p-6 sm:p-9 lg:p-12">
      <div className="mb-7">
        <div className="mb-5 flex gap-1.5 lg:hidden" aria-hidden="true">{steps.map((s, i) => <span key={s.title} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-electric" : "bg-line"}`} />)}</div>
        <h3 ref={heading} tabIndex={-1} className="text-2xl text-night outline-none! sm:text-3xl">{steps[step].title}</h3>
        <p className="mt-1">Paso {step + 1} de {steps.length}</p>
      </div>

      <div {...panel(0)}>
        <SelectField name="cargo" label="Cargo al que deseas postularte" options={roles} value={role} onChange={(e) => onRole(e.target.value)} error={errors.cargo} wide />
        <TextField name="nombres" label="Nombres y apellidos" autoComplete="name" error={errors.nombres} wide />
        <SelectField name="tipo_documento" label="Tipo de documento" options={options.tipo_documento} error={errors.tipo_documento} />
        <TextField name="numero_documento" label="Número de documento" inputMode="text" autoComplete="off" error={errors.numero_documento} />
        <TextField name="fecha_nacimiento" label="Fecha de nacimiento" type="date" autoComplete="bday" error={errors.fecha_nacimiento} wide />
      </div>
      <div {...panel(1)}>
        <TextField name="celular" label="Número de celular" type="tel" inputMode="tel" autoComplete="tel-national" error={errors.celular} />
        <TextField name="correo" label="Correo electrónico" type="email" autoComplete="email" error={errors.correo} />
        <TextField name="ciudad" label="Ciudad de residencia" autoComplete="address-level2" error={errors.ciudad} wide />
        <TextField name="direccion" label="Dirección" autoComplete="street-address" error={errors.direccion} wide />
      </div>
      <div {...panel(2)}>
        <SelectField name="nivel_educativo" label="Nivel educativo" options={options.nivel_educativo} error={errors.nivel_educativo} />
        <SelectField name="tiempo_experiencia" label="Tiempo de experiencia en seguridad" options={options.tiempo_experiencia} error={errors.tiempo_experiencia} />
        <TextArea name="experiencia_laboral" label="Experiencia laboral" placeholder="Empresas, cargos y tiempo en cada uno" error={errors.experiencia_laboral} wide />
        <TextArea name="formacion" label="Formación o cursos relacionados" rows={3} optional error={errors.formacion} wide />
        <SelectField name="acreditaciones" label="Acreditaciones y credenciales" options={options.acreditaciones} error={errors.acreditaciones} />
        <SelectField name="disponibilidad" label="Disponibilidad laboral" options={options.disponibilidad} error={errors.disponibilidad} />
      </div>
      <div {...panel(3)}>
        <div className="sm:col-span-2">
          <p id="cv-label" className="mb-1.5 font-bold text-night">Hoja de vida en PDF</p>
          <label className={`relative flex min-h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 text-center transition hover:border-electric hover:bg-mist has-focus-visible:border-electric has-focus-visible:outline-3 has-focus-visible:outline-electric/40 ${errors.cv ? "border-danger" : "border-[#8596a9]"}`}>
            {file ? <FileText size={30} className="text-electric" aria-hidden="true" /> : <Upload size={30} className="text-electric" aria-hidden="true" />}
            <span className="max-w-full font-bold break-words text-night">{file ? file.name : "Elegir archivo PDF"}</span>
            <span className="text-sm">{file ? `${Math.max(0.1, file.size / 1048576).toFixed(1).replace(".", ",")} MB. Toca para cambiarlo.` : "Tamaño máximo: 4 MB"}</span>
            <input type="file" name="cv" accept="application/pdf,.pdf" aria-labelledby="cv-label" aria-required="true" aria-invalid={errors.cv ? true : undefined} aria-describedby={errors.cv && "cv-error"} onChange={(e) => { const f = e.target.files?.[0]; setFile(f ? { name: f.name, size: f.size } : null); }} className="absolute inset-0 cursor-pointer opacity-0" />
          </label>
          {errors.cv && <p id="cv-error" className="mt-1.5 text-sm font-medium text-danger">{errors.cv}</p>}
        </div>
        <div className="sm:col-span-2"><Consent error={errors.acepta_datos} purpose="evaluar mi postulación en procesos de selección" /></div>
      </div>

      <div className="mt-6"><FormMessage>{message}</FormMessage></div>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {step > 0 ? <Button type="button" variant="quiet" onClick={() => go(step - 1)}>Volver</Button> : <span />}
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? <><LoaderCircle size={18} className="animate-spin" aria-hidden="true" />Enviando</> : isLast ? "Enviar postulación" : "Continuar"}
        </Button>
      </div>
      </div>
    </form>
  );
}
