import { ArrowRight } from "lucide-react";
import { categories } from "@/config/catalog";
import { sections } from "@/config/site";

export function Categorias() {
  return (
    <section id="categorias" className="section-7x">
      <div className="container-7x">
        <h2 className="text-2xl md:text-3xl">Encontre o que você precisa</h2>
        <div className="rule-7x mt-3" />
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Categorias preparadas para a futura loja virtual da 7X.
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.slug} className="card-7x flex flex-col">
              <img
                src={category.image}
                alt={category.imageAlt}
                width={928}
                height={720}
                loading="lazy"
                decoding="async"
                className="h-44 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold">{category.name}</h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{category.description}</p>
                <a
                  href={sections.produtos}
                  className="mt-4 inline-flex items-center gap-2 font-display text-sm font-bold text-primary transition-colors hover:text-primary-dark"
                  aria-label={`Ver produtos de ${category.name}`}
                >
                  Ver produtos
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
