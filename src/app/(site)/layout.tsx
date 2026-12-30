import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MotionProvider } from "@/components/ui/Motion";

export const revalidate = 300;

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
      <a href="#contenido" className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-cyan px-5 py-3 font-bold text-night focus:translate-y-0">Saltar al contenido</a>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
      <WhatsAppButton />
    </MotionProvider>
  );
}
