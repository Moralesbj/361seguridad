"use client";

import { useEffect, useRef, useState } from "react";
import type { SubmitResponse } from "@/lib/submissions";
import type { FieldErrors } from "@/lib/validation";

export function useSubmit(url: string) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const started = useRef(0);
  useEffect(() => { started.current = performance.now(); }, []);

  async function send(form: FormData): Promise<FieldErrors | null> {
    form.set("ms", String(Math.round(performance.now() - started.current)));
    setStatus("sending");
    setMessage("");
    setErrors({});
    try {
      const res = await fetch(url, { method: "POST", body: form });
      const body = (await res.json()) as SubmitResponse;
      if (body.ok) {
        setStatus("sent");
        return null;
      }
      setErrors(body.errors ?? {});
      setMessage(body.message);
      setStatus("idle");
      return body.errors ?? {};
    } catch {
      setMessage("No pudimos enviar el formulario. Revisa tu conexión e inténtalo de nuevo; tus respuestas siguen aquí.");
      setStatus("idle");
      return {};
    }
  }
  const clear = (name: string) => setErrors((e) => (name in e ? Object.fromEntries(Object.entries(e).filter(([k]) => k !== name)) : e));
  return { status, message, setMessage, errors, setErrors, send, clear, reset: () => setStatus("idle") };
}

/** Lleva el foco al primer campo con error una vez pintado el mensaje. */
export function focusFirstError(form: HTMLFormElement | null, errors: FieldErrors) {
  requestAnimationFrame(() => {
    const field = [...(form?.elements ?? [])].find((el) => (el as HTMLInputElement).name in errors) as HTMLElement | undefined;
    field?.focus();
  });
}
