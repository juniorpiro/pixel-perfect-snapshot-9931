import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { categoriesQuery, categoryImage, productsQuery } from "@/lib/store";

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
  }),
  component: LojaHome,
});

export function CategoryGrid() {
  const { data: cats = [] } = useQuery(categoriesQuery);
  const { data: products = [] } = useQuery(productsQuery);
  const subs = cats.filter((c) => c.parent_id);
  return (
    <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {subs.map((c) => {
        const img = categoryImage(c.image_key);
        const n = products.filter((p) => p.subcategory_id === c.id).length;
        return (
          <li key={c.id} className="card-7x flex flex-col">
            <Link to="/loja/prateleiras" search={{ cor: c.slug }}>
              {img && <img src={img} alt={`Prateleira ${c.nome}`} width={1024} height={800} loading="lazy" className="aspect-[4/3] w-full object-cover" />}
            </Link>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-display text-base font-bold">Prateleiras {c.nome}</h3>
              <p className="flex-1 text-sm text-muted-foreground">{n} produtos</p>
              <Link to="/loja/prateleiras" search={{ cor: c.slug }} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-primary">
                Ver produtos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function LojaHome() {
  return (
    <PageShell>
      <PageIntro eyebrow="Loja virtual" title="Loja 7X Madeira e Ferragens">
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
