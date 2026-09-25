import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { categoriesQuery, categoryImage, productsQuery } from "@/lib/store";

export function CategoryGrid() {
  const { data: cats = [] } = useQuery(categoriesQuery);
  const { data: products = [] } = useQuery(productsQuery);
  const subs = cats.filter((c) => c.parent_id);
  return (
    <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {subs.map((c) => {
        const img = categoryImage(c.image_key);
        const n = products.filter((p) => p.subcategory_id === c.id).length;
        return (
          <li key={c.id} className="card-7x flex flex-col">
            <Link to="/loja/prateleiras" search={{ cor: c.slug }}>
              {img && <img src={img} alt={`Prateleira ${c.nome}`} width={1024} height={800} loading="lazy" className="aspect-[4/3] w-full object-cover" />}
            </Link>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-display text-base font-bold">Prateleiras {c.nome}</h3>
              <p className="flex-1 text-sm text-muted-foreground">{n} produtos</p>
              <Link to="/loja/prateleiras" search={{ cor: c.slug }} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-primary">
                Ver produtos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

