import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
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

export type Crumb = { label: string; to?: string };

/** Breadcrumb visual; a primeira posição é sempre "Início". */
export function Breadcrumb({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const all: Crumb[] = [{ label: "Início", to: "/" }, ...items];
  return (
    <nav aria-label="Você está em" className={`text-xs font-semibold uppercase tracking-wider ${light ? "text-white/70" : "text-muted-foreground"}`}>
      <ol className="flex flex-wrap items-center gap-1">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
            {c.to && i < all.length - 1 ? (
              <Link to={c.to} className="hover:text-primary">{c.label}</Link>
            ) : (
              <span aria-current={i === all.length - 1 ? "page" : undefined} className={light ? "text-white" : "text-foreground"}>{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const breadcrumbLd = (items: Crumb[]) => ({
  type: "application/ld+json",
  children: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Início", to: "/" }, ...items].map((c, i) => ({
      "@type": "ListItem", position: i + 1, name: c.label, ...(c.to ? { item: c.to } : {}),
    })),
  }),
});

export function PageIntro({ eyebrow, title, children, crumbs }: { eyebrow?: string; title: string; children?: ReactNode; crumbs?: Crumb[] }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-7x py-12 md:py-16">
        {crumbs ? <Breadcrumb items={crumbs} light /> : eyebrow && <span className="eyebrow text-primary-foreground/80">{eyebrow}</span>}
        <h1 className="mt-3 text-3xl text-ink-foreground md:text-4xl">{title}</h1>
        {children && <div className="mt-3 max-w-2xl text-ink-foreground/75">{children}</div>}
      </div>
    </section>
  );
}
