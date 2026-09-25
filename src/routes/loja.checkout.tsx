import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { brl } from "@/lib/store";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/loja/checkout")({
  head: () => ({
    meta: [
      { title: "Finalizar compra | Loja 7X" },
      { name: "description", content: "Informe seus dados de entrega e pagamento para finalizar o pedido na loja 7X." },
      { property: "og:title", content: "Checkout — Loja 7X" },
      { property: "og:description", content: "Finalize seu pedido na loja 7X." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

const UFS = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");
const PAGAMENTOS = ["Pix", "Boleto", "Cartão (link enviado pela 7X)"];
const ENTREGAS = ["Entrega no endereço (frete a combinar)", "Retirar na loja"];
type F = Record<"nome" | "documento" | "telefone" | "email" | "cep" | "endereco" | "numero" | "complemento" | "bairro" | "cidade" | "estado" | "entrega" | "forma_pagamento", string>;

function Checkout() {
  const { items, subtotal, clear } = useCart();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState<F>({ nome: "", documento: "", telefone: "", email: "", cep: "", endereco: "", numero: "", complemento: "", bairro: "", cidade: "", estado: "", entrega: ENTREGAS[0]!, forma_pagamento: PAGAMENTOS[0]! });

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("nome, documento, telefone, email").eq("id", user.id).maybeSingle().then(({ data }) => {
      setF((cur) => ({ ...cur, nome: cur.nome || data?.nome || "", documento: cur.documento || data?.documento || "", telefone: cur.telefone || data?.telefone || "", email: cur.email || data?.email || (user.email ?? "") }));
    });
    supabase.from("addresses").select("*").order("principal", { ascending: false }).limit(1).then(({ data }) => {
      const a = data?.[0];
      if (a) setF((c) => (c.cep ? c : { ...c, cep: a.cep, endereco: a.endereco, numero: a.numero, complemento: a.complemento ?? "", bairro: a.bairro, cidade: a.cidade, estado: a.estado }));
    });
  }, [user]);

  const buscaCep = async (cep: string) => {
    const d = cep.replace(/\D/g, "");
    if (d.length !== 8) return;
    try {
      const r = await fetch(`https://viacep.com.br/ws/${d}/json/`).then((x) => x.json());
      if (!r.erro) setF((c) => ({ ...c, endereco: r.logradouro || c.endereco, bairro: r.bairro || c.bairro, cidade: r.localidade || c.cidade, estado: r.uf || c.estado }));
    } catch {}
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { data, error } = await supabase.rpc("place_order", {
      _items: items.map((i) => ({ product_id: i.product_id, quantidade: i.quantidade })),
      _cliente: f,
    });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    clear();
    qc.invalidateQueries({ queryKey: ["store-products"] });
    navigate({ to: "/loja/pedidos", search: { novo: data as string } });
  };

  if (!loading && !user) {
    return (
      <PageShell>
        <PageIntro crumbs={[{ label: "Loja", to: "/loja" }, { label: "Checkout" }]} title="Finalizar compra" />
        <StoreNav />
        <div className="container-7x py-16 text-center">
          <p className="text-muted-foreground">Entre ou crie sua conta para finalizar a compra.</p>
          <Link to="/entrar" search={{ redirect: "/loja/checkout" }} className="btn-7x btn-primary-7x mt-4">Entrar ou criar conta</Link>
        </div>
      </PageShell>
    );
  }

  const field = (k: keyof F, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block text-sm font-semibold">{label}
      <input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="mt-1 w-full rounded border border-border px-3 py-2 text-sm font-normal" {...props} />
    </label>
  );

  return (
    <PageShell>
      <PageIntro crumbs={[{ label: "Loja", to: "/loja" }, { label: "Checkout" }]} title="Finalizar compra" />
      <StoreNav />
      <section className="section-7x">
        <div className="container-7x">
          {items.length === 0 ? (
            <div className="text-center">
              <p className="text-muted-foreground">Seu carrinho está vazio.</p>
              <Link to="/loja/prateleiras" className="btn-7x btn-primary-7x mt-4">Ver prateleiras</Link>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_360px]">
              <div className="space-y-8">
                <fieldset className="grid gap-3 sm:grid-cols-2">
                  <legend className="mb-2 font-display text-lg font-bold">Seus dados</legend>
                  {field("documento", "CPF ou CNPJ", { required: true, inputMode: "numeric", pattern: "[\\d.\\-/ ]{11,18}" })}
                  {field("nome", "Nome completo / Razão social", { required: true, autoComplete: "name" })}
                  {field("telefone", "Telefone", { required: true, type: "tel", autoComplete: "tel" })}
                  {field("email", "E-mail", { required: true, type: "email", autoComplete: "email" })}
                </fieldset>
                <fieldset className="grid gap-3 sm:grid-cols-6">
                  <legend className="mb-2 font-display text-lg font-bold">Endereço de entrega</legend>
                  <div className="sm:col-span-2">{field("cep", "CEP", { required: true, inputMode: "numeric", pattern: "\\d{5}-?\\d{3}", onBlur: (e) => buscaCep(e.target.value), autoComplete: "postal-code" })}</div>
                  <div className="sm:col-span-4">{field("endereco", "Endereço", { required: true, autoComplete: "address-line1" })}</div>
                  <div className="sm:col-span-2">{field("numero", "Número", { required: true })}</div>
                  <div className="sm:col-span-4">{field("complemento", "Complemento")}</div>
                  <div className="sm:col-span-2">{field("bairro", "Bairro", { required: true })}</div>
                  <div className="sm:col-span-3">{field("cidade", "Cidade", { required: true })}</div>
                  <label className="block text-sm font-semibold sm:col-span-1">Estado
                    <select required value={f.estado} onChange={(e) => setF({ ...f, estado: e.target.value })} className="mt-1 w-full rounded border border-border px-2 py-2 text-sm font-normal">
                      <option value="">UF</option>
                      {UFS.map((u) => <option key={u}>{u}</option>)}
                    </select>
                  </label>
                </fieldset>
                {[["entrega", "Entrega", ENTREGAS], ["forma_pagamento", "Forma de pagamento", PAGAMENTOS]].map(([k, label, opts]) => (
                  <fieldset key={k as string} className="space-y-2">
                    <legend className="mb-2 font-display text-lg font-bold">{label as string}</legend>
                    {(opts as string[]).map((o) => (
                      <label key={o} className="flex items-center gap-2 rounded border border-border p-3 text-sm">
                        <input type="radio" name={k as string} checked={f[k as keyof F] === o} onChange={() => setF({ ...f, [k as string]: o })} /> {o}
                      </label>
                    ))}
                  </fieldset>
                ))}
                <p className="text-sm text-muted-foreground">Sem pagamento online por enquanto: após o pedido, a 7X entra em contato para confirmar frete e enviar os dados de pagamento.</p>
              </div>
              <aside className="h-fit rounded border border-border p-4">
                <h2 className="font-display text-lg font-bold">Resumo do pedido</h2>
                <ul className="mt-3 divide-y divide-border text-sm">
                  {items.map((i) => (
                    <li key={i.product_id} className="flex justify-between gap-3 py-2"><span>{i.quantidade}× {i.nome}</span><span className="shrink-0">{brl(i.preco * i.quantidade)}</span></li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-border pt-3"><span>Subtotal</span><strong>{brl(subtotal)}</strong></div>
                <div className="flex justify-between text-sm text-muted-foreground"><span>Frete</span><span>A combinar</span></div>
                <button disabled={busy} className="btn-7x btn-primary-7x mt-4 w-full disabled:opacity-60">{busy ? "Enviando…" : "Confirmar pedido"}</button>
              </aside>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
}
