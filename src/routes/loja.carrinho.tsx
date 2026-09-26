import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { useCart } from "@/lib/cart";
import { brl } from "@/lib/store";
import { productParams } from "@/lib/store";

export const Route = createFileRoute("/loja/carrinho")({
  head: () => ({
    meta: [
      { title: "Carrinho | Loja 7X" },
      { name: "description", content: "Revise os produtos do seu carrinho na loja 7X Madeira e Ferragens." },
      { property: "og:title", content: "Carrinho — Loja 7X" },
      { property: "og:description", content: "Seu carrinho de compras na loja 7X." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Carrinho,
});

export function FreteBox() {
  const [cep, setCep] = useState("");
  const [done, setDone] = useState(false);
  return (
    <div className="rounded border border-border p-4">
      <h3 className="font-display text-sm font-bold uppercase tracking-wider">Calcular frete</h3>
      <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
        <label className="sr-only" htmlFor="cep-frete">CEP</label>
        <input id="cep-frete" inputMode="numeric" value={cep} onChange={(e) => { setCep(e.target.value); setDone(false); }} placeholder="00000-000" pattern="\d{5}-?\d{3}" required
          className="flex-1 rounded border border-border px-3 py-2 text-sm" />
        <button className="btn-7x btn-outline-7x">Calcular</button>
      </form>
      {done && (
        <p className="mt-2 text-sm text-muted-foreground">
          O cálculo automático por Correios/transportadora ainda está em configuração. O frete para o CEP {cep} será confirmado pela 7X após o pedido.
        </p>
      )}
    </div>
  );
}

function Carrinho() {
  const { items, setQty, remove, subtotal } = useCart();
  return (
    <PageShell>
      <PageIntro crumbs={[{ label: "Loja", to: "/loja" }, { label: "Carrinho" }]} title="Carrinho" />
      <StoreNav />
      <section className="section-7x">
        <div className="container-7x">
          {items.length === 0 ? (
            <div className="text-center">
              <p className="text-muted-foreground">Seu carrinho está vazio.</p>
              <Link to="/loja/prateleiras" className="btn-7x btn-primary-7x mt-4">Ver prateleiras</Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
              <ul className="divide-y divide-border rounded border border-border">
                {items.map((i) => (
                  <li key={i.product_id} className="flex flex-wrap items-center gap-4 p-4">
                    {i.image && <img src={i.image} alt="" width={96} height={75} className="h-16 w-20 rounded object-cover" />}
                    <div className="min-w-0 flex-1">
                      <Link to="/loja/prateleiras/$cor/$medida" params={productParams(i)} className="font-display text-sm font-bold hover:text-primary">{i.nome}</Link>
                      <p className="text-sm text-muted-foreground">{brl(i.preco)} / un.</p>
                    </div>
                    <div className="flex items-center rounded border border-border">
                      <button type="button" aria-label="Diminuir" onClick={() => setQty(i.product_id, i.quantidade - 1)} className="p-2"><Minus className="h-4 w-4" /></button>
                      <span className="w-8 text-center">{i.quantidade}</span>
                      <button type="button" aria-label="Aumentar" onClick={() => setQty(i.product_id, i.quantidade + 1)} className="p-2"><Plus className="h-4 w-4" /></button>
                    </div>
                    <span className="w-24 text-right font-semibold">{brl(i.preco * i.quantidade)}</span>
                    <button type="button" aria-label={`Remover ${i.nome}`} onClick={() => remove(i.product_id)} className="p-2 text-muted-foreground hover:text-primary"><Trash2 className="h-4 w-4" /></button>
                  </li>
                ))}
              </ul>
              <aside className="space-y-4">
                <FreteBox />
                <div className="rounded border border-border p-4">
                  <div className="flex justify-between"><span>Subtotal</span><strong>{brl(subtotal)}</strong></div>
                  <div className="mt-1 flex justify-between text-sm text-muted-foreground"><span>Frete</span><span>A combinar</span></div>
                  <Link to="/loja/checkout" className="btn-7x btn-primary-7x mt-4 w-full">Finalizar compra</Link>
                  <Link to="/loja/prateleiras" className="btn-7x btn-outline-7x mt-2 w-full">Continuar comprando</Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
