import { useId, type ComponentProps, type ReactNode } from "react";

const control =
  "w-full rounded-lg border bg-white px-4 py-3 text-base text-night transition placeholder:text-slate/60 focus:border-electric focus:outline-2 focus:outline-offset-0 focus:outline-electric/40";

type Common = { name: string; label: string; error?: string; hint?: string; optional?: boolean; wide?: boolean };

function Wrapper({ id, label, error, hint, optional, wide, children }: Common & { id: string; children: ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-1.5 block font-bold text-night">{label}{optional && <span className="font-normal text-slate"> (opcional)</span>}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}

// El id es único por formulario: la portada muestra dos con campos del mismo nombre.
const aria = (id: string, { name, error, hint, optional }: Common) => ({
  id,
  name,
  "aria-required": !optional,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined,
  className: `${control} ${error ? "border-danger" : "border-[#8596a9]"}`,
});

const split = <T extends Common>({ name, label, error, hint, optional, wide, ...rest }: T) => ({ common: { name, label, error, hint, optional, wide }, rest });

export function TextField(props: Common & Omit<ComponentProps<"input">, "name">) {
  const id = useId();
  const { common, rest } = split(props);
  return <Wrapper id={id} {...common}><input {...rest} {...aria(id, common)} /></Wrapper>;
}
export function TextArea(props: Common & Omit<ComponentProps<"textarea">, "name">) {
  const id = useId();
  const { common, rest } = split(props);
  return <Wrapper id={id} {...common}><textarea rows={4} {...rest} {...aria(id, common)} /></Wrapper>;
}
export function SelectField({ options, ...props }: Common & { options: readonly (readonly [string, string])[] } & Omit<ComponentProps<"select">, "name">) {
  const id = useId();
  const { common, rest } = split(props);
  return (
    <Wrapper id={id} {...common}>
      <select {...(rest.value === undefined && { defaultValue: "" })} {...rest} {...aria(id, common)}>
        <option value="" disabled>Selecciona una opción</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </Wrapper>
  );
}

export function Consent({ error, purpose }: { error?: string; purpose: string }) {
  const id = useId();
  return (
    <div>
      <label className="flex items-start gap-3 text-[0.95rem] leading-relaxed">
        <input type="checkbox" name="acepta_datos" aria-required="true" aria-invalid={error ? true : undefined} aria-describedby={error && id} className="mt-0.5 size-6 shrink-0 accent-deep" />
        <span>
          Autorizo a 361 SEGURIDAD a tratar mis datos personales para {purpose}, según la{" "}
          <a href="/tratamiento-de-datos" target="_blank" className="font-bold text-deep underline underline-offset-2">política de tratamiento de datos</a>.
        </span>
      </label>
      {error && <p id={id} className="mt-1.5 text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}

/** Campo trampa: invisible para las personas, tentador para los robots. */
export const Honeypot = () => (
  <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
    <label>Deja este campo vacío<input name="sitio_web" tabIndex={-1} autoComplete="off" /></label>
  </div>
);
