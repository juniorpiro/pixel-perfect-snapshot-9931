import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Building, CheckCircle2, Hammer, Layers, Ruler, Scissors, Trees, Wrench } from "lucide-react";
import ferragens from "@/assets/cat-ferragens.jpg";
import { CtaBand, InstPage, instHead } from "@/components/site/InstPage";
import { solucoes } from "@/config/institucional";

const crumbs = [{ label: "Soluções" }];

export const Route = createFileRoute("/solucoes")({
  head: () => instHead("7X Madeira e Ferragens | Soluções em Madeira, MDF e Ferragens", "Soluções e serviços da 7X: corte, madeira, MDF, ferragens, atendimento para projetos e soluções sob medida para profissionais e empresas.", "/solucoes", crumbs),
  component: Solucoes,
});

const icons = [Scissors, Trees, Layers, Wrench, Ruler, Hammer];
const aplicacoes = ["Móveis planejados", "Reformas residenciais", "Obras e construção", "Lojas e escritórios", "Decoração", "Marcenaria em geral"];

function Solucoes() {
  return (
    <InstPage title="Soluções e serviços" crumbs={crumbs} intro="Do material ao atendimento: o que a 7X oferece para o seu projeto.">
      <section className="section-7x">
        <div className="container-7x">
          <ul className="grid gap-px overflow-hidden rounded border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {solucoes.map((s, i) => {
              const Icon = icons[i] ?? Hammer;
              return (
                <li key={s.titulo} className="bg-background p-7">
                  <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
                  <h2 className="mt-4 font-display text-xl font-bold">{s.titulo}</h2>
                  <p className="mt-2 text-muted-foreground">{s.texto}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section-7x bg-secondary">
        <div className="container-7x grid items-center gap-10 lg:grid-cols-2">
          <img src={ferragens} alt="Ferragens organizadas em prateleiras" width={1024} height={800} loading="lazy" className="rounded object-cover" />
          <div>
            <h2 className="text-2xl md:text-3xl">Aplicações</h2>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {aplicacoes.map((a) => <li key={a} className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />{a}</li>)}
            </ul>
            <h2 className="mt-10 text-2xl md:text-3xl">Atendimento</h2>
            <p className="mt-3 text-muted-foreground">Envie sua lista de materiais ou o projeto pelo formulário de orçamento. A equipe analisa e retorna com as opções disponíveis.</p>
          </div>
        </div>
      </section>

      <section className="section-7x">
        <div className="container-7x grid gap-6 md:grid-cols-2">
          <article className="rounded bg-ink p-8">
            <Briefcase className="h-8 w-8 text-primary" aria-hidden="true" />
            <h2 className="mt-4 text-2xl text-ink-foreground">Para profissionais</h2>
            <p className="mt-2 text-ink-foreground/75">Marceneiros, montadores, arquitetos e designers encontram materiais e apoio no levantamento das peças.</p>
          </article>
          <article className="rounded bg-primary p-8">
            <Building className="h-8 w-8 text-primary-foreground" aria-hidden="true" />
            <h2 className="mt-4 text-2xl text-primary-foreground">Para empresas</h2>
            <p className="mt-2 text-primary-foreground/85">Construtoras, lojas e empresas contam com atendimento para compras recorrentes e projetos maiores.</p>
          </article>
        </div>
      </section>
      <CtaBand titulo="Fale com a 7X sobre sua necessidade" />
    </InstPage>
  );
}
