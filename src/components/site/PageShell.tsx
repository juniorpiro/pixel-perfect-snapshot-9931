import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-7x py-12 md:py-16">
        {eyebrow && <span className="eyebrow text-primary-foreground/80">{eyebrow}</span>}
        <h1 className="mt-2 text-3xl text-white md:text-4xl">{title}</h1>
        {children && <div className="mt-3 max-w-2xl text-white/75">{children}</div>}
      </div>
    </section>
  );
}
