import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import prateleiras from "@/assets/pba-avela.jpg";
import mdf from "@/assets/armazem-mdf-mdp.jpg";
import madeiras from "@/assets/cat-madeiras.jpg";
import ferragens from "@/assets/cat-ferragens.jpg";
import acessorios from "@/assets/cat-acessorios.jpg";

/** Apresentação institucional — sem preços. Somente Prateleiras já estão na loja. */
const items = [
  { nome: "Prateleiras", desc: "Prateleiras de parede em MDF com acabamento UV.", img: prateleiras, alt: "Prateleira de parede em MDF padrão Avela", loja: true },
  { nome: "MDF", desc: "Chapas de MDF e MDP para marcenaria.", img: mdf, alt: "Chapas de MDF e MDP armazenadas em prateleiras", loja: false },
  { nome: "Madeiras", desc: "Madeiras para obra e marcenaria.", img: madeiras, alt: "Pilhas de madeira em armazém", loja: false },
  { nome: "Ferragens", desc: "Dobradiças, corrediças, suportes e fixação.", img: ferragens, alt: "Ferragens para móveis sobre bancada", loja: false },
  { nome: "Acessórios", desc: "Puxadores, rodízios, fitas de borda e complementos.", img: acessorios, alt: "Acessórios para móveis: puxadores, rodízios e fitas de borda", loja: false },
];

export function NossosProdutos({ asPage = false }: { asPage?: boolean }) {
  const H = asPage ? "h2" : "h2";
  return (
    <section id="produtos" className="section-7x">
      <div className="container-7x">
        <H className="text-2xl md:text-3xl">Nossos produtos</H>
        <div className="rule-7x mt-3" />
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Conheça as principais linhas da 7X. Compras, preços e disponibilidade ficam na loja virtual.
        </p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((c) => (
            <li key={c.nome} className="card-7x flex flex-col">
              <img src={c.img} alt={c.alt} width={1024} height={800} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold">{c.nome}</h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{c.desc}</p>
                {c.loja ? (
                  <Link to="/loja/prateleiras" className="mt-4 inline-flex items-center gap-2 font-display text-sm font-bold text-primary hover:text-primary-dark">
                    Ver produtos na loja <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="mt-4 text-sm font-semibold text-muted-foreground">Em breve na loja</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
