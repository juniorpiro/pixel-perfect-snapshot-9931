import { sections } from "@/config/site";

export function CtaComercial() {
  return (
    <section className="bg-primary py-14 text-primary-foreground md:py-16">
      <div className="container-7x flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl text-primary-foreground md:text-3xl">
            Pronto para encontrar o que sua obra precisa?
          </h2>
          <p className="mt-3 text-white/85">
            Conheça nossa linha de produtos e compre de forma prática.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={sections.produtos}
            className="btn-7x bg-background text-foreground hover:bg-secondary"
          >
            Ver produtos
          </a>
          <a href={sections.contato} className="btn-7x btn-outline-light-7x">
            Falar com a 7X
          </a>
        </div>
      </div>
    </section>
  );
}
