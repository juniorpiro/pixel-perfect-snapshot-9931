import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { PageShell } from "@/components/site/PageShell";
import { useAuth } from "@/lib/auth";
import { brl } from "@/lib/store";
import { supabase } from "@/integrations/supabase/client";

const TABS = {
  dashboard: "Dashboard",
  produtos: "Produtos, preços e estoque",
  pedidos: "Pedidos",
  orcamentos: "Orçamentos",
  clientes: "Clientes",
  integracoes: "Integrações / Marketplaces",
  logs: "Logs",
} as const;
type Tab = keyof typeof TABS;

export const Route = createFileRoute("/admin")({
  validateSearch: (s) => z.object({ aba: z.enum(Object.keys(TABS) as [Tab, ...Tab[]]).optional() }).parse(s),
  head: () => ({
    meta: [
      { title: "Painel administrativo | 7X" },
      { name: "description", content: "Painel administrativo da 7X Madeira e Ferragens." },
      { property: "og:title", content: "Painel 7X" },
      { property: "og:description", content: "Área restrita." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Admin,
});

const log = (acao: string, entidade: string, entidade_id: string, detalhes: object) =>
  supabase.auth.getUser().then(({ data }) =>
    supabase.from("audit_logs").insert({ acao, entidade, entidade_id, detalhes: detalhes as never, user_id: data.user?.id ?? null }),
  );

function Admin() {
  const { aba = "dashboard" } = Route.useSearch();
  const { user, loading, isAdmin } = useAuth();

  if (loading) return <PageShell><p className="container-7x py-16">Carregando…</p></PageShell>;
  if (!user || !isAdmin)
    return (
      <PageShell>
        <div className="container-7x py-16 text-center">
          <h1 className="text-2xl">Área restrita</h1>
          <p className="mt-2 text-muted-foreground">Acesso apenas para administradores da 7X.</p>
          {!user && <Link to="/entrar" search={{ redirect: "/admin" }} className="btn-7x btn-primary-7x mt-4">Entrar</Link>}
        </div>
      </PageShell>
    );

  return (
    <PageShell>
      <div className="container-7x grid gap-6 py-8 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Painel" className="flex gap-1 overflow-x-auto lg:flex-col">
          {(Object.keys(TABS) as Tab[]).map((t) => (
            <Link key={t} to="/admin" search={{ aba: t }} className={`shrink-0 rounded px-3 py-2 text-sm font-semibold ${aba === t ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>
              {TABS[t]}
            </Link>
          ))}
        </nav>
        <div className="min-w-0">
          <h1 className="text-2xl">{TABS[aba]}</h1>
          <div className="rule-7x mb-6 mt-3" />
          {aba === "dashboard" && <Dashboard />}
          {aba === "produtos" && <Produtos />}
          {aba === "pedidos" && <PedidosAdmin />}
          {aba === "orcamentos" && <Orcamentos />}
          {aba === "clientes" && <Clientes />}
          {aba === "integracoes" && <Integracoes />}
          {aba === "logs" && <Logs />}
        </div>
      </div>
    </PageShell>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded border border-border p-4"><p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p><p className="mt-1 font-display text-2xl font-bold">{value}</p></div>;
}

function Dashboard() {
  const { data } = useQuery({
    queryKey: ["admin-dash"],
    queryFn: async () => {
      const [p, o, q, c] = await Promise.all([
        supabase.from("products").select("id, preco, inventory(quantidade)"),
        supabase.from("orders").select("id, total, status"),
        supabase.from("quote_requests").select("id, status"),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
      ]);
      const prods = (p.data ?? []) as unknown as { preco: number | null; inventory: { quantidade: number } | null }[];
      return {
        produtos: prods.length,
        semPreco: prods.filter((x) => x.preco == null).length,
        semEstoque: prods.filter((x) => !x.inventory?.quantidade).length,
        pedidos: o.data?.length ?? 0,
        vendas: (o.data ?? []).filter((x) => x.status !== "cancelado").reduce((s, x) => s + Number(x.total), 0),
        orcamentos: (q.data ?? []).filter((x) => x.status === "novo").length,
        clientes: c.count ?? 0,
      };
    },
  });
  if (!data) return <p>Carregando…</p>;
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Stat label="Produtos" value={data.produtos} />
      <Stat label="Sem preço" value={data.semPreco} />
      <Stat label="Sem estoque" value={data.semEstoque} />
      <Stat label="Pedidos" value={data.pedidos} />
      <Stat label="Vendas" value={brl(data.vendas)} />
      <Stat label="Orçamentos novos" value={data.orcamentos} />
      <Stat label="Clientes" value={data.clientes} />
    </div>
  );
}

type AdminProduct = {
  id: string; sku: string; nome: string; preco: number | null; peso_kg: number | null; status: string;
  disponivel_loja: boolean; exibir_institucional: boolean; enviar_marketplaces: boolean;
  inventory: { quantidade: number } | null;
};

function Produtos() {
  const qc = useQueryClient();
  const [q, setQ] = useState("");
  const { data = [] } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const { data, error } = await supabase.from("products")
        .select("id, sku, nome, preco, peso_kg, status, disponivel_loja, exibir_institucional, enviar_marketplaces, inventory(quantidade)")
        .order("created_at");
      if (error) throw error;
      return data as unknown as AdminProduct[];
    },
  });
  const list = data.filter((p) => !q || (p.sku + p.nome).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <input type="search" aria-label="Filtrar produtos" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtrar por SKU ou nome" className="mb-4 w-full rounded border border-border px-3 py-2 text-sm" />
      <p className="mb-2 text-sm text-muted-foreground">{list.length} de {data.length} produtos · edite e clique em Salvar na linha.</p>
      <div className="overflow-x-auto rounded border border-border">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-left text-xs uppercase tracking-wider">
            <tr><th className="p-2">Produto</th><th className="p-2">Preço (R$)</th><th className="p-2">Estoque</th><th className="p-2">Peso (kg)</th><th className="p-2">Loja</th><th className="p-2">Institucional</th><th className="p-2">Marketplaces</th><th className="p-2">Status</th><th className="p-2" /></tr>
          </thead>
          <tbody>{list.map((p) => <ProdutoRow key={p.id} p={p} onSaved={() => { qc.invalidateQueries({ queryKey: ["admin-products"] }); qc.invalidateQueries({ queryKey: ["store-products"] }); }} />)}</tbody>
        </table>
      </div>
    </>
  );
}

function ProdutoRow({ p, onSaved }: { p: AdminProduct; onSaved: () => void }) {
  const [f, setF] = useState({
    preco: p.preco?.toString() ?? "", estoque: String(p.inventory?.quantidade ?? 0), peso: p.peso_kg?.toString() ?? "",
    disponivel_loja: p.disponivel_loja, exibir_institucional: p.exibir_institucional, enviar_marketplaces: p.enviar_marketplaces, status: p.status,
  });
  const [busy, setBusy] = useState(false);
  const num = (s: string) => (s.trim() === "" ? null : Number(s.replace(",", ".")));
  const save = async () => {
    setBusy(true);
    const preco = num(f.preco), peso = num(f.peso), estoque = Math.max(0, parseInt(f.estoque || "0", 10));
    const { error } = await supabase.from("products").update({ preco, peso_kg: peso, disponivel_loja: f.disponivel_loja, exibir_institucional: f.exibir_institucional, enviar_marketplaces: f.enviar_marketplaces, status: f.status }).eq("id", p.id);
    const before = p.inventory?.quantidade ?? 0;
    const inv = estoque !== before ? await supabase.from("inventory").upsert({ product_id: p.id, quantidade: estoque, updated_at: new Date().toISOString() }) : { error: null };
    if (!error && !inv.error && estoque !== before) {
      const { data } = await supabase.auth.getUser();
      await supabase.from("stock_movements").insert({ product_id: p.id, delta: estoque - before, motivo: "ajuste_admin", user_id: data.user?.id ?? null });
    }
    setBusy(false);
    if (error || inv.error) { toast.error((error ?? inv.error)!.message); return; }
    log("atualizar", "produto", p.id, { sku: p.sku, preco, estoque, peso });
    toast.success(`${p.sku} salvo`);
    onSaved();
  };
  const cell = "w-24 rounded border border-border px-2 py-1";
  return (
    <tr className="border-t border-border align-middle">
      <td className="p-2"><span className="font-semibold">{p.sku}</span></td>
      <td className="p-2"><input aria-label={`Preço ${p.sku}`} inputMode="decimal" value={f.preco} onChange={(e) => setF({ ...f, preco: e.target.value })} className={cell} placeholder="—" /></td>
      <td className="p-2"><input aria-label={`Estoque ${p.sku}`} inputMode="numeric" value={f.estoque} onChange={(e) => setF({ ...f, estoque: e.target.value })} className="w-16 rounded border border-border px-2 py-1" /></td>
      <td className="p-2"><input aria-label={`Peso ${p.sku}`} inputMode="decimal" value={f.peso} onChange={(e) => setF({ ...f, peso: e.target.value })} className="w-16 rounded border border-border px-2 py-1" placeholder="—" /></td>
      {(["disponivel_loja", "exibir_institucional", "enviar_marketplaces"] as const).map((k) => (
        <td key={k} className="p-2 text-center"><input type="checkbox" aria-label={`${k} ${p.sku}`} checked={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.checked })} /></td>
      ))}
      <td className="p-2">
        <select aria-label={`Status ${p.sku}`} value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })} className="rounded border border-border px-1 py-1">
          <option value="ativo">Ativo</option><option value="inativo">Inativo</option>
        </select>
      </td>
      <td className="p-2"><button type="button" disabled={busy} onClick={save} className="rounded bg-primary px-3 py-1 font-semibold text-primary-foreground disabled:opacity-60">Salvar</button></td>
    </tr>
  );
}

const ORDER_STATUS = ["aguardando_pagamento", "pago", "enviado", "entregue", "cancelado"];

function PedidosAdmin() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => (await supabase.from("orders").select("*, order_items(nome, quantidade, preco_unit)").order("created_at", { ascending: false })).data ?? [],
  });
  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    log("status", "pedido", id, { status });
    qc.invalidateQueries({ queryKey: ["admin-orders"] });
  };
  if (!data.length) return <p className="text-muted-foreground">Nenhum pedido ainda.</p>;
  return (
    <ul className="space-y-3">
      {data.map((o) => (
        <li key={o.id} className="rounded border border-border p-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong>#{o.numero} · {o.nome}</strong>
            <select aria-label={`Status do pedido ${o.numero}`} value={o.status} onChange={(e) => setStatus(o.id, e.target.value)} className="rounded border border-border px-2 py-1">
              {ORDER_STATUS.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
            </select>
          </div>
          <p className="text-muted-foreground">{new Date(o.created_at).toLocaleString("pt-BR")} · {o.documento} · {o.telefone} · {o.email}</p>
          <p className="text-muted-foreground">{o.endereco}, {o.numero_end} {o.complemento} — {o.bairro}, {o.cidade}/{o.estado} · CEP {o.cep}</p>
          <ul className="mt-2">{o.order_items.map((i, k) => <li key={k}>{i.quantidade}× {i.nome} — {brl(Number(i.preco_unit))}</li>)}</ul>
          <p className="mt-1">Total {brl(Number(o.total))} · {o.forma_pagamento} · frete a combinar</p>
        </li>
      ))}
    </ul>
  );
}

function Orcamentos() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["admin-quotes"],
    queryFn: async () => (await supabase.from("quote_requests").select("*").order("created_at", { ascending: false })).data ?? [],
  });
  const done = async (id: string) => {
    await supabase.from("quote_requests").update({ status: "respondido" }).eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin-quotes"] });
  };
  if (!data.length) return <p className="text-muted-foreground">Nenhuma solicitação de orçamento.</p>;
  return (
    <ul className="space-y-3">
      {data.map((q) => (
        <li key={q.id} className="rounded border border-border p-4 text-sm">
          <div className="flex justify-between gap-2"><strong>{q.nome}</strong><span>{q.status}</span></div>
          <p className="text-muted-foreground">{new Date(q.created_at).toLocaleString("pt-BR")} · {q.telefone} · {q.email}</p>
          <p className="mt-2 whitespace-pre-line">{q.mensagem}</p>
          {q.status !== "respondido" && <button type="button" onClick={() => done(q.id)} className="mt-2 font-semibold text-primary underline">Marcar como respondido</button>}
        </li>
      ))}
    </ul>
  );
}

function Clientes() {
  const { data = [] } = useQuery({
    queryKey: ["admin-clients"],
    queryFn: async () => (await supabase.from("profiles").select("*").order("created_at", { ascending: false })).data ?? [],
  });
  return (
    <div className="overflow-x-auto rounded border border-border">
      <table className="w-full text-sm">
        <thead className="bg-secondary text-left text-xs uppercase"><tr><th className="p-2">Nome</th><th className="p-2">E-mail</th><th className="p-2">Documento</th><th className="p-2">Telefone</th><th className="p-2">Desde</th></tr></thead>
        <tbody>{data.map((c) => <tr key={c.id} className="border-t border-border"><td className="p-2">{c.nome}</td><td className="p-2">{c.email}</td><td className="p-2">{c.documento}</td><td className="p-2">{c.telefone}</td><td className="p-2">{new Date(c.created_at).toLocaleDateString("pt-BR")}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

function Integracoes() {
  const { data = [] } = useQuery({
    queryKey: ["admin-integrations"],
    queryFn: async () => (await supabase.from("integrations").select("*").order("nome")).data ?? [],
  });
  return (
    <>
      <p className="mb-4 text-sm text-muted-foreground">Marketplaces não aparecem no site público. A sincronização por API (SKU, nome, descrição, fotos, categoria, preço, estoque, peso, dimensões) será ativada numa fase futura, usando os produtos marcados como "Marketplaces".</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {data.map((i) => <li key={i.id} className="rounded border border-border p-4"><strong>{i.nome}</strong><p className="text-sm text-muted-foreground">{i.status}</p></li>)}
      </ul>
    </>
  );
}

function Logs() {
  const { data = [] } = useQuery({
    queryKey: ["admin-logs"],
    queryFn: async () => (await supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(200)).data ?? [],
  });
  if (!data.length) return <p className="text-muted-foreground">Sem registros.</p>;
  return (
    <ul className="divide-y divide-border rounded border border-border text-sm">
      {data.map((l) => <li key={l.id} className="p-2">{new Date(l.created_at).toLocaleString("pt-BR")} · {l.acao} {l.entidade} · <code className="text-xs">{JSON.stringify(l.detalhes)}</code></li>)}
    </ul>
  );
}
