"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

export const FormMessage = ({ children }: { children: string }) => (
  <div role="alert">
    {children && <p className="flex gap-3 rounded-lg border border-danger/40 bg-[#fdf1f0] p-4 text-[0.95rem] text-danger"><CircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden="true" />{children}</p>}
  </div>
);

export function FormSuccess({ title, children, action }: { title: string; children: ReactNode; action: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus(); ref.current?.scrollIntoView({ block: "center" }); }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="rounded-2xl bg-white p-8 text-slate shadow-[0_24px_60px_-20px_rgb(1_26_56/.35)] outline-none! sm:p-12">
      <CircleCheck size={52} strokeWidth={1.5} className="text-electric" aria-hidden="true" />
      <h3 className="mt-5 text-2xl text-night sm:text-3xl">{title}</h3>
      <p className="mt-3 text-lg leading-relaxed">{children}</p>
      <div className="mt-8">{action}</div>
    </div>
  );
}
