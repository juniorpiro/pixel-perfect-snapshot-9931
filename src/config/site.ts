/**
 * Configuração central do site 7X Ferragens e Madeiras.
 *
 * Somente dados oficiais confirmados estão preenchidos.
 * Campos ainda não fornecidos pelo cliente ficam vazios (configuráveis) e
 * a interface esconde automaticamente o que estiver vazio.
 */

export const company = {
  legalName: "7X Ferragens e Madeiras Ltda.",
  tradeName: "7X Ferragens e Madeiras",
  cnpj: "08.681.354/0001-50",
  address: {
    street: "Rua Friedrich Von Voith, 825 – Galpão 7",
    city: "São Paulo",
    state: "SP",
    country: "Brasil",
    postalCode: "", // não informado
  },
  /** Campos configuráveis — preencher quando o cliente fornecer. */
  contact: {
    phone: "",
    whatsapp: "",
    email: "",
    openingHours: "",
  },
  /** Redes sociais — preencher quando confirmadas. */
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
  /** Código do Google Search Console — preencher após a verificação. */
  googleSiteVerification: "",
} as const;

export const seo = {
  title: "7X Ferragens e Madeiras | Madeiras e Ferragens",
  description:
    "Encontre madeiras, ferragens e soluções para construção, marcenaria e montagem de móveis na 7X Ferragens e Madeiras.",
  siteName: "7X Ferragens e Madeiras",
  ogImage: "/og-image.jpg",
} as const;

/** Seções internas da Home (âncoras reais, sem links quebrados). */
export const sections = {
  inicio: "#inicio",
  sobre: "#sobre",
  produtos: "#produtos",
  categorias: "#categorias",
  marketplaces: "#marketplaces",
  contato: "#contato",
} as const;

export type MarketplaceKey =
  | "mercado-livre"
  | "shopee"
  | "amazon"
  | "magalu"
  | "americanas"
  | "aliexpress";

export type MarketplaceChannel = {
  key: MarketplaceKey;
  name: string;
  /** URL da loja no marketplace — configurável, sem URLs fictícias. */
  url: string;
  storeName: string;
  status: "configuracao-pendente" | "ativo";
};

/** Canais de venda. Integrações reais serão implementadas em fase futura. */
export const marketplaces: MarketplaceChannel[] = [
  { key: "mercado-livre", name: "Mercado Livre", url: "", storeName: "", status: "configuracao-pendente" },
  { key: "shopee", name: "Shopee", url: "", storeName: "", status: "configuracao-pendente" },
  { key: "amazon", name: "Amazon", url: "", storeName: "", status: "configuracao-pendente" },
  { key: "magalu", name: "Magazine Luiza", url: "", storeName: "", status: "configuracao-pendente" },
  { key: "americanas", name: "Americanas", url: "", storeName: "", status: "configuracao-pendente" },
  { key: "aliexpress", name: "AliExpress", url: "", storeName: "", status: "configuracao-pendente" },
];
