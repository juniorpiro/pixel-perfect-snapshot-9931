import { createFileRoute, Link } from "@tanstack/react-router";
import { InstPage, instHead } from "@/components/site/InstPage";
import { artigos } from "@/config/institucional";

const crumbs = [{ label: "Blog" }];

export const Route = createFileRoute("/blog/")({
  head: () => instHead("7X Madeira e Ferragens | Blog", "Artigos, dicas e novidades sobre madeira, MDF, ferragens e prateleiras.", "/blog", crumbs),
  component: Blog,
});

function Blog() {
  const [destaque, ...resto] = artigos;
  return (
    <InstPage title="Blog" crumbs={crumbs} intro="Dicas, informações e novidades do setor de madeira e marcenaria.">
      <section className="section-7x">
        <div className="container-7x">
          {destaque && (
            <Link to="/blog/$slug" params={{ slug: destaque.slug }} className="group grid overflow-hidden rounded border border-border md:grid-cols-2">
              <img src={destaque.img} alt={destaque.alt} width={1024} height={800} className="aspect-[4/3] h-full w-full object-cover" />
              <div className="flex flex-col justify-center p-8">
                <span className="eyebrow">{destaque.categoria}</span>
                <h2 className="mt-2 text-2xl group-hover:text-primary md:text-3xl">{destaque.titulo}</h2>
                <p className="mt-3 text-muted-foreground">{destaque.resumo}</p>
                <span className="mt-4 text-sm font-bold text-primary">Ler artigo →</span>
              </div>
            </Link>
          )}
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {resto.map((a) => (
              <li key={a.slug}>
                <Link to="/blog/$slug" params={{ slug: a.slug }} className="group block">
                  <img src={a.img} alt={a.alt} width={1024} height={800} loading="lazy" className="aspect-[16/9] w-full rounded object-cover" />
                  <span className="eyebrow mt-4 block">{a.categoria}</span>
                  <h2 className="mt-1 text-xl group-hover:text-primary">{a.titulo}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{a.resumo}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </InstPage>
  );
}
