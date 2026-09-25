/**
 * Catálogo de PRATELEIRAS DE PAREDE em MDF/madeira.
 * Modelos e medidas abaixo são exemplos de catálogo (demonstrativos) até o
 * cadastro real. Nenhum preço, SKU ou marca foi inventado.
 */

import pratBranca from "@/assets/prat-branca.jpg";
import pratPreta from "@/assets/prat-preta.jpg";
import pratAmadeirada from "@/assets/prat-amadeirada.jpg";
import pratColorida from "@/assets/prat-colorida.jpg";
import pratFlutuante from "@/assets/prat-flutuante.jpg";
import pratSuporte from "@/assets/prat-suporte.jpg";
import pratGrossa from "@/assets/prat-grossa.jpg";
import pratSobMedida from "@/assets/prat-sob-medida.jpg";
import pratChanfro from "@/assets/prat-chanfro.jpg";
import pratIsolada from "@/assets/prat-isolada.jpg";

export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const categories: Category[] = [
  { slug: "brancas", name: "Prateleiras Brancas", description: "MDF branco com acabamento liso, para ambientes claros e limpos.", image: pratBranca, imageAlt: "Prateleira branca de MDF instalada em parede cinza clara" },
  { slug: "pretas", name: "Prateleiras Pretas", description: "MDF preto fosco para composições modernas e industriais.", image: pratPreta, imageAlt: "Prateleira preta fosca de MDF fixada em parede branca" },
  { slug: "amadeiradas", name: "Prateleiras Amadeiradas", description: "Padrões madeirados que trazem calor ao ambiente.", image: pratAmadeirada, imageAlt: "Prateleira amadeirada tom carvalho fixada na parede" },
  { slug: "coloridas", name: "Prateleiras Coloridas", description: "Bege, cinza, verde, terracota e outras cores de MDF.", image: pratColorida, imageAlt: "Três prateleiras de MDF nas cores verde, terracota e bege" },
  { slug: "flutuantes", name: "Prateleiras Flutuantes", description: "Fixação invisível: a chapa parece flutuar na parede.", image: pratFlutuante, imageAlt: "Prateleira flutuante cinza sem suportes aparentes" },
  { slug: "com-suporte", name: "Prateleiras com Suporte", description: "Chapa de MDF apoiada em suportes metálicos discretos.", image: pratSuporte, imageAlt: "Prateleira de madeira apoiada em dois suportes pretos" },
  { slug: "grossas", name: "Prateleiras Grossas", description: "Espessura robusta em MDF de 25 mm ou mais.", image: pratGrossa, imageAlt: "Detalhe da espessura de uma prateleira grossa de MDF" },
  { slug: "sob-medida", name: "Prateleiras Sob Medida", description: "Comprimento, profundidade e cor cortados para o seu espaço.", image: pratSobMedida, imageAlt: "Marceneiro medindo chapa de MDF para prateleira sob medida" },
];

export type Photo = { src: string; alt: string };

export type Product = {
  id: string;
  name: string;
  categorySlugs: string[];
  cor: string;
  material: string;
  espessura: string;
  comprimento: string;
  profundidade: string;
  fixacao: string;
  acabamento: string;
  descricao: string;
  photos: Photo[];
  /** Conteúdo demonstrativo enquanto o catálogo real não está cadastrado. */
  demo: true;
};

export const products: Product[] = [
  {
    id: "flutuante-branca", name: "Prateleira Flutuante Branca", categorySlugs: ["brancas", "flutuantes"],
    cor: "Branco", material: "MDF", espessura: "18 mm", comprimento: "80 cm", profundidade: "20 cm", fixacao: "Invisível", acabamento: "Reto",
    descricao: "Chapa única de MDF branco com fixação oculta. Visual limpo e minimalista para salas, quartos e escritórios.",
    photos: [
      { src: pratBranca, alt: "Prateleira flutuante branca instalada na parede" },
      { src: pratChanfro, alt: "Detalhe da borda de prateleira branca de MDF" },
    ], demo: true,
  },
  {
    id: "flutuante-preta", name: "Prateleira Flutuante Preta", categorySlugs: ["pretas", "flutuantes"],
    cor: "Preto", material: "MDF", espessura: "18 mm", comprimento: "100 cm", profundidade: "20 cm", fixacao: "Invisível", acabamento: "Reto",
    descricao: "MDF preto fosco em chapa reta, fixação invisível. Ideal para composições modernas e industriais.",
    photos: [{ src: pratPreta, alt: "Prateleira flutuante preta em parede branca" }], demo: true,
  },
  {
    id: "flutuante-carvalho", name: "Prateleira Flutuante Carvalho", categorySlugs: ["amadeiradas", "flutuantes"],
    cor: "Amadeirado", material: "MDF", espessura: "25 mm", comprimento: "90 cm", profundidade: "20 cm", fixacao: "Invisível", acabamento: "Reto",
    descricao: "Padrão amadeirado tom carvalho com fixação oculta, trazendo calor ao ambiente sem perder a leveza.",
    photos: [
      { src: pratAmadeirada, alt: "Prateleira amadeirada instalada em parede off-white" },
      { src: pratIsolada, alt: "Prateleira amadeirada isolada em fundo branco" },
    ], demo: true,
  },
  {
    id: "flutuante-cinza", name: "Prateleira Flutuante Cinza", categorySlugs: ["coloridas", "flutuantes"],
    cor: "Cinza", material: "MDF", espessura: "18 mm", comprimento: "120 cm", profundidade: "20 cm", fixacao: "Invisível", acabamento: "Reto",
    descricao: "Chapa longa em MDF cinza com fixação totalmente oculta. A peça parece flutuar na parede.",
    photos: [{ src: pratFlutuante, alt: "Prateleira flutuante cinza longa sem suportes aparentes" }], demo: true,
  },
  {
    id: "colorida", name: "Prateleira MDF Colorida", categorySlugs: ["coloridas", "flutuantes"],
    cor: "Colorido", material: "MDF", espessura: "18 mm", comprimento: "100 cm", profundidade: "15 cm", fixacao: "Invisível", acabamento: "Reto",
    descricao: "Disponível em verde, terracota, bege e outras cores de MDF. Combine cores na mesma parede.",
    photos: [{ src: pratColorida, alt: "Prateleiras de MDF nas cores verde, terracota e bege" }], demo: true,
  },
  {
    id: "com-suporte", name: "Prateleira Amadeirada com Suporte", categorySlugs: ["amadeiradas", "com-suporte"],
    cor: "Amadeirado", material: "MDF", espessura: "18 mm", comprimento: "80 cm", profundidade: "20 cm", fixacao: "Suporte aparente", acabamento: "Reto",
    descricao: "Chapa de MDF amadeirado apoiada em dois suportes metálicos pretos discretos. Maior capacidade de carga.",
    photos: [
      { src: pratSuporte, alt: "Prateleira amadeirada com suportes metálicos pretos" },
      { src: pratIsolada, alt: "Chapa amadeirada isolada mostrando espessura e profundidade" },
    ], demo: true,
  },
  {
    id: "grossa", name: "Prateleira MDF Grossa", categorySlugs: ["amadeiradas", "grossas", "flutuantes"],
    cor: "Amadeirado", material: "MDF", espessura: "50 mm", comprimento: "100 cm", profundidade: "25 cm", fixacao: "Invisível", acabamento: "Reto",
    descricao: "Visual robusto com grande espessura aparente. Destaca a profundidade da peça e o padrão madeirado.",
    photos: [
      { src: pratGrossa, alt: "Detalhe da espessura de prateleira grossa de MDF" },
      { src: pratAmadeirada, alt: "Prateleira amadeirada instalada na parede" },
    ], demo: true,
  },
  {
    id: "chanfro-branca", name: "Prateleira Branca com Chanfro", categorySlugs: ["brancas", "flutuantes"],
    cor: "Branco", material: "MDF", espessura: "25 mm", comprimento: "80 cm", profundidade: "20 cm", fixacao: "Invisível", acabamento: "Chanfrado",
    descricao: "Borda frontal com chanfro inclinado, que deixa a prateleira visualmente mais fina e sofisticada.",
    photos: [
      { src: pratChanfro, alt: "Detalhe do chanfro na borda de prateleira branca" },
      { src: pratBranca, alt: "Prateleira branca instalada na parede" },
    ], demo: true,
  },
  {
    id: "sob-medida", name: "Prateleira Sob Medida", categorySlugs: ["sob-medida"],
    cor: "Sob consulta", material: "MDF", espessura: "Sob consulta", comprimento: "Sob consulta", profundidade: "Sob consulta", fixacao: "Sob consulta", acabamento: "Sob consulta",
    descricao: "Informe as medidas do seu espaço, a cor e o tipo de fixação. Cortamos a chapa de MDF para você.",
    photos: [
      { src: pratSobMedida, alt: "Marceneiro medindo chapa de MDF para prateleira sob medida" },
      { src: pratIsolada, alt: "Chapa de MDF amadeirada isolada" },
    ], demo: true,
  },
];

export const filterKeys = [
  { key: "cor", label: "Cor" },
  { key: "comprimento", label: "Comprimento" },
  { key: "profundidade", label: "Profundidade" },
  { key: "espessura", label: "Espessura" },
  { key: "fixacao", label: "Tipo de fixação" },
  { key: "material", label: "Material" },
  { key: "acabamento", label: "Acabamento" },
] as const;

export type FilterKey = (typeof filterKeys)[number]["key"];

export const CATEGORY_EVENT = "7x:categoria";
