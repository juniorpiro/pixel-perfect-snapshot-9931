import { ArrowRight } from "lucide-react";
import { categories, CATEGORY_EVENT } from "@/config/catalog";
import { sections } from "@/config/site";

export function Categorias() {
  return (
    <section id="categorias" className="section-7x">
      <div className="container-7x">
        <h2 className="text-2xl md:text-3xl">Encontre o que você precisa</h2>
        <div className="rule-7x mt-3" />
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Prateleiras de parede em MDF e madeira: escolha pela cor, pelo tipo de fixação ou peça sob medida.
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug} className="card-7x flex flex-col">
              <img
                src={category.image}
                alt={category.imageAlt}
                width={1024}
                height={800}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-bold">{category.name}</h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{category.description}</p>
                <a
                  href={sections.produtos}
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent(CATEGORY_EVENT, { detail: category.slug }))
                  }
                  className="mt-4 inline-flex items-center gap-2 font-display text-sm font-bold text-primary transition-colors hover:text-primary-dark"
                  aria-label={`Ver ${category.name}`}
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
