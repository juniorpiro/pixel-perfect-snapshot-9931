import { createFileRoute, Link } from "@tanstack/react-router";
import { InstPage, instHead, CtaBand } from "@/components/site/InstPage";
import { categorias } from "@/config/institucional";

const crumbs = [{ label: "Produtos" }];

export const Route = createFileRoute("/produtos")({
  head: () => instHead("7X Madeira e Ferragens | Produtos", "Categorias de produtos da 7X: prateleiras, MDF, madeiras, ferragens e acessórios, com aplicações e acesso à loja virtual.", "/produtos", crumbs),
  component: Produtos,
});

function Produtos() {
  return (
    <InstPage title="Nossos produtos" crumbs={crumbs} intro="Conheça as linhas de produtos da 7X. Para comprar, acesse a loja virtual.">
      <section className="section-7x">
        <div className="container-7x space-y-14">
          {categorias.map((c, i) => (
            <article key={c.slug} id={c.slug} className={`grid items-center gap-8 md:grid-cols-2 ${i % 2 ? "md:[&>img]:order-2" : ""}`}>
              <img src={c.img} alt={c.alt} width={1024} height={800} loading={i === 0 ? "eager" : "lazy"} className="aspect-[4/3] w-full rounded object-cover" />
              <div>
                <span className="eyebrow">Categoria {String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 text-3xl">{c.nome}</h2>
                <p className="mt-3 text-muted-foreground">{c.desc}</p>
                <h3 className="mt-5 text-sm font-bold uppercase tracking-wider">Aplicações</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {c.aplicacoes.map((a) => <li key={a} className="rounded-full border border-border px-3 py-1 text-sm">{a}</li>)}
                </ul>
                {c.loja ? (
                  <Link to="/loja/prateleiras" className="btn-7x btn-primary-7x mt-6">Ver na loja</Link>
                ) : (
                  <p className="mt-6 text-sm font-semibold text-muted-foreground">Em breve na loja · <Link to="/orcamento" className="text-primary underline">solicite um orçamento</Link></p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </InstPage>
  );
}
