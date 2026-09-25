import { createFileRoute } from "@tanstack/react-router";
import { Building2, Handshake, MapPin, Target, Eye, Gem } from "lucide-react";
import armazem from "@/assets/armazem-mdf-mdp.jpg";
import { CtaBand, InstPage, instHead } from "@/components/site/InstPage";
import { company } from "@/config/site";

const crumbs = [{ label: "Empresa" }];

export const Route = createFileRoute("/empresa")({
  head: () => instHead("7X Madeira e Ferragens | Quem Somos", "Conheça a 7X Madeira e Ferragens: atuação, diferenciais, missão, visão, valores e estrutura de atendimento.", "/empresa", crumbs),
  component: Empresa,
});

const diferenciais = [
  ["Variedade", "Madeira, MDF, ferragens e acessórios em um só fornecedor."],
  ["Orientação", "Ajuda na escolha do material certo para cada aplicação."],
  ["Praticidade", "Loja virtual para comprar prateleiras online."],
  ["Proximidade", "Atendimento direto para obras, marcenarias e clientes finais."],
];

const mvv = [
  { icon: Target, t: "Missão", p: "Fornecer materiais de qualidade e orientação para que cada cliente conclua seu projeto com segurança." },
  { icon: Eye, t: "Visão", p: "Ser referência regional em madeira, MDF e ferragens, unindo loja física e digital." },
  { icon: Gem, t: "Valores", p: "Transparência, respeito ao cliente, qualidade dos produtos e compromisso com prazos." },
];

function Empresa() {
  return (
    <InstPage title="Quem somos" crumbs={crumbs} intro="Madeira, MDF, ferragens e acessórios para construir, reformar e criar.">
      <section className="section-7x">
        <div className="container-7x grid gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Apresentação</span>
            <h2 className="mt-2 text-2xl md:text-3xl">{company.tradeName}</h2>
            <p className="mt-4 text-muted-foreground">A {company.tradeName} reúne materiais para construção, marcenaria e montagem de móveis. Atendemos profissionais e clientes finais que buscam variedade, qualidade e orientação na hora de comprar.</p>
            <h3 className="mt-8 font-display text-lg font-bold">Nossa história</h3>
            <p className="mt-2 text-muted-foreground">A empresa nasceu para aproximar quem projeta e constrói dos materiais certos. Hoje soma atendimento presencial e loja virtual para facilitar a compra.</p>
            <h3 className="mt-8 font-display text-lg font-bold">Atuação</h3>
            <p className="mt-2 text-muted-foreground">Fornecemos madeiras, chapas de MDF e MDP, ferragens, acessórios e prateleiras para obras, reformas, marcenarias e lojas.</p>
          </div>
          <img src={armazem} alt="Estoque de chapas de MDF e MDP organizadas em prateleiras" width={1600} height={1000} loading="lazy" className="h-full w-full rounded object-cover" />
        </div>
      </section>

      <section className="section-7x bg-ink">
        <div className="container-7x">
          <h2 className="text-2xl text-ink-foreground md:text-3xl">Diferenciais</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-4">
            {diferenciais.map(([t, p], i) => (
              <li key={t} className="border-t-2 border-primary pt-4">
                <span className="font-display text-3xl font-bold text-primary">0{i + 1}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-ink-foreground">{t}</h3>
                <p className="mt-1 text-sm text-ink-foreground/70">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-7x">
        <div className="container-7x grid gap-5 md:grid-cols-3">
          {mvv.map(({ icon: Icon, t, p }) => (
            <article key={t} className="rounded border border-border p-6">
              <Icon className="h-7 w-7 text-primary" aria-hidden="true" />
              <h2 className="mt-3 font-display text-xl font-bold">{t}</h2>
              <p className="mt-2 text-muted-foreground">{p}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-7x bg-secondary">
        <div className="container-7x grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="flex items-center gap-2 text-xl md:text-2xl"><Building2 className="h-6 w-6 text-primary" aria-hidden="true" /> Estrutura</h2>
            <p className="mt-3 text-muted-foreground">Estoque organizado e loja virtual integrada ao mesmo cadastro de produtos, para que preços e disponibilidade estejam sempre atualizados.</p>
            <p className="mt-4 flex items-start gap-2 text-sm"><MapPin className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" /> {company.address.street} — {company.address.city}/{company.address.state}</p>
            <p className="mt-1 text-sm text-muted-foreground">{company.legalName} · CNPJ {company.cnpj}</p>
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-xl md:text-2xl"><Handshake className="h-6 w-6 text-primary" aria-hidden="true" /> Relacionamento com clientes</h2>
            <p className="mt-3 text-muted-foreground">Acompanhamos cada pedido do orçamento à entrega, com comunicação clara e atenção às necessidades de cada projeto.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </InstPage>
  );
}
