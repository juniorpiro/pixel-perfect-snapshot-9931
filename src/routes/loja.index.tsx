import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { CategoryGrid } from "@/components/store/CategoryGrid";

export const Route = createFileRoute("/loja/")({
  head: () => ({
    meta: [
      { title: "Loja virtual 7X | Prateleiras em MDF e mais" },
      { name: "description", content: "Compre prateleiras de parede em MDF com acabamento UV na loja virtual da 7X Madeira e Ferragens." },
      { property: "og:title", content: "Loja virtual 7X Madeira e Ferragens" },
      { property: "og:description", content: "Prateleiras de parede em MDF com acabamento UV: Avela, Branco Artigo, Preto, Teka Madri e Chocolate." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/loja" }],
  }),
  component: LojaHome,
});

function LojaHome() {
  return (
    <PageShell>
      <PageIntro crumbs={[{ label: "Loja" }]} title="Loja 7X Madeira e Ferragens">
        Prateleiras de parede em MDF com acabamento UV. Compre online e acompanhe seu pedido.
      </PageIntro>
      <StoreNav />
      <section className="section-7x">
        <div className="container-7x">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl md:text-3xl">Prateleiras</h2>
            <Link to="/loja/prateleiras" className="btn-7x btn-primary-7x">Ver todas as prateleiras</Link>
          </div>
          <div className="rule-7x mt-3" />
          <CategoryGrid />
        </div>
      </section>
    </PageShell>
  );
}
