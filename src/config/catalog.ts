/**
 * Catálogo oficial de PRATELEIRAS (43 produtos).
 * Para adicionar novas cores/medidas/acabamentos basta incluir uma família
 * em `families` ou novas medidas em `sizes` — a página não muda.
 * Padrão de código: PBA + COMPRIMENTO + X + PROFUNDIDADE + X1 + ESPESSURA.
 */

import avela from "@/assets/pba-avela.jpg";
import avelaBorda from "@/assets/pba-avela-borda.jpg";
import branco from "@/assets/prat-branca.jpg";
import brancoBorda from "@/assets/pba-branco-borda.jpg";
import preto from "@/assets/prat-preta.jpg";
import pretoBorda from "@/assets/pba-preto-borda.jpg";
import teka from "@/assets/pba-teka.jpg";
import tekaBorda from "@/assets/pba-teka-borda.jpg";
import chocolate from "@/assets/pba-chocolate.jpg";
import chocolateBorda from "@/assets/pba-chocolate-borda.jpg";

export type Photo = { src: string; alt: string };

export type Family = {
  slug: string;
  /** Sufixo exato usado no SKU (ex.: "UV AVELA"). */
  skuSuffix: string;
  cor: string;
  padrao: string | null;
  acabamento: string;
  descricaoCor: string;
  photos: Photo[];
  /** Medidas [comprimento, profundidade] em cm. */
  sizes: [number, number][];
};

const S = (list: string) =>
  list.split(" ").map((s) => s.split("x").map(Number) as [number, number]);

export const families: Family[] = [
  {
    slug: "uv-avela", skuSuffix: "UV AVELA", cor: "Avela", padrao: null, acabamento: "UV",
    descricaoCor: "padrão amadeirado Avela",
    photos: [
      { src: avela, alt: "Prateleira de parede UV Avela, padrão amadeirado claro" },
      { src: avelaBorda, alt: "Detalhe da borda e da superfície da prateleira UV Avela" },
    ],
    sizes: S("60x20 60x25 60x30 90x20 90x25 90x30 120x20 120x25 120x30 56x8"),
  },
  {
    slug: "uv-branco-artigo", skuSuffix: "UV BRANCO ARTIGO", cor: "Branco", padrao: "Artigo", acabamento: "UV",
    descricaoCor: "branco liso com revestimento UV",
    photos: [
      { src: branco, alt: "Prateleira de parede UV Branco Artigo, branca lisa" },
      { src: brancoBorda, alt: "Detalhe da borda e da superfície da prateleira UV Branco Artigo" },
    ],
    sizes: S("60x20 60x25 60x30 90x20 90x25 90x30 120x20 120x25 120x30"),
  },
  {
    slug: "uv-preto", skuSuffix: "UV PRETO", cor: "Preto", padrao: null, acabamento: "UV",
    descricaoCor: "preto com revestimento UV",
    photos: [
      { src: preto, alt: "Prateleira de parede UV Preto instalada em parede branca" },
      { src: pretoBorda, alt: "Detalhe da borda e da superfície da prateleira UV Preto" },
    ],
    sizes: S("60x20 60x25 60x30 90x20 90x25 90x30 120x20 120x25 120x30 56x8"),
  },
  {
    slug: "uv-teka-madri", skuSuffix: "UV TEKA MADRI", cor: "Teka Madri", padrao: null, acabamento: "UV",
    descricaoCor: "padrão amadeirado Teka Madri",
    photos: [
      { src: teka, alt: "Prateleira de parede UV Teka Madri, padrão amadeirado" },
      { src: tekaBorda, alt: "Detalhe da borda e da superfície da prateleira UV Teka Madri" },
    ],
    sizes: S("60x20 60x30 90x20 120x20 120x30"),
  },
  {
    slug: "uv-chocolate", skuSuffix: "UV CHOCOLATE", cor: "Chocolate", padrao: null, acabamento: "UV",
    descricaoCor: "marrom chocolate com revestimento UV",
    photos: [
      { src: chocolate, alt: "Prateleira de parede UV Chocolate, marrom" },
      { src: chocolateBorda, alt: "Detalhe da borda e da superfície da prateleira UV Chocolate" },
    ],
    sizes: S("60x20 60x25 60x30 90x20 90x25 90x30 120x20 120x25 120x30"),
  },
];

export type Product = {
  slug: string;
  sku: string;
  name: string;
  categoria: string;
  subcategoria: string;
  familySlug: string;
  cor: string;
  padrao: string | null;
  acabamento: string;
  material: string;
  comprimento: number;
  profundidade: number;
  espessura: number;
  tipo: string;
  descricao: string;
  photos: Photo[];
  status: "ativo" | "inativo";
  disponibilidade: string;
};

const ESPESSURA = 1.5;
export const fmt = (n: number) => String(n).replace(".", ",");

export const products: Product[] = families.flatMap((f) =>
  f.sizes.map(([c, p]) => {
    const sku = `PBA${c}X${p}X1 ${fmt(ESPESSURA)}CM ${f.skuSuffix}`;
    return {
      slug: `pba${c}x${p}x1-${f.slug}`,
      sku,
      name: `PRATELEIRA ${sku}`,
      categoria: "Prateleiras",
      subcategoria: `UV ${f.cor}${f.padrao ? " " + f.padrao : ""}`,
      familySlug: f.slug,
      cor: f.cor,
      padrao: f.padrao,
      acabamento: f.acabamento,
      material: "MDF",
      comprimento: c,
      profundidade: p,
      espessura: ESPESSURA,
      tipo: "Prateleira de parede",
      descricao: `Prateleira de parede em MDF com acabamento UV, ${f.descricaoCor}. Medidas: ${c} cm de comprimento, ${p} cm de profundidade e ${fmt(ESPESSURA)} cm de espessura.`,
      photos: f.photos,
      status: "ativo" as const,
      disponibilidade: "Consulte disponibilidade",
    };
  }),
);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const dims = (p: Product) =>
  `${p.comprimento} × ${p.profundidade} × ${fmt(p.espessura)} cm`;

export const finishLabel = (p: Product) =>
  `${p.acabamento} ${p.cor}${p.padrao ? " " + p.padrao : ""}`;

const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** Busca por SKU, nome, cor, medida (ex.: 120x30) e acabamento. */
export function matchesSearch(p: Product, q: string) {
  const query = norm(q);
  if (!query) return true;
  const hay = norm(
    [p.name, p.sku, p.cor, p.padrao ?? "", finishLabel(p), `${p.comprimento}x${p.profundidade}`, dims(p)].join(" "),
  );
  return query.split(" ").every((t) => hay.includes(t));
}

export const filterDefs = [
  { key: "cor", label: "Cor", get: (p: Product) => p.cor },
  { key: "acabamento", label: "Acabamento", get: (p: Product) => p.acabamento },
  { key: "comprimento", label: "Comprimento", get: (p: Product) => `${p.comprimento} cm` },
  { key: "profundidade", label: "Profundidade", get: (p: Product) => `${p.profundidade} cm` },
  { key: "espessura", label: "Espessura", get: (p: Product) => `${fmt(p.espessura)} cm` },
] as const;

export type FilterKey = (typeof filterDefs)[number]["key"];

export const CATEGORY_EVENT = "7x:categoria";
