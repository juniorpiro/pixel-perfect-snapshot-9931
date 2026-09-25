import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import {
  categories,
  CATEGORY_EVENT,
  filterKeys,
  products,
  type FilterKey,
  type Product,
} from "@/config/catalog";
import { company, sections } from "@/config/site";

type Filters = Partial<Record<FilterKey, string>>;

function quoteHref(product: Product) {
  const msg = `Olá, 7X! Gostaria de um orçamento para: ${product.name}.`;
  const wa = String(company.contact.whatsapp).replace(/\D/g, "");
  if (wa) return `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`;
  if (company.contact.email)
    return `mailto:${company.contact.email}?subject=${encodeURIComponent("Orçamento — " + product.name)}&body=${encodeURIComponent(msg)}`;
  return sections.contato;
}

function Specs({ product }: { product: Product }) {
  const rows: [string, string][] = [
    ["Cor", product.cor],
    ["Material", product.material],
    ["Espessura", product.espessura],
    ["Comprimento", product.comprimento],
    ["Profundidade", product.profundidade],
    ["Fixação", product.fixacao],
  ];
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-2 border-b border-border py-1">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="font-semibold text-right">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const href = quoteHref(product);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="produto-titulo"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded bg-background"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-3 top-3 z-10 rounded bg-background/90 p-2"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="grid md:grid-cols-2">
          <div className="bg-secondary p-4">
            <img
              src={product.photos[active]!.src}
              alt={product.photos[active]!.alt}
              width={1024}
              height={800}
              className="aspect-[4/3] w-full rounded object-cover"
            />
            {product.photos.length > 1 && (
              <div className="mt-3 flex gap-2">
                {product.photos.map((p, i) => (
                  <button
                    key={p.src + i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Ver foto ${i + 1}`}
                    className={`overflow-hidden rounded border-2 ${i === active ? "border-primary" : "border-transparent"}`}
                  >
                    <img src={p.src} alt="" width={96} height={75} className="h-16 w-20 object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col p-6">
            <span className="eyebrow">Acabamento {product.acabamento.toLowerCase()}</span>
            <h3 id="produto-titulo" className="mt-1 font-display text-2xl font-bold">
              {product.name}
            </h3>
            <p className="mt-3 text-muted-foreground">{product.descricao}</p>
            <div className="mt-5">
              <Specs product={product} />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Medidas de exemplo. Outras dimensões sob consulta.
            </p>
            <a
              href={href}
              onClick={href.startsWith("#") ? onClose : undefined}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="btn-7x btn-primary-7x mt-6 w-full"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProdutosDestaque() {
  const [category, setCategory] = useState<string>("");
  const [filters, setFilters] = useState<Filters>({});
  const [open, setOpen] = useState<Product | null>(null);

  useEffect(() => {
    const onCat = (e: Event) => setCategory((e as CustomEvent<string>).detail);
    window.addEventListener(CATEGORY_EVENT, onCat);
    return () => window.removeEventListener(CATEGORY_EVENT, onCat);
  }, []);

  const options = useMemo(() => {
    const o = {} as Record<FilterKey, string[]>;
    for (const { key } of filterKeys)
      o[key] = [...new Set(products.map((p) => p[key]))].filter((v) => v !== "Sob consulta").sort();
    return o;
  }, []);

  const list = products.filter(
    (p) =>
      (!category || p.categorySlugs.includes(category)) &&
      filterKeys.every(({ key }) => !filters[key] || p[key] === filters[key]),
  );

  const hasFilters = category || Object.values(filters).some(Boolean);

  return (
    <section id="produtos" className="section-7x bg-secondary">
      <div className="container-7x">
        <h2 className="text-2xl md:text-3xl">Produtos em destaque</h2>
        <div className="rule-7x mt-3" />
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Prateleiras de parede em MDF: flutuantes, com suporte, grossas e sob medida. Medidas
          exibidas são exemplos de catálogo.
        </p>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Categorias">
          <button
            type="button"
            onClick={() => setCategory("")}
            aria-pressed={!category}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${!category ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}
          >
            Todas
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCategory(c.slug)}
              aria-pressed={category === c.slug}
              className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${category === c.slug ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}
            >
              {c.name.replace("Prateleiras ", "")}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {filterKeys.map(({ key, label }) => (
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
        {hasFilters && (
          <button
            type="button"
            onClick={() => { setCategory(""); setFilters({}); }}
            className="mt-3 text-sm font-semibold text-primary underline"
          >
            Limpar filtros
          </button>
        )}

        {list.length === 0 ? (
          <p className="mt-8 text-muted-foreground">Nenhuma prateleira com esses filtros. Solicite um modelo sob medida.</p>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((product) => (
              <li key={product.id} className="card-7x flex flex-col bg-background">
                <button type="button" onClick={() => setOpen(product)} className="block text-left" aria-label={`Ver detalhes de ${product.name}`}>
                  <img
                    src={product.photos[0]!.src}
                    alt={product.photos[0]!.alt}
                    width={1024}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold">{product.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{product.descricao}</p>
                  <div className="mt-4 flex-1">
                    <Specs product={product} />
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <button type="button" onClick={() => setOpen(product)} className="btn-7x btn-outline-7x">
                      Ver fotos
                    </button>
                    <a
                      href={quoteHref(product)}
                      target={quoteHref(product).startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="btn-7x btn-primary-7x"
                    >
                      Solicitar Orçamento
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {open && <ProductModal product={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
