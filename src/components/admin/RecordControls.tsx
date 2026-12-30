"use client";

import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { changeStatus, removeRecord } from "@/app/admin/actions";
import type { Kind } from "@/lib/store/types";

type Props = { kind: Kind; id: string; estado: string; name: string; states: readonly (readonly [string, string])[] };

export function RecordControls({ kind, id, estado, name, states }: Props) {
  const [pending, start] = useTransition();
  const [failed, setFailed] = useState(false);
  const run = (fn: () => Promise<void>) => start(async () => {
    setFailed(false);
    try { await fn(); } catch { setFailed(true); }
  });
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="flex items-center gap-2 font-medium">Estado
        <select value={estado} disabled={pending} onChange={(e) => { const next = e.target.value; run(() => changeStatus(kind, id, next)); }} className="min-h-11 rounded-lg border border-[#8596a9] bg-white px-3 text-night">
          {states.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <button type="button" disabled={pending} onClick={() => { if (window.confirm(`¿Eliminar definitivamente el registro de ${name}? No se puede deshacer.`)) run(() => removeRecord(kind, id)); }} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 font-medium text-danger transition hover:bg-danger/10">
        <Trash2 size={18} aria-hidden="true" />Eliminar
      </button>
      {failed && <span role="alert" className="text-danger">No se guardó el cambio. Inténtalo de nuevo.</span>}
    </div>
  );
}
