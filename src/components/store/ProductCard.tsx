import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { productParams, productAlt, productTitle, brl, BRAND, canBuy, quoteText, dims, finishLabel, productPhotos, type StoreProduct } from "@/lib/store";
import { useCart } from "@/lib/cart";

export function PriceTag({ p }: { p: StoreProduct }) {
  if (p.preco == null) return <span className="text-sm font-bold uppercase text-primary">Preço sob consulta</span>;
  return <span className="font-display text-xl font-bold">{brl(Number(p.preco))}</span>;
}

export function StockTag({ p }: { p: StoreProduct }) {
  return p.estoque > 0 ? (
    <span className="text-xs font-semibold text-primary">{p.estoque} em estoque</span>
  ) : (
    <span className="text-xs font-semibold text-muted-foreground">Indisponível no momento</span>
  );
}

export function ProductCard({ p }: { p: StoreProduct }) {
  const { add } = useCart();
  const photo = productPhotos(p)[0];
  const ok = canBuy(p);
  return (
    <li className="card-7x flex flex-col bg-background">
      <Link to="/loja/prateleiras/$cor/$medida" params={productParams(p)} aria-label={`Ver ${p.nome}`}>
        {photo && (
          <img src={photo.src} alt={productAlt(p)} width={1024} height={800} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-sm font-bold leading-snug">
          <Link to="/loja/prateleiras/$cor/$medida" params={productParams(p)} className="hover:text-primary">{productTitle(p)}</Link>
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{p.sku}</p>
        <p className="text-sm text-muted-foreground">{finishLabel(p)} · {BRAND}</p>
        <div className="mt-3 flex flex-1 items-end justify-between gap-2">
          <PriceTag p={p} />
          <StockTag p={p} />
        </div>
        {p.preco == null ? (
          <Link to="/orcamento" search={{ produto: quoteText(p) }} className="btn-7x btn-outline-7x mt-4 w-full">Solicitar cotação</Link>
        ) : (
        <button
          type="button"
          disabled={!ok}
          onClick={() => {
            add({ product_id: p.id, slug: p.slug, sku: p.sku, nome: p.nome, preco: Number(p.preco), image: photo?.src });
            toast.success("Adicionado ao carrinho");
          }}
          className="btn-7x btn-primary-7x mt-4 w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          Adicionar ao carrinho
        </button>
        )}
      </div>
    </li>
  );
}
