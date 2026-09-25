import { Link } from "@tanstack/react-router";
import { dims, finishLabel, type Product } from "@/config/catalog";
import { isExternal, quoteHref } from "@/lib/quote";

export function ProductCard({ product }: { product: Product }) {
  const href = quoteHref(product);
  return (
    <li className="card-7x flex flex-col bg-background">
      <Link to="/prateleiras/$slug" params={{ slug: product.slug }} className="block" aria-label={`Ver ${product.name}`}>
        <img
          src={product.photos[0]!.src}
          alt={product.photos[0]!.alt}
          width={1024}
          height={800}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-sm font-bold leading-snug">
          <Link to="/prateleiras/$slug" params={{ slug: product.slug }} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 font-display text-lg font-bold">{dims(product)}</p>
        <p className="text-sm text-muted-foreground">{finishLabel(product)}</p>
        <a
          href={href}
          target={isExternal(href) ? "_blank" : undefined}
          rel={isExternal(href) ? "noopener noreferrer" : undefined}
          className="btn-7x btn-primary-7x mt-4 w-full"
        >
          Solicitar Orçamento
        </a>
      </div>
    </li>
  );
}
