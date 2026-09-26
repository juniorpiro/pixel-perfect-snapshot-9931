import { useState } from "react";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Breadcrumb, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { PriceTag, StockTag } from "@/components/store/ProductCard";
import { BRAND, SITE_URL, corLabel, productAlt, productParams, productTitle, productUrl, slugFromParams, quoteText, canBuy, dims, fmtNum, productPhotos, productQuery, productsQuery } from "@/lib/store";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/loja/prateleiras_/$cor/$medida")({
  loader: async ({ params, context }) => {
    const p = await context.queryClient.ensureQueryData(productQuery(slugFromParams(params.cor, params.medida)));
    if (!p) throw notFound();
    const photo = productPhotos(p)[0];
    return { nome: p.nome, h1: productTitle(p), dims: dims(p), sku: p.sku, preco: p.preco, estoque: p.estoque, cor: corLabel(p.cor), url: SITE_URL + productUrl(p), image: photo ? (photo.src.startsWith("http") ? photo.src : SITE_URL + photo.src) : undefined, alt: productAlt(p) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Produto não encontrado | Loja 7X" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.h1.replace(/ x /g, "x").replace(" cm", "cm")} | 7X Madeira`;
    const description = `${loaderData.h1} em MDP 15 mm com acabamento UV, SKU ${loaderData.sku}. Ideal para organizar e decorar casas, lojas e escritórios. 7X Madeira.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: loaderData.url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData.image ? [{ property: "og:image", content: loaderData.image }, { name: "twitter:image", content: loaderData.image }, { property: "og:image:alt", content: loaderData.alt }] : []),
      ],
      links: [{ rel: "canonical", href: loaderData.url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: loaderData.h1,
            ...(loaderData.image ? { image: loaderData.image } : {}),
            sku: loaderData.sku,
            description,
            color: loaderData.cor ?? undefined,
            category: "Prateleiras",
            brand: { "@type": "Brand", name: "7X Madeira" },
            material: "MDP",
            url: loaderData.url,
            ...(loaderData.preco != null
              ? {
                  offers: {
                    "@type": "Offer",
                    price: loaderData.preco,
                    priceCurrency: "BRL",
                    availability: loaderData.estoque > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                    url: loaderData.url,
                  },
                }
              : {}),
          }),
        },
      ],
    };
  },
  notFoundComponent: ProdutoNaoEncontrado,
  component: ProductPage,
});

function ProdutoNaoEncontrado() {
  return (
    <PageShell>
      <div className="container-7x py-20 text-center">
        <h1 className="text-2xl">Produto não encontrado</h1>
        <Link to="/loja/prateleiras" className="btn-7x btn-primary-7x mt-6">Ver prateleiras</Link>
      </div>
    </PageShell>
  );
}

function Dim({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-display text-2xl font-bold md:text-3xl">{value}</span>
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}

function ProductPage() {
  const { cor, medida } = Route.useParams();
  const { data: p } = useSuspenseQuery(productQuery(slugFromParams(cor, medida)));
  const { data: all = [] } = useQuery(productsQuery);
  const { add } = useCart();
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [qtd, setQtd] = useState(1);
  if (!p) return <ProdutoNaoEncontrado />;

  const photos = productPhotos(p);
  const photo = photos[active] ?? photos[0];
  const ok = canBuy(p);
  const siblings = all.filter((o) => o.subcategory_id === p.subcategory_id);
  const max = Math.max(1, p.estoque);

  const info: [string, string][] = [
    ["SKU", p.sku],
    ["Marca", BRAND],
    ["Categoria", "Prateleiras 7X Madeira"],
    ["Dimensão", dims(p)],
    ["Espessura", "15 mm"],
    ["Acabamento", p.acabamento ?? "—"],
    ["Cor", p.cor ?? "—"],
    ...(p.padrao ? ([["Padrão", p.padrao]] as [string, string][]) : []),
    ["Material", p.material ?? "—"],
    ["Peso", p.peso_kg != null ? `${fmtNum(p.peso_kg)} kg` : "A informar"],
  ];

  const doAdd = () => {
    add({ product_id: p.id, slug: p.slug, sku: p.sku, nome: p.nome, preco: Number(p.preco), image: photos[0]?.src }, qtd);
  };

  return (
    <PageShell>
      <StoreNav />
      <section className="section-7x">
        <div className="container-7x">
          <Breadcrumb items={[{ label: "Loja", to: "/loja" }, { label: "Prateleiras", to: "/loja/prateleiras" }, { label: productTitle(p) }]} />

          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div>
              {photo && (
                <img key={photo.src} src={photo.src} alt={active === 0 ? productAlt(p) : photo.alt} width={1024} height={800} fetchPriority="high" className="aspect-[4/3] w-full rounded bg-secondary object-cover" />
              )}
              <div className="mt-3 flex gap-3" role="group" aria-label="Galeria de fotos">
                {photos.map((ph, i) => (
                  <button key={ph.src} type="button" onClick={() => setActive(i)} aria-label={`Ver foto ${i + 1}`} aria-pressed={i === active}
                    className={`overflow-hidden rounded border-2 ${i === active ? "border-primary" : "border-border"}`}>
                    <img src={ph.src} alt="" width={128} height={100} loading="lazy" className="h-20 w-28 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">Prateleiras · {p.cor}{p.padrao ? ` ${p.padrao}` : ""}</span>
              <h1 className="mt-2 text-2xl md:text-3xl">{productTitle(p)}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{p.nome}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <PriceTag p={p} />
                <StockTag p={p} />
              </div>

              <h2 className="mt-6 text-sm uppercase tracking-wider text-muted-foreground">Dimensões</h2>
              <div className="mt-2 flex items-center justify-around gap-2 rounded border border-border bg-secondary p-4">
                <Dim value={`${fmtNum(p.comprimento_cm)} cm`} label="Comprimento" />
                <span className="text-xl text-muted-foreground" aria-hidden="true">×</span>
                <Dim value={`${fmtNum(p.profundidade_cm)} cm`} label="Profundidade" />
                <span className="text-xl text-muted-foreground" aria-hidden="true">×</span>
                <Dim value={`${fmtNum(p.espessura_cm)} cm`} label="Espessura" />
              </div>

              <dl className="mt-5 text-sm">
                {info.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-border py-2">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              {p.descricao && <p className="mt-5 text-muted-foreground">{p.descricao}</p>}

              <div className="mt-6 flex items-center gap-3">
                <span className="text-sm font-semibold">Quantidade</span>
                <div className="flex items-center rounded border border-border">
                  <button type="button" aria-label="Diminuir" onClick={() => setQtd((q) => Math.max(1, q - 1))} className="p-2"><Minus className="h-4 w-4" /></button>
                  <span className="w-10 text-center font-semibold" aria-live="polite">{qtd}</span>
                  <button type="button" aria-label="Aumentar" onClick={() => setQtd((q) => Math.min(max, q + 1))} className="p-2"><Plus className="h-4 w-4" /></button>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <button type="button" disabled={!ok} onClick={() => { doAdd(); navigate({ to: "/loja/checkout" }); }}
                  className="btn-7x btn-primary-7x disabled:cursor-not-allowed disabled:opacity-50">Comprar</button>
                <button type="button" disabled={!ok} onClick={() => { doAdd(); toast.success("Adicionado ao carrinho"); }}
                  className="btn-7x btn-outline-7x disabled:cursor-not-allowed disabled:opacity-50">Adicionar ao carrinho</button>
              </div>
              {p.preco == null && (
                <Link to="/orcamento" search={{ produto: quoteText(p) }} className="btn-7x btn-primary-7x mt-3 w-full">Solicitar cotação</Link>
              )}
              {!ok && p.preco != null && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Sem estoque no momento.{" "}
                  <Link to="/orcamento" className="font-semibold text-primary underline">Solicite um orçamento</Link>.
                </p>
              )}
            </div>
          </div>

          <section className="mt-14" aria-labelledby="outras-medidas">
            <h2 id="outras-medidas" className="text-xl md:text-2xl">Produtos relacionados — outras medidas disponíveis</h2>
            <div className="rule-7x mt-3" />
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {siblings.map((s) => (
                <li key={s.id}>
                  <Link to="/loja/prateleiras/$cor/$medida" params={productParams(s)} aria-current={s.id === p.id ? "page" : undefined}
                    className={`block rounded border p-3 text-center transition-colors hover:border-primary ${s.id === p.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>
                    <span className="block font-display text-sm font-bold">PBA{fmtNum(s.comprimento_cm)}X{fmtNum(s.profundidade_cm)} {s.cor?.toUpperCase()}</span>
                    <span className="block text-xs opacity-80">{dims(s)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </PageShell>
  );
}
