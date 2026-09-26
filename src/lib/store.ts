import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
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

/** Fotos por acabamento (image_key do cadastro). Nunca misturar acabamentos. */
const photoMap: Record<string, [string, string]> = {
  "uv-avela": [avela, avelaBorda],
  "uv-branco-artigo": [branco, brancoBorda],
  "uv-preto": [preto, pretoBorda],
  "uv-teka-madri": [teka, tekaBorda],
  "uv-chocolate": [chocolate, chocolateBorda],
};

export type StoreProduct = {
  id: string;
  sku: string;
  slug: string;
  nome: string;
  acabamento: string | null;
  cor: string | null;
  padrao: string | null;
  material: string | null;
  comprimento_cm: number | null;
  profundidade_cm: number | null;
  espessura_cm: number | null;
  peso_kg: number | null;
  descricao: string | null;
  image_key: string | null;
  preco: number | null;
  status: string;
  subcategory_id: string | null;
  estoque: number;
};

export const productPhotos = (p: Pick<StoreProduct, "image_key" | "nome" | "acabamento" | "cor" | "padrao">): Photo[] => {
  const set = p.image_key ? photoMap[p.image_key] : undefined;
  if (!set) return [];
  const fin = `${p.acabamento ?? ""} ${p.cor ?? ""}${p.padrao ? " " + p.padrao : ""}`.trim();
  return [
    { src: set[0], alt: `${p.nome} instalada na parede` },
    { src: set[1], alt: `Detalhe da borda e da superfície — ${fin}` },
  ];
};

export const categoryImage = (key: string | null) => (key ? photoMap[key]?.[0] : undefined);

export const fmtNum = (n: number | null | undefined) => (n == null ? "—" : String(Number(n)).replace(".", ","));
export const dims = (p: StoreProduct) =>
  `${fmtNum(p.comprimento_cm)} × ${fmtNum(p.profundidade_cm)} × ${fmtNum(p.espessura_cm)} cm`;
export const finishLabel = (p: StoreProduct) =>
  `${p.acabamento ?? ""} ${p.cor ?? ""}${p.padrao ? " " + p.padrao : ""}`.trim();
export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const canBuy = (p: StoreProduct) => p.preco != null && p.estoque > 0;

const SELECT =
  "id, sku, slug, nome, acabamento, cor, padrao, material, comprimento_cm, profundidade_cm, espessura_cm, peso_kg, descricao, image_key, preco, status, subcategory_id, inventory(quantidade)";

type Row = Omit<StoreProduct, "estoque"> & { inventory: { quantidade: number } | { quantidade: number }[] | null };
const mapRow = (r: Row): StoreProduct => {
  const inv = Array.isArray(r.inventory) ? r.inventory[0] : r.inventory;
  const { inventory: _i, ...rest } = r;
  return { ...rest, estoque: inv?.quantidade ?? 0 };
};

export type Category = { id: string; slug: string; nome: string; parent_id: string | null; image_key: string | null; ordem: number };

export const categoriesQuery = queryOptions({
  queryKey: ["categories"],
  queryFn: async () => {
    const { data, error } = await supabase.from("categories").select("id, slug, nome, parent_id, image_key, ordem").eq("ativo", true).order("ordem");
    if (error) throw error;
    return data as Category[];
  },
});

export const productsQuery = queryOptions({
  queryKey: ["store-products"],
  queryFn: async () => {
    const { data, error } = await supabase.from("products").select(SELECT).eq("disponivel_loja", true).eq("status", "ativo").order("created_at");
    if (error) throw error;
    return (data as unknown as Row[]).map(mapRow);
  },
});

export const productQuery = (slug: string) =>
  queryOptions({
    queryKey: ["store-product", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select(SELECT).eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data ? mapRow(data as unknown as Row) : null;
    },
  });

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** Busca por nome, SKU, medida (120x30), comprimento, profundidade, cor e acabamento. */
export function matchesSearch(p: StoreProduct, q: string) {
  const query = norm(q);
  if (!query) return true;
  const hay = norm(
    [p.nome, p.sku, finishLabel(p), `${fmtNum(p.comprimento_cm)}x${fmtNum(p.profundidade_cm)}`, dims(p), `${fmtNum(p.comprimento_cm)} cm`, `${fmtNum(p.profundidade_cm)} cm`].join(" "),
  );
  return query.split(" ").every((t) => hay.includes(t));
}

export const filterDefs = [
  { key: "marca", label: "Marca", get: (_p: StoreProduct) => "7X Madeira" },
  { key: "cor", label: "Cor", get: (p: StoreProduct) => p.cor ?? "" },
  { key: "acabamento", label: "Acabamento", get: (p: StoreProduct) => p.acabamento ?? "" },
  { key: "comprimento", label: "Comprimento", get: (p: StoreProduct) => `${fmtNum(p.comprimento_cm)} cm` },
  { key: "profundidade", label: "Profundidade", get: (p: StoreProduct) => `${fmtNum(p.profundidade_cm)} cm` },
  { key: "espessura", label: "Espessura", get: (p: StoreProduct) => `${fmtNum(p.espessura_cm)} cm` },
  { key: "preco", label: "Faixa de preço", get: (p: StoreProduct) => (p.preco == null ? "Sob consulta" : Number(p.preco) < 30 ? "Até R$ 30" : Number(p.preco) < 45 ? "R$ 30 a R$ 45" : "Acima de R$ 45") },
] as const;
export type FilterKey = (typeof filterDefs)[number]["key"];

export const BRAND = "7X Madeira";
/** Texto pré-preenchido do formulário de cotação: produto, SKU, medida, cor, marca. */
export const quoteText = (p: StoreProduct) =>
  `Produto: ${p.nome}\nSKU: ${p.sku}\nMedida: ${dims(p)}\nCor: ${corLabel(p.cor) || "—"}\nMarca: ${BRAND}\nQuantidade: `;

export const SITE_URL = "https://pixel-perfect-snapshot-9931.lovable.app";
const COR_DISPLAY: Record<string, string> = { Avela: "Avelã" };
export const corLabel = (c: string | null) => (c ? COR_DISPLAY[c] ?? c : "");
/** Slug do banco: pba{c}x{p}x1-uv-{cor}. URL pública: /loja/prateleiras/{cor}/{c}x{p}x1-5cm */
export const productParams = (p: Pick<StoreProduct, "slug">) => {
  const m = p.slug.match(/^pba(\d+)x(\d+)x1-uv-(.+)$/);
  return m ? { cor: m[3] ?? "", medida: `${m[1]}x${m[2]}x1-5cm` } : { cor: "outros", medida: p.slug };
};
export const slugFromParams = (cor: string, medida: string) => {
  const m = medida.match(/^(\d+)x(\d+)x1-5cm$/);
  return m ? `pba${m[1]}x${m[2]}x1-uv-${cor}` : medida;
};
export const productUrl = (p: Pick<StoreProduct, "slug">) => {
  const { cor, medida } = productParams(p);
  return `/loja/prateleiras/${cor}/${medida}`;
};
/** Ex.: "Prateleira 60 x 20 x 1,5 cm Avelã" */
export const productTitle = (p: StoreProduct) =>
  `Prateleira ${fmtNum(p.comprimento_cm)} x ${fmtNum(p.profundidade_cm)} x ${fmtNum(p.espessura_cm)} cm ${corLabel(p.cor)}`;
export const productAlt = (p: StoreProduct) =>
  `Prateleira 7X Madeira ${fmtNum(p.comprimento_cm)}x${fmtNum(p.profundidade_cm)}x${fmtNum(p.espessura_cm)}cm ${corLabel(p.cor)} com acabamento UV`;
