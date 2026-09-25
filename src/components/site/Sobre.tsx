import armazem from "@/assets/armazem-mdf-mdp.jpg";
import { company, sections } from "@/config/site";

export function Sobre() {
  return (
    <section id="sobre" className="section-7x">
      <div className="container-7x grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Institucional</span>
          <h2 className="mt-3 text-2xl md:text-3xl">Quem é a 7X Ferragens e Madeiras</h2>
          <div className="rule-7x mt-3" />
          <p className="mt-5 text-muted-foreground">
            A 7X Ferragens e Madeiras é uma empresa voltada ao comércio de materiais para construção,
            marcenaria e montagem de móveis, oferecendo produtos e soluções para clientes
            profissionais e projetos diversos.
          </p>

          <dl className="mt-6 space-y-1 border-l-2 border-primary pl-4 text-sm">
            <div>
              <dt className="sr-only">Razão social</dt>
              <dd className="font-semibold">{company.legalName}</dd>
            </div>
            <div>
              <dt className="sr-only">CNPJ</dt>
              <dd className="text-muted-foreground">CNPJ: {company.cnpj}</dd>
            </div>
            <div>
              <dt className="sr-only">Localização</dt>
              <dd className="text-muted-foreground">
                {company.address.city} – {company.address.state}
              </dd>
            </div>
          </dl>

          <div className="mt-7">
            <a href={sections.contato} className="btn-7x btn-outline-7x">
              Conheça nossa história
            </a>
          </div>
        </div>

        <img
          src={armazem}
          alt="Armazém com chapas de MDF e MDP organizadas em prateleiras"
          width={1600}
          height={1008}
          loading="lazy"
          decoding="async"
          className="w-full rounded-lg border border-border object-cover"
        />
      </div>
    </section>
  );
}
