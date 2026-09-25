import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { CategoryGrid } from "@/components/store/CategoryGrid";

export const Route = createFileRoute("/loja/categorias")({
  head: () => ({
    meta: [
      { title: "Categorias da loja | 7X Madeira e Ferragens" },
      { name: "description", content: "Categorias da loja 7X: Prateleiras Avela, Branco Artigo, Preto, Teka Madri e Chocolate." },
      { property: "og:title", content: "Categorias da loja 7X" },
      { property: "og:description", content: "Encontre prateleiras de parede por acabamento e cor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/loja/categorias" }],
  }),
  component: () => (
    <PageShell>
      <PageIntro crumbs={[{ label: "Loja", to: "/loja" }, { label: "Categorias" }]} title="Categorias" />
      <StoreNav />
      <section className="section-7x">
        <div className="container-7x">
          <h2 className="text-2xl">Prateleiras</h2>
          <div className="rule-7x mt-3" />
          <CategoryGrid />
        </div>
      </section>
    </PageShell>
  ),
});
