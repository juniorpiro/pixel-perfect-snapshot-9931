import { ArrowRight } from "lucide-react";
import { families, products, CATEGORY_EVENT } from "@/config/catalog";
import { sections } from "@/config/site";

export function Categorias() {
  return (
    <section id="categorias" className="section-7x">
      <div className="container-7x">
        <h2 className="text-2xl md:text-3xl">Encontre o que você precisa</h2>
        <div className="rule-7x mt-3" />
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Prateleiras de parede em MDF com acabamento UV, em 5 cores e diversas medidas.
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {families.map((f) => {
            const count = products.filter((p) => p.familySlug === f.slug).length;
            const label = `UV ${f.cor}${f.padrao ? " " + f.padrao : ""}`;
            return (
              <li key={f.slug} className="card-7x flex flex-col">
                <img
                  src={f.photos[0]!.src}
                  alt={f.photos[0]!.alt}
                  width={1024}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-bold">Prateleiras {label}</h3>
                  <p className="mt-1 flex-1 text-sm text-muted-foreground">{count} medidas disponíveis</p>
                  <a
                    href={sections.produtos}
                    onClick={() => window.dispatchEvent(new CustomEvent(CATEGORY_EVENT, { detail: f.cor }))}
                    className="mt-4 inline-flex items-center gap-2 font-display text-sm font-bold text-primary transition-colors hover:text-primary-dark"
                    aria-label={`Ver prateleiras ${label}`}
                  >
                    Ver produtos
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
