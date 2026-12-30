"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { navigation } from "./Header.nav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useGSAP(() => {
    gsap.fromTo(progress.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  }, { dependencies: [path], revertOnUpdate: true });

  // Marca en el menú la sección que cruza el centro de la pantalla.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)), { rootMargin: "-50% 0px -50% 0px" });
    document.querySelectorAll("main > section").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [path]);
  const isActive = (href: string) => (path === "/" ? section === (href.startsWith("/#") ? href.slice(2) : href.slice(1)) : path === href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 72rem)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50">
      {/* El desenfoque va en su propia capa: en el header recortaría el menú móvil. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b bg-origin-border transition duration-500 ${
          open ? "border-white/10 bg-night" : scrolled ? "border-white/10 bg-night/92 backdrop-blur-xl" : "border-transparent bg-linear-to-b from-night/80 to-transparent"
        }`}
      />
      <div className={`shell relative flex items-center justify-between transition-[height] duration-500 ${scrolled ? "h-[4.5rem]" : "h-[5.5rem]"}`}>
        <Link href="/" aria-label="361 SEGURIDAD, ir al inicio" onClick={() => setOpen(false)}>
          <Logo priority />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-7 nav:flex">
          {navigation.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "location" : undefined} className="relative py-2 text-[0.94rem] font-medium text-white/85 transition hover:text-white after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:text-white aria-[current]:after:scale-x-100">
              {n.label}
            </Link>
          ))}
          <ButtonLink href="/#solicitar-servicio" variant="bright" className="min-h-11! px-5!">Solicitar servicio</ButtonLink>
        </nav>
        <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-movil" aria-label={open ? "Cerrar menú" : "Abrir menú"} className="grid size-12 place-items-center rounded-full border border-white/25 text-white nav:hidden">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div ref={progress} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-corporate to-cyan" />
      <AnimatePresence>
        {open && (
          <m.nav
            id="menu-movil"
            aria-label="Menú"
            initial={{ clipPath: "circle(0% at 92% 0%)" }}
            animate={{ clipPath: "circle(150% at 92% 0%)" }}
            exit={{ clipPath: "circle(0% at 92% 0%)" }}
            transition={{ duration: 0.55, ease: [0.6, 0, 0.2, 1] }}
            className="relative flex h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto bg-night px-5 pb-8 sm:px-8 nav:hidden"
          >
            {navigation.map((n, i) => (
              <m.div key={n.href} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06 }}>
              <Link href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 text-2xl font-bold text-white [font-stretch:112%]">
                {n.label}
              </Link>
              </m.div>
            ))}
            <ButtonLink href="/#solicitar-servicio" variant="bright" className="mt-8" onClick={() => setOpen(false)}>Solicitar servicio</ButtonLink>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
