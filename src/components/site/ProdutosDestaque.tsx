import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CATEGORY_EVENT, filterDefs, matchesSearch, products, type FilterKey } from "@/config/catalog";
import { ProductCard } from "./ProductCard";

type Filters = Partial<Record<FilterKey, string>>;

const numSort = (a: string, b: string) => parseFloat(a) - parseFloat(b) || a.localeCompare(b);

export function ProdutosDestaque() {
  const [filters, setFilters] = useState<Filters>({});
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onCat = (e: Event) => setFilters({ cor: (e as CustomEvent<string>).detail });
    window.addEventListener(CATEGORY_EVENT, onCat);
    return () => window.removeEventListener(CATEGORY_EVENT, onCat);
  }, []);

  const options = useMemo(() => {
    const o = {} as Record<FilterKey, string[]>;
    for (const d of filterDefs) {
      const vals = [...new Set(products.map(d.get))];
      o[d.key] = d.key === "cor" || d.key === "acabamento" ? vals : vals.sort(numSort);
    }
    return o;
  }, []);

  const list = products.filter(
    (p) => matchesSearch(p, query) && filterDefs.every((d) => !filters[d.key] || d.get(p) === filters[d.key]),
  );
  const active = query || Object.values(filters).some(Boolean);

  return (
    <section id="produtos" className="section-7x bg-secondary">
      <div className="container-7x">
        <h2 className="text-2xl md:text-3xl">Produtos em destaque</h2>
        <div className="rule-7x mt-3" />
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Catálogo de prateleiras de parede em MDF com acabamento UV. Consulte disponibilidade e
          condições comerciais.
        </p>

        <div className="mt-6 rounded border border-border bg-background p-4">
          <label className="relative block">
            <span className="sr-only">Buscar prateleira</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por código, cor ou medida (ex.: PBA120X30, preto, 120x30)"
              className="w-full rounded border border-border bg-background py-2.5 pl-9 pr-3 text-sm"
            />
          </label>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {filterDefs.map(({ key, label }) => (
              <label key={key} className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {label}
                <select
                  value={filters[key] ?? ""}
                  onChange={(e) => setFilters((f) => ({ ...f, [key]: e.target.value }))}
                  className="rounded border border-border bg-background px-2 py-2 text-sm normal-case tracking-normal text-foreground"
                >
                  <option value="">Todos</option>
                  {options[key].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-muted-foreground" aria-live="polite">
              {list.length} {list.length === 1 ? "produto" : "produtos"}
            </span>
            {active && (
              <button type="button" onClick={() => { setFilters({}); setQuery(""); }} className="font-semibold text-primary underline">
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {list.length === 0 ? (
          <p className="mt-8 text-muted-foreground">Nenhuma prateleira encontrada com esses critérios.</p>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => <ProductCard key={p.slug} product={p} />)}
          </ul>
        )}
      </div>
    </section>
  );
}
