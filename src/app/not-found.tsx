import { ButtonLink } from "@/components/ui/Button";
import { Ring } from "@/components/ui/Ring";

export default function NotFound() {
  return (
    <main className="on-dark relative isolate grid min-h-svh place-items-center overflow-hidden bg-night px-5 text-center text-white">
      <Ring className="absolute top-1/2 left-1/2 -z-10 w-[44rem] -translate-1/2 text-corporate/50" />
      <div>
        <h1 className="h-section">No encontramos esta página</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-white/80">Puede que el enlace haya cambiado o que el servicio ya no esté publicado.</p>
        <ButtonLink href="/" variant="bright" className="mt-8">Ir al inicio</ButtonLink>
      </div>
    </main>
  );
}
