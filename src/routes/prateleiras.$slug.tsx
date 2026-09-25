import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { dims, fmt, getProduct, products, type Product } from "@/config/catalog";
import { seo } from "@/config/site";
import { isExternal, quoteHref } from "@/lib/quote";

export const Route = createFileRoute("/prateleiras/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    const title = p ? `${p.name} | ${seo.siteName}` : `Prateleira | ${seo.siteName}`;
    const description = p
      ? `${p.name}: ${dims(p)}, MDF acabamento UV ${p.cor}. Solicite orçamento na 7X.`
      : "Prateleiras de parede em MDF na 7X.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "index, follow" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: p ? [{ rel: "canonical", href: `/prateleiras/${p.slug}` }] : [],
    };
  },
  notFoundComponent: () => (
    <div className="container-7x py-20 text-center">
      <h1 className="text-2xl">Produto não encontrado</h1>
      <Link to="/" hash="produtos" className="btn-7x btn-primary-7x mt-6">Ver prateleiras</Link>
    </div>
  ),
  component: ProductPage,
});

function Dim({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-display text-2xl font-bold md:text-3xl">{value}</span>
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const href = quoteHref(p);
  const siblings = products.filter((o) => o.familySlug === p.familySlug);
  const photo = p.photos[active] ?? p.photos[0]!;

  const info: [string, string][] = [
    ["Código/SKU", p.sku],
    ["Acabamento", p.acabamento],
    ["Cor", p.cor],
    ...(p.padrao ? ([["Padrão", p.padrao]] as [string, string][]) : []),
    ["Material", p.material],
    ["Tipo", p.tipo],
    ["Disponibilidade", p.disponibilidade],
  ];

  return (
    <>
      <Header />
      <main className="section-7x">
        <div className="container-7x">
          <Link to="/" hash="produtos" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Voltar ao catálogo
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div>
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={1024}
                height={800}
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded bg-secondary object-cover"
              />
              <div className="mt-3 flex gap-3" role="group" aria-label="Galeria de imagens">
                {p.photos.map((ph, i) => (
                  <button
                    key={ph.src}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Ver imagem ${i + 1}`}
                    aria-pressed={i === active}
                    className={`overflow-hidden rounded border-2 ${i === active ? "border-primary" : "border-border"}`}
                  >
                    <img src={ph.src} alt="" width={128} height={100} loading="lazy" className="h-20 w-28 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">Prateleiras · {p.subcategoria}</span>
              <h1 className="mt-2 text-2xl md:text-3xl">{p.name}</h1>

              <h2 className="mt-6 text-sm uppercase tracking-wider text-muted-foreground">Dimensões</h2>
              <div className="mt-2 flex items-center justify-around gap-2 rounded border border-border bg-secondary p-4">
                <Dim value={`${p.comprimento} cm`} label="Comprimento" />
                <span className="text-xl text-muted-foreground" aria-hidden="true">×</span>
                <Dim value={`${p.profundidade} cm`} label="Profundidade" />
                <span className="text-xl text-muted-foreground" aria-hidden="true">×</span>
                <Dim value={`${fmt(p.espessura)} cm`} label="Espessura" />
              </div>

              <dl className="mt-5 text-sm">
                {info.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-border py-2">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-muted-foreground">{p.descricao}</p>

              <h2 className="mt-5 text-sm uppercase tracking-wider text-muted-foreground">Aplicações sugeridas</h2>
              <p className="mt-1 text-sm">
                Salas, quartos, cozinhas, escritórios, lavanderias e áreas comerciais: livros, objetos decorativos, temperos e organização em geral.
              </p>

              <a
                href={href}
                target={isExternal(href) ? "_blank" : undefined}
                rel={isExternal(href) ? "noopener noreferrer" : undefined}
                className="btn-7x btn-primary-7x mt-6 w-full"
              >
                Solicitar Orçamento
              </a>
              <p className="mt-2 text-center text-sm text-muted-foreground">
                Consulte disponibilidade e condições comerciais.
              </p>
            </div>
          </div>

          <section className="mt-14" aria-labelledby="outras-medidas">
            <h2 id="outras-medidas" className="text-xl md:text-2xl">Outras medidas deste modelo</h2>
            <div className="rule-7x mt-3" />
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {siblings.map((s: Product) => (
                <li key={s.slug}>
                  <Link
                    to="/prateleiras/$slug"
                    params={{ slug: s.slug }}
                    aria-current={s.slug === p.slug ? "page" : undefined}
                    className={`block rounded border p-3 text-center transition-colors hover:border-primary ${s.slug === p.slug ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}
                  >
                    <span className="block font-display text-sm font-bold">PBA{s.comprimento}X{s.profundidade}</span>
                    <span className="block text-xs opacity-80">{dims(s)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
