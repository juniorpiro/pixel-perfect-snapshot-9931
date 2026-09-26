import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { z } from "zod";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { ProductCard } from "@/components/store/ProductCard";
import { categoriesQuery, filterDefs, matchesSearch, productsQuery, type FilterKey } from "@/lib/store";

const searchSchema = z.object({
  cor: z.string().optional(),
  q: z.string().optional(),
  f_marca: z.string().optional(),
  f_cor: z.string().optional(),
  f_preco: z.string().optional(),
  f_acabamento: z.string().optional(),
  f_comprimento: z.string().optional(),
  f_profundidade: z.string().optional(),
  f_espessura: z.string().optional(),
  ordem: z.enum(["relevancia", "preco_asc", "preco_desc", "nome", "comprimento"]).optional(),
});

export const Route = createFileRoute("/loja/prateleiras")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Prateleiras 7X Madeira em MDP 15 mm UV | Loja 7X" },
      { name: "description", content: "43 modelos de prateleiras 7X Madeira em MDP 15 mm com acabamento UV: Avela, Branco Artigo, Preto, Teka Madri e Chocolate." },
      { property: "og:title", content: "Prateleiras 7X Madeira — Loja 7X" },
      { property: "og:description", content: "Filtre por marca, cor, medida, acabamento e faixa de preço." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/loja/prateleiras" }],
  }),
  component: Prateleiras,
});

const numSort = (a: string, b: string) => parseFloat(a) - parseFloat(b) || a.localeCompare(b);

function Prateleiras() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: products = [], isLoading } = useQuery(productsQuery);
  const { data: cats = [] } = useQuery(categoriesQuery);
  const sub = cats.find((c) => c.slug === search.cor);

  const options = useMemo(() => {
    const o = {} as Record<FilterKey, string[]>;
    for (const d of filterDefs) {
      const vals = [...new Set(products.map(d.get))].filter(Boolean);
      o[d.key] = d.key === "cor" || d.key === "acabamento" ? vals : vals.sort(numSort);
    }
    return o;
  }, [products]);

  const get = (k: FilterKey) => search[`f_${k}` as const];
  const list = products.filter(
    (p) =>
      (!sub || p.subcategory_id === sub.id) &&
      matchesSearch(p, search.q ?? "") &&
      filterDefs.every((d) => !get(d.key) || d.get(p) === get(d.key)),
  );
  const ord = search.ordem ?? "relevancia";
  const price = (x: number | null, dir: 1 | -1) => (x == null ? Infinity : x * dir);
  if (ord === "preco_asc") list.sort((a, b) => price(a.preco, 1) - price(b.preco, 1));
  if (ord === "preco_desc") list.sort((a, b) => price(a.preco, -1) - price(b.preco, -1));
  if (ord === "nome") list.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  if (ord === "comprimento") list.sort((a, b) => (a.comprimento_cm ?? 0) - (b.comprimento_cm ?? 0) || (a.profundidade_cm ?? 0) - (b.profundidade_cm ?? 0));
  const set = (patch: Record<string, string | undefined>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  const active = Object.values(search).some(Boolean);

  return (
    <PageShell>
      <PageIntro crumbs={[{ label: "Loja", to: "/loja" }, { label: "Prateleiras" }]} title={sub ? `Prateleiras ${sub.nome}` : "Prateleiras"}>
        Prateleiras de parede em MDP com acabamento UV.
      </PageIntro>
      <StoreNav />
      <section className="section-7x bg-secondary">
        <div className="container-7x">
          <div className="rounded border border-border bg-background p-4">
            <label className="relative block">
              <span className="sr-only">Buscar produtos</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={search.q ?? ""}
                onChange={(e) => set({ q: e.target.value || undefined })}
                placeholder="Buscar por SKU, cor ou medida (ex.: PBA120X30, preto, 120x30, UV chocolate)"
                className="w-full rounded border border-border bg-background py-2.5 pl-9 pr-3 text-sm"
              />
            </label>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Categoria
                <select
                  value={search.cor ?? ""}
                  onChange={(e) => set({ cor: e.target.value || undefined })}
                  className="rounded border border-border bg-background px-2 py-2 text-sm normal-case tracking-normal text-foreground"
                >
                  <option value="">Todas</option>
                  {cats.filter((c) => c.parent_id).map((c) => (
                    <option key={c.id} value={c.slug}>{c.nome}</option>
                  ))}
                </select>
              </label>
              {filterDefs.map(({ key, label }) => (
                <label key={key} className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {label}
                  <select
                    value={get(key) ?? ""}
                    onChange={(e) => set({ [`f_${key}`]: e.target.value || undefined })}
                    className="rounded border border-border bg-background px-2 py-2 text-sm normal-case tracking-normal text-foreground"
                  >
                    <option value="">Todos</option>
                    {options[key].map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </label>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground" aria-live="polite">{list.length} {list.length === 1 ? "produto" : "produtos"}</span>
              <label className="flex items-center gap-2">
                <span className="text-muted-foreground">Ordenar por</span>
                <select value={ord} onChange={(e) => set({ ordem: e.target.value === "relevancia" ? undefined : e.target.value })} className="rounded border border-border bg-background px-2 py-1">
                  <option value="relevancia">Relevância</option>
                  <option value="preco_asc">Menor preço</option>
                  <option value="preco_desc">Maior preço</option>
                  <option value="nome">Nome (A–Z)</option>
                  <option value="comprimento">Medida</option>
                </select>
              </label>
              {active && (
                <button type="button" onClick={() => navigate({ search: {}, replace: true })} className="font-semibold text-primary underline">
                  Limpar filtros
                </button>
              )}
            </div>
          </div>

          {isLoading ? (
            <p className="mt-8 text-muted-foreground">Carregando produtos…</p>
          ) : list.length === 0 ? (
            <p className="mt-8 text-muted-foreground">Nenhum produto encontrado com esses critérios.</p>
          ) : (
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((p) => <ProductCard key={p.id} p={p} />)}
            </ul>
          )}
        </div>
      </section>
    </PageShell>
  );
}
