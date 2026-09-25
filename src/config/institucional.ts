import prateleiras from "@/assets/pba-avela.jpg";
import prateleirasPreta from "@/assets/prat-preta.jpg";
import prateleirasBranca from "@/assets/prat-branca.jpg";
import chocolate from "@/assets/pba-chocolate.jpg";
import teka from "@/assets/pba-teka.jpg";
import mdf from "@/assets/armazem-mdf-mdp.jpg";
import madeiras from "@/assets/cat-madeiras.jpg";
import ferragens from "@/assets/cat-ferragens.jpg";
import acessorios from "@/assets/cat-acessorios.jpg";

/** Categorias institucionais. `loja` = já disponível na loja virtual. */
export const categorias = [
  {
    slug: "prateleiras", nome: "Prateleiras", img: prateleiras, alt: "Prateleira de parede em MDF com acabamento UV Avela",
    desc: "Prateleiras de parede em MDF com acabamento UV, em cinco padrões e diversas medidas.",
    aplicacoes: ["Salas e quartos", "Cozinhas e lavanderias", "Escritórios e lojas"], loja: true,
  },
  {
    slug: "mdf", nome: "MDF", img: mdf, alt: "Chapas de MDF e MDP armazenadas em prateleiras",
    desc: "Chapas de MDF e MDP para marcenaria, móveis planejados e projetos sob medida.",
    aplicacoes: ["Móveis planejados", "Marcenaria", "Revestimentos"], loja: false,
  },
  {
    slug: "madeiras", nome: "Madeiras", img: madeiras, alt: "Madeiras empilhadas em armazém",
    desc: "Madeiras para construção, reformas e trabalhos de marcenaria.",
    aplicacoes: ["Construção civil", "Reformas", "Estruturas"], loja: false,
  },
  {
    slug: "ferragens", nome: "Ferragens", img: ferragens, alt: "Ferragens para móveis organizadas em prateleiras",
    desc: "Dobradiças, corrediças, suportes e itens de fixação para montagem de móveis.",
    aplicacoes: ["Montagem de móveis", "Portas e gavetas", "Fixação"], loja: false,
  },
  {
    slug: "acessorios", nome: "Acessórios", img: acessorios, alt: "Acessórios para marcenaria organizados em prateleiras",
    desc: "Puxadores, acabamentos e complementos para finalizar seus projetos.",
    aplicacoes: ["Acabamento de móveis", "Decoração", "Complementos"], loja: false,
  },
] as const;

export const solucoes = [
  { titulo: "Corte", texto: "Corte de chapas conforme a medida do seu projeto, para reduzir perdas e agilizar a montagem." },
  { titulo: "Soluções em madeira", texto: "Madeiras para obra, reforma e marcenaria, com orientação na escolha do material." },
  { titulo: "MDF", texto: "Chapas de MDF e MDP para móveis, painéis e projetos planejados." },
  { titulo: "Ferragens", texto: "Ferragens e itens de fixação para montagem e acabamento de móveis." },
  { titulo: "Atendimento para projetos", texto: "Apoio no levantamento de materiais a partir do seu projeto ou lista." },
  { titulo: "Soluções sob medida", texto: "Atendimento para necessidades específicas de medidas e acabamentos." },
];

/** Exemplos de aplicação (não são obras realizadas). */
export const aplicacoes = [
  { img: prateleiras, titulo: "Prateleira Avela", texto: "Aplicação em parede de sala.", alt: "Prateleira Avela instalada em parede" },
  { img: prateleirasPreta, titulo: "Prateleira Preto", texto: "Visual contemporâneo para escritórios.", alt: "Prateleira preta instalada em parede" },
  { img: prateleirasBranca, titulo: "Prateleira Branco Artigo", texto: "Leveza para quartos e lavanderias.", alt: "Prateleira branca instalada em parede" },
  { img: chocolate, titulo: "Prateleira Chocolate", texto: "Tom amadeirado escuro para ambientes aconchegantes.", alt: "Prateleira chocolate instalada em parede" },
  { img: teka, titulo: "Prateleira Teka Madri", texto: "Padrão madeirado claro.", alt: "Prateleira Teka Madri instalada em parede" },
  { img: mdf, titulo: "Chapas de MDF", texto: "Matéria-prima para móveis planejados.", alt: "Chapas de MDF armazenadas" },
];

export type Artigo = { slug: string; titulo: string; resumo: string; categoria: string; img: string; alt: string; corpo: { h?: string; p: string }[] };

export const artigos: Artigo[] = [
  {
    slug: "como-escolher-a-profundidade-da-prateleira",
    titulo: "Como escolher a profundidade da prateleira",
    resumo: "20, 25 ou 30 cm? Veja como escolher a medida certa para cada uso.",
    categoria: "Dicas", img: prateleiras, alt: "Prateleira de parede em MDF",
    corpo: [
      { p: "A profundidade é a medida que vai da parede até a borda da frente. Ela define o que cabe na prateleira e o quanto ela avança no ambiente." },
      { h: "Prateleiras de 20 cm", p: "Boas para livros pequenos, porta-retratos, temperos e objetos decorativos. Ocupam pouco espaço em corredores e banheiros." },
      { h: "Prateleiras de 25 cm", p: "Uma medida intermediária, versátil para salas, quartos e escritórios." },
      { h: "Prateleiras de 30 cm", p: "Indicadas para livros maiores, caixas organizadoras e utensílios de cozinha ou lavanderia." },
      { h: "Dica final", p: "Meça o maior objeto que vai ficar na prateleira e escolha uma profundidade um pouco maior que ele." },
    ],
  },
  {
    slug: "mdf-ou-mdp-qual-a-diferenca",
    titulo: "MDF ou MDP: qual a diferença?",
    resumo: "Entenda as diferenças entre as duas chapas mais usadas na marcenaria.",
    categoria: "Materiais", img: mdf, alt: "Chapas de MDF e MDP armazenadas",
    corpo: [
      { p: "MDF e MDP são chapas de madeira reconstituída muito usadas em móveis, mas têm composições diferentes." },
      { h: "MDF", p: "Formado por fibras de madeira finas e homogêneas. Permite usinagem, bordas arredondadas e pintura com bom acabamento." },
      { h: "MDP", p: "Formado por partículas de madeira em camadas. É indicado para peças retas, como laterais e prateleiras de móveis." },
      { h: "Como escolher", p: "Para peças com recortes e detalhes, o MDF costuma ser a escolha. Para estruturas retas, o MDP é uma alternativa comum." },
    ],
  },
  {
    slug: "cuidados-com-acabamento-uv",
    titulo: "Cuidados com o acabamento UV",
    resumo: "Como limpar e conservar prateleiras com acabamento UV.",
    categoria: "Conservação", img: chocolate, alt: "Detalhe de prateleira com acabamento UV",
    corpo: [
      { p: "O acabamento UV forma uma superfície lisa e brilhante sobre a chapa. Com cuidados simples, ele se mantém bonito por mais tempo." },
      { h: "Limpeza", p: "Use pano macio levemente umedecido com água e sabão neutro. Seque em seguida." },
      { h: "Evite", p: "Produtos abrasivos, esponjas ásperas, solventes e excesso de água." },
      { h: "No uso diário", p: "Respeite a carga adequada para a medida e fixe a prateleira com suportes apropriados para o tipo de parede." },
    ],
  },
];
