import heroImage from "@/assets/hero-madeira-ferragens.jpg";
import { sections } from "@/config/site";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-ink">
      <img
        src={heroImage}
        alt="Madeiras e ferragens para construção e marcenaria"
        width={1920}
        height={1088}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30"
      />

      <div className="container-7x relative py-16 md:py-24">
        <div className="max-w-2xl">
          <span className="eyebrow text-white/80">7X Ferragens e Madeiras</span>
          <h1 className="mt-3 text-4xl leading-[1.05] text-ink-foreground md:text-6xl">
            Madeira e Ferragens para sua Obra
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/80 md:text-lg">
            Produtos para construção, marcenaria e montagem de móveis, com qualidade, variedade e
            praticidade para sua compra.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={sections.produtos} className="btn-7x btn-primary-7x">
              Comprar agora
            </a>
            <a href={sections.sobre} className="btn-7x btn-outline-light-7x">
              Conheça a 7X
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
