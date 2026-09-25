/**
 * Estrutura de catálogo preparada para a futura loja.
 * Os dados abaixo são demonstrativos e identificados como temporários.
 * Nenhuma marca, especificação, preço ou código real foi inventado.
 */

import catMadeiras from "@/assets/cat-madeiras.jpg";
import catFerragens from "@/assets/cat-ferragens.jpg";
import catAcessorios from "@/assets/cat-acessorios.jpg";
import catFerramentas from "@/assets/cat-ferramentas.jpg";
import catMarcenaria from "@/assets/cat-marcenaria.jpg";
import catConstrucao from "@/assets/cat-construcao.jpg";

export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const categories: Category[] = [
  {
    slug: "madeiras",
    name: "Madeiras",
    description: "Chapas, painéis e peças de madeira para obra e marcenaria.",
    image: catMadeiras,
    imageAlt: "Madeiras para construção e marcenaria",
  },
  {
    slug: "ferragens",
    name: "Ferragens",
    description: "Dobradiças, suportes, parafusos e fixação em geral.",
    image: catFerragens,
    imageAlt: "Ferragens para construção e montagem de móveis",
  },
  {
    slug: "acessorios",
    name: "Acessórios",
    description: "Corrediças, puxadores, rodízios e complementos para móveis.",
    image: catAcessorios,
    imageAlt: "Acessórios e complementos para montagem de móveis",
  },
  {
    slug: "ferramentas",
    name: "Ferramentas",
    description: "Ferramentas manuais e elétricas para o trabalho diário.",
    image: catFerramentas,
    imageAlt: "Ferramentas manuais e elétricas para obra e marcenaria",
  },
  {
    slug: "materiais-para-marcenaria",
    name: "Materiais para Marcenaria",
    description: "Itens de acabamento e montagem usados na marcenaria.",
    image: catMarcenaria,
    imageAlt: "Materiais de marcenaria sobre bancada de trabalho",
  },
  {
    slug: "materiais-para-construcao",
    name: "Materiais para Construção",
    description: "Materiais de base para etapas da sua obra.",
    image: catConstrucao,
    imageAlt: "Materiais para construção estocados em obra",
  },
];

/**
 * Modelo de produto preparado para receber dados reais do banco de dados
 * (SKU, estoque, preço e integração com marketplaces) em fase futura.
 */
export type Product = {
  id: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  price: number | null;
  promoPrice: number | null;
  sku: string | null;
  availability: "em-breve" | "disponivel" | "indisponivel";
  image: string;
  imageAlt: string;
  /** Conteúdo demonstrativo enquanto o catálogo real não está cadastrado. */
  demo: true;
};

export const featuredProducts: Product[] = [
  {
    id: "demo-1",
    name: "Madeira — item de catálogo",
    categorySlug: "madeiras",
    categoryName: "Madeiras",
    price: null,
    promoPrice: null,
    sku: null,
    availability: "em-breve",
    image: catMadeiras,
    imageAlt: "Madeiras para construção e marcenaria",
    demo: true,
  },
  {
    id: "demo-2",
    name: "Ferragem — item de catálogo",
    categorySlug: "ferragens",
    categoryName: "Ferragens",
    price: null,
    promoPrice: null,
    sku: null,
    availability: "em-breve",
    image: catFerragens,
    imageAlt: "Ferragens para construção e montagem de móveis",
    demo: true,
  },
  {
    id: "demo-3",
    name: "Acessório — item de catálogo",
    categorySlug: "acessorios",
    categoryName: "Acessórios",
    price: null,
    promoPrice: null,
    sku: null,
    availability: "em-breve",
    image: catAcessorios,
    imageAlt: "Acessórios e complementos para montagem de móveis",
    demo: true,
  },
  {
    id: "demo-4",
    name: "Ferramenta — item de catálogo",
    categorySlug: "ferramentas",
    categoryName: "Ferramentas",
    price: null,
    promoPrice: null,
    sku: null,
    availability: "em-breve",
    image: catFerramentas,
    imageAlt: "Ferramentas manuais e elétricas para obra e marcenaria",
    demo: true,
  },
];
