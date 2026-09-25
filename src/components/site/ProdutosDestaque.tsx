import { ShoppingCart } from "lucide-react";
import { featuredProducts } from "@/config/catalog";
import { sections } from "@/config/site";

const availabilityLabel: Record<string, string> = {
  "em-breve": "Em breve na loja",
  disponivel: "Disponível",
  indisponivel: "Indisponível",
};

export function ProdutosDestaque() {
  return (
    <section id="produtos" className="section-7x bg-secondary">
      <div className="container-7x">
        <h2 className="text-2xl md:text-3xl">Produtos em destaque</h2>
        <div className="rule-7x mt-3" />
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Conteúdo demonstrativo. O catálogo real, com preços, estoque e códigos, será cadastrado na
          próxima fase do projeto.
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <li key={product.id} className="card-7x flex flex-col bg-background">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  width={928}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-40 w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded bg-ink/85 px-2 py-1 font-display text-[10px] font-bold uppercase tracking-wider text-ink-foreground">
                  Exemplo temporário
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {product.categoryName}
                </span>
                <h3 className="mt-1 font-display text-base font-bold">{product.name}</h3>
                <dl className="mt-3 space-y-1 text-sm text-muted-foreground">
                  <div className="flex justify-between gap-2">
                    <dt>Preço</dt>
                    <dd>{product.price === null ? "A definir" : product.price}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>SKU</dt>
                    <dd>{product.sku ?? "A cadastrar"}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Disponibilidade</dt>
                    <dd>{availabilityLabel[product.availability]}</dd>
                  </div>
                </dl>
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    disabled
                    className="btn-7x btn-primary-7x w-full cursor-not-allowed opacity-50"
                    aria-label={`Comprar ${product.name} — disponível na próxima fase`}
                  >
                    Comprar
                  </button>
                  <button
                    type="button"
                    disabled
                    className="btn-7x btn-outline-7x w-full cursor-not-allowed opacity-50"
                    aria-label={`Adicionar ${product.name} ao carrinho — disponível na próxima fase`}
                  >
                    <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                    Adicionar ao carrinho
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <a href={sections.marketplaces} className="btn-7x btn-dark-7x">
            Ver canais de venda
          </a>
        </div>
      </div>
    </section>
  );
}
