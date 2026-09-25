import { company, sections } from "@/config/site";
import type { Product } from "@/config/catalog";

/** Link de orçamento: WhatsApp → e-mail → seção de contato (se nada configurado). */
export function quoteHref(product: Product) {
  const msg = `Olá, 7X! Gostaria de um orçamento para: ${product.name}.`;
  const wa = String(company.contact.whatsapp).replace(/\D/g, "");
  if (wa) return `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`;
  if (company.contact.email)
    return `mailto:${company.contact.email}?subject=${encodeURIComponent("Orçamento — " + product.sku)}&body=${encodeURIComponent(msg)}`;
  return sections.contato;
}

export const isExternal = (href: string) => href.startsWith("http");
