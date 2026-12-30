"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";
import { TextField } from "@/components/forms/Field";
import { FormMessage } from "@/components/forms/FormStatus";
import { Button } from "@/components/ui/Button";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, "");
  return (
    <form action={action} className="mt-6 space-y-5">
      <TextField name="correo" label="Correo" type="email" autoComplete="username" required />
      <TextField name="clave" label="Contraseña" type="password" autoComplete="current-password" required />
      <FormMessage>{error}</FormMessage>
      <Button type="submit" disabled={pending} className="w-full">{pending ? "Ingresando" : "Ingresar"}</Button>
    </form>
  );
}
