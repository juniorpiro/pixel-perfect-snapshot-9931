import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { breadcrumbLd, PageIntro, PageShell, type Crumb } from "./PageShell";

export const instHead = (title: string, description: string, path: string, crumbs?: Crumb[]) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: path },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  links: [{ rel: "canonical", href: path }],
  scripts: crumbs ? [breadcrumbLd(crumbs)] : [],
});

export function InstPage({ title, intro, crumbs, children }: { title: string; intro?: ReactNode; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <PageShell>
      <PageIntro title={title} crumbs={crumbs}>{intro}</PageIntro>
      {children}
    </PageShell>
  );
}

export function CtaBand({ titulo = "Precisa de ajuda com seu projeto?" }: { titulo?: string }) {
  return (
    <section className="bg-secondary">
      <div className="container-7x flex flex-col items-start justify-between gap-4 py-12 md:flex-row md:items-center">
        <h2 className="text-xl md:text-2xl">{titulo}</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/orcamento" className="btn-7x btn-primary-7x">Solicitar orçamento</Link>
          <Link to="/loja" className="btn-7x btn-outline-7x">Ir para a loja</Link>
        </div>
      </div>
    </section>
  );
}
