import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Hammer, Layers, Ruler, Scissors, Trees, Wrench } from "lucide-react";
import heroImage from "@/assets/hero-madeira-ferragens.jpg";
import lojaImg from "@/assets/pba-teka.jpg";
import { PageShell } from "@/components/site/PageShell";
import { company, seo } from "@/config/site";
import { aplicacoes, categorias, solucoes } from "@/config/institucional";

const title = "7X Madeira e Ferragens | Madeira, MDF e Ferragens";
const description = "7X Madeira e Ferragens: madeira, MDF, ferragens e prateleiras para obras, marcenaria e projetos. Conheça a empresa e compre na loja virtual.";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:site_name", content: seo.siteName },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: company.tradeName,
              legalName: company.legalName,
              taxID: company.cnpj,
              address: { "@type": "PostalAddress", streetAddress: company.address.street, addressLocality: company.address.city, addressRegion: company.address.state, addressCountry: "BR" },
            },
            { "@type": "WebSite", name: seo.siteName, inLanguage: "pt-BR" },
            { "@type": "WebPage", name: title, description, inLanguage: "pt-BR" },
          ],
        }),
      },
    ],
  }),
});

const icons = [Scissors, Trees, Layers, Wrench, Ruler, Hammer];

function Home() {
  return (
    <PageShell>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden bg-ink">
        <img src={heroImage} alt="Armazém com madeiras, chapas de MDF e ferragens em prateleiras" width={1920} height={1088} fetchPriority="high" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
        <div className="container-7x py-20 md:py-32">
          <div className="max-w-2xl">
            <span className="eyebrow text-ink-foreground/80">7X Madeira e Ferragens</span>
            <h1 className="mt-3 text-4xl leading-[1.05] text-ink-foreground md:text-6xl">Madeira, MDF e soluções para seus projetos.</h1>
            <p className="mt-5 max-w-xl text-base text-ink-foreground/80 md:text-lg">Materiais para construção, marcenaria e montagem de móveis, com atendimento para quem constrói, reforma e cria.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/empresa" className="btn-7x btn-primary-7x">Conheça a empresa</Link>
              <Link to="/loja" className="btn-7x btn-outline-light-7x">Ir para a loja</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Empresa resumida */}
      <section className="section-7x">
        <div className="container-7x grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="eyebrow">Quem somos</span>
            <h2 className="mt-2 text-3xl md:text-4xl">Materiais certos para cada etapa do projeto</h2>
          </div>
          <div>
            <p className="text-lg text-muted-foreground">A {company.tradeName} atende obras, marcenarias e clientes finais em {company.address.city} – {company.address.state}, reunindo madeira, MDF, ferragens e acessórios em um só lugar.</p>
            <Link to="/empresa" className="btn-7x btn-outline-7x mt-6">Saiba mais sobre a 7X</Link>
          </div>
        </div>
      </section>

      {/* 3. Categorias */}
      <section className="section-7x bg-secondary">
        <div className="container-7x">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl md:text-3xl">Principais categorias</h2>
            <Link to="/produtos" className="inline-flex items-center gap-2 text-sm font-bold text-primary">Todas as categorias <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="rule-7x mt-3" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categorias.map((c) => (
              <li key={c.slug} className="group relative overflow-hidden rounded bg-ink">
                <img src={c.img} alt={c.alt} width={1024} height={800} loading="lazy" className="aspect-[3/4] w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink to-transparent p-4">
                  <h3 className="font-display text-lg font-bold text-ink-foreground">{c.nome}</h3>
                  {c.loja ? (
                    <Link to="/loja/prateleiras" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-ink-foreground underline-offset-4 hover:underline">Ver produtos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  ) : (
                    <span className="mt-2 inline-block text-xs font-semibold uppercase tracking-wider text-ink-foreground/70">Em breve na loja</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Destaque da loja */}
      <section className="section-7x">
        <div className="container-7x">
          <div className="grid overflow-hidden rounded bg-primary text-primary-foreground md:grid-cols-2">
            <div className="flex flex-col justify-center p-8 md:p-12">
              <span className="eyebrow text-primary-foreground/80">Loja virtual</span>
              <h2 className="mt-2 text-3xl text-primary-foreground md:text-4xl">Encontre os produtos para o seu projeto</h2>
              <p className="mt-3 text-primary-foreground/85">Prateleiras em MDF com acabamento UV, em várias medidas e cores. Compre online.</p>
              <Link to="/loja" className="btn-7x btn-dark-7x mt-6 self-start">Acessar loja</Link>
            </div>
            <img src={lojaImg} alt="Prateleira Teka Madri instalada em parede" width={1024} height={800} loading="lazy" className="h-full min-h-64 w-full object-cover" />
          </div>
        </div>
      </section>

      {/* 5. Soluções */}
      <section className="section-7x bg-secondary">
        <div className="container-7x">
          <span className="eyebrow">Soluções e serviços</span>
          <h2 className="mt-2 text-2xl md:text-3xl">Como a 7X pode ajudar</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {solucoes.map((s, i) => {
              const Icon = icons[i] ?? Hammer;
              return (
                <li key={s.titulo} className="flex gap-4 rounded border border-border bg-background p-5">
                  <Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                  <div><h3 className="font-display text-base font-bold">{s.titulo}</h3><p className="mt-1 text-sm text-muted-foreground">{s.texto}</p></div>
                </li>
              );
            })}
          </ul>
          <Link to="/solucoes" className="btn-7x btn-primary-7x mt-8">Conheça nossas soluções</Link>
        </div>
      </section>

      {/* 6. Projetos */}
      <section className="section-7x">
        <div className="container-7x">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><span className="eyebrow">Projetos</span><h2 className="mt-2 text-2xl md:text-3xl">Aplicações dos nossos produtos</h2></div>
            <Link to="/projetos" className="btn-7x btn-outline-7x">Ver todos os projetos</Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {aplicacoes.slice(0, 4).map((a, i) => (
              <li key={a.titulo} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                <img src={a.img} alt={a.alt} width={1024} height={800} loading="lazy" className="h-full w-full rounded object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. CTA final */}
      <section className="bg-ink">
        <div className="container-7x flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl text-ink-foreground md:text-3xl">Tem um projeto em mente?</h2>
            <p className="mt-2 text-ink-foreground/75">Envie sua lista de materiais e receba um orçamento.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/orcamento" className="btn-7x btn-primary-7x">Solicitar orçamento</Link>
            <Link to="/contato" className="btn-7x btn-outline-light-7x">Fale conosco</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
