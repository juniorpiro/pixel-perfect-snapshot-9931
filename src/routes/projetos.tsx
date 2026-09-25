import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, InstPage, instHead } from "@/components/site/InstPage";
import { aplicacoes } from "@/config/institucional";

const crumbs = [{ label: "Projetos" }];

export const Route = createFileRoute("/projetos")({
  head: () => instHead("7X Madeira e Ferragens | Projetos", "Galeria de projetos e aplicações com prateleiras, MDF e produtos da 7X Madeira e Ferragens.", "/projetos", crumbs),
  component: Projetos,
});

function Projetos() {
  return (
    <InstPage title="Projetos" crumbs={crumbs} intro="Inspirações e aplicações dos produtos 7X em diferentes ambientes.">
      <section className="section-7x">
        <div className="container-7x">
          <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
            {aplicacoes.map((a, i) => (
              <li key={a.titulo} className="break-inside-avoid overflow-hidden rounded border border-border">
                <img src={a.img} alt={a.alt} width={1024} height={800} loading="lazy" className={`w-full object-cover ${i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
                <div className="p-4">
                  <h2 className="font-display text-lg font-bold">{a.titulo}</h2>
                  <p className="text-sm text-muted-foreground">{a.texto}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">Imagens ilustrativas de aplicação. Projetos realizados com clientes serão publicados aqui.</p>
        </div>
      </section>
      <CtaBand titulo="Quer ver seu projeto aqui?" />
    </InstPage>
  );
}
