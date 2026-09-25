import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PageIntro, PageShell } from "./PageShell";

export const instHead = (title: string, description: string, path: string) => ({
  meta: [
    { title: `${title} | 7X Madeira e Ferragens` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — 7X Madeira e Ferragens` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  links: [{ rel: "canonical", href: path }],
});

export function InstPage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <PageShell>
      <PageIntro eyebrow={eyebrow} title={title}>{intro}</PageIntro>
      {children}
    </PageShell>
  );
}

export function EmBreve({ texto }: { texto: string }) {
  return (
    <section className="section-7x">
      <div className="container-7x max-w-2xl text-center">
        <p className="text-muted-foreground">{texto}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/orcamento" className="btn-7x btn-primary-7x">Solicitar orçamento</Link>
          <Link to="/loja" className="btn-7x btn-outline-7x">Ir para a loja</Link>
        </div>
      </div>
    </section>
  );
}
