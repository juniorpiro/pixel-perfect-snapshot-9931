import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { PageShell } from "@/components/site/PageShell";
import { useAuth } from "@/lib/auth";
import { brl } from "@/lib/store";
import { ORDER_STATUS, statusLabel } from "@/lib/orders";
import { supabase } from "@/integrations/supabase/client";
import { Financeiro } from "@/components/admin/Financeiro";

const TABS = {
  dashboard: "Dashboard",
  produtos: "Produtos, preços e estoque",
  estoque: "Movimentações de estoque",
  pedidos: "Pedidos",
  financeiro: "Financeiro",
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
          {aba === "estoque" && <Movimentos />}
          {aba === "pedidos" && <PedidosAdmin />}
          {aba === "financeiro" && <Financeiro />}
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
        supabase.from("products").select("id, sku, preco, inventory(quantidade, minimo, reservado)"),
        supabase.from("orders").select("id, total, status, created_at"),
        supabase.from("quote_requests").select("id, status"),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
      ]);
      const prods = (p.data ?? []) as unknown as { sku: string; preco: number | null; inventory: { quantidade: number; minimo: number } | null }[];
      const valid = (o.data ?? []).filter((x) => x.status !== "cancelado");
      const now = new Date();
      const hoje = now.toISOString().slice(0, 10);
      const mes = hoje.slice(0, 7);
      const sum = (arr: typeof valid) => arr.reduce((s, x) => s + Number(x.total), 0);
      return {
        vendasHoje: sum(valid.filter((x) => x.created_at.slice(0, 10) === hoje)),
        vendasMes: sum(valid.filter((x) => x.created_at.slice(0, 7) === mes)),
        ticket: valid.length ? sum(valid) / valid.length : 0,
        aguardando: valid.filter((x) => x.status === "aguardando_pagamento").length,
        baixo: prods.filter((x) => x.inventory && x.inventory.minimo > 0 && x.inventory.quantidade <= x.inventory.minimo).map((x) => x.sku),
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
    <>
    {data.baixo.length > 0 && (
      <div role="alert" className="mb-4 rounded border border-primary bg-secondary p-4 text-sm">
        <strong>Estoque baixo ({data.baixo.length}):</strong> {data.baixo.join(", ")}
      </div>
    )}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Stat label="Vendas hoje" value={brl(data.vendasHoje)} />
      <Stat label="Vendas no mês" value={brl(data.vendasMes)} />
      <Stat label="Ticket médio" value={brl(data.ticket)} />
      <Stat label="Aguardando pagamento" value={data.aguardando} />
      <Stat label="Produtos" value={data.produtos} />
      <Stat label="Sem preço" value={data.semPreco} />
      <Stat label="Sem estoque" value={data.semEstoque} />
      <Stat label="Pedidos" value={data.pedidos} />
      <Stat label="Vendas (total)" value={brl(data.vendas)} />
      <Stat label="Orçamentos novos" value={data.orcamentos} />
      <Stat label="Clientes" value={data.clientes} />
    </div>
    </>
  );
}

type AdminProduct = {
  id: string; sku: string; nome: string; preco: number | null; peso_kg: number | null; status: string;
  disponivel_loja: boolean; exibir_institucional: boolean; enviar_marketplaces: boolean;
  inventory: { quantidade: number; minimo: number; reservado: number } | null;
};

function Produtos() {
  const qc = useQueryClient();
  const [q, setQ] = useState("");
  const { data = [] } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const { data, error } = await supabase.from("products")
        .select("id, sku, nome, preco, peso_kg, status, disponivel_loja, exibir_institucional, enviar_marketplaces, inventory(quantidade, minimo, reservado)")
        .order("created_at");
      if (error) throw error;
      return data as unknown as AdminProduct[];
    },
  });
  const list = data.filter((p) => !q || (p.sku + p.nome).toLowerCase().includes(q.toLowerCase()));
  const refresh = () => { qc.invalidateQueries({ queryKey: ["admin-products"] }); qc.invalidateQueries({ queryKey: ["store-products"] }); };
  return (
    <>
      <ImportExport data={data} onDone={refresh} />
      <input type="search" aria-label="Filtrar produtos" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtrar por SKU ou nome" className="mb-4 w-full rounded border border-border px-3 py-2 text-sm" />
      <p className="mb-2 text-sm text-muted-foreground">{list.length} de {data.length} produtos · edite e clique em Salvar na linha.</p>
      <div className="overflow-x-auto rounded border border-border">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-left text-xs uppercase tracking-wider">
            <tr><th className="p-2">Produto</th><th className="p-2">Preço (R$)</th><th className="p-2">Estoque</th><th className="p-2">Mínimo</th><th className="p-2">Reservado</th><th className="p-2">Peso (kg)</th><th className="p-2">Loja</th><th className="p-2">Institucional</th><th className="p-2">Marketplaces</th><th className="p-2">Status</th><th className="p-2" /></tr>
          </thead>
          <tbody>{list.map((p) => <ProdutoRow key={p.id} p={p} onSaved={refresh} />)}</tbody>
        </table>
      </div>
    </>
  );
}

function ProdutoRow({ p, onSaved }: { p: AdminProduct; onSaved: () => void }) {
  const [f, setF] = useState({
    preco: p.preco?.toString() ?? "", estoque: String(p.inventory?.quantidade ?? 0), minimo: String(p.inventory?.minimo ?? 0), reservado: String(p.inventory?.reservado ?? 0), peso: p.peso_kg?.toString() ?? "",
    disponivel_loja: p.disponivel_loja, exibir_institucional: p.exibir_institucional, enviar_marketplaces: p.enviar_marketplaces, status: p.status,
  });
  const [busy, setBusy] = useState(false);
  const num = (s: string) => (s.trim() === "" ? null : Number(s.replace(",", ".")));
  const save = async () => {
    setBusy(true);
    const preco = num(f.preco), peso = num(f.peso), estoque = Math.max(0, parseInt(f.estoque || "0", 10));
    const { error } = await supabase.from("products").update({ preco, peso_kg: peso, disponivel_loja: f.disponivel_loja, exibir_institucional: f.exibir_institucional, enviar_marketplaces: f.enviar_marketplaces, status: f.status }).eq("id", p.id);
    const before = p.inventory?.quantidade ?? 0;
    const minimo = Math.max(0, parseInt(f.minimo || "0", 10)), reservado = Math.max(0, parseInt(f.reservado || "0", 10));
    const inv = await supabase.from("inventory").upsert({ product_id: p.id, quantidade: estoque, minimo, reservado, updated_at: new Date().toISOString() });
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
  const duplicate = async () => {
    const { data: src } = await supabase.from("products").select("*").eq("id", p.id).single();
    if (!src) return;
    const { id: _id, created_at: _c, updated_at: _u, ...rest } = src;
    const suf = Date.now().toString(36).slice(-4);
    const { data: n, error } = await supabase.from("products").insert({ ...rest, sku: `${src.sku} COPIA-${suf}`, slug: `${src.slug}-copia-${suf}`, status: "inativo", disponivel_loja: false }).select("id").single();
    if (error) { toast.error(error.message); return; }
    await supabase.from("inventory").insert({ product_id: n.id, quantidade: 0 });
    log("duplicar", "produto", n.id, { origem: p.sku });
    toast.success("Cópia criada (inativa)");
    onSaved();
  };
  const remove = async () => {
    if (!confirm(`Excluir ${p.sku}? Pedidos antigos continuam registrados.`)) return;
    const { error } = await supabase.from("products").delete().eq("id", p.id);
    if (error) { toast.error(error.message); return; }
    log("excluir", "produto", p.id, { sku: p.sku });
    toast.success(`${p.sku} excluído`);
    onSaved();
  };
  const cell = "w-24 rounded border border-border px-2 py-1";
  return (
    <tr className="border-t border-border align-middle">
      <td className="p-2"><span className="font-semibold">{p.sku}</span></td>
      <td className="p-2"><input aria-label={`Preço ${p.sku}`} inputMode="decimal" value={f.preco} onChange={(e) => setF({ ...f, preco: e.target.value })} className={cell} placeholder="—" /></td>
      <td className="p-2"><input aria-label={`Estoque ${p.sku}`} inputMode="numeric" value={f.estoque} onChange={(e) => setF({ ...f, estoque: e.target.value })} className="w-16 rounded border border-border px-2 py-1" /></td>
      <td className="p-2"><input aria-label={`Mínimo ${p.sku}`} inputMode="numeric" value={f.minimo} onChange={(e) => setF({ ...f, minimo: e.target.value })} className="w-14 rounded border border-border px-2 py-1" /></td>
      <td className="p-2"><input aria-label={`Reservado ${p.sku}`} inputMode="numeric" value={f.reservado} onChange={(e) => setF({ ...f, reservado: e.target.value })} className="w-14 rounded border border-border px-2 py-1" /></td>
      <td className="p-2"><input aria-label={`Peso ${p.sku}`} inputMode="decimal" value={f.peso} onChange={(e) => setF({ ...f, peso: e.target.value })} className="w-16 rounded border border-border px-2 py-1" placeholder="—" /></td>
      {(["disponivel_loja", "exibir_institucional", "enviar_marketplaces"] as const).map((k) => (
        <td key={k} className="p-2 text-center"><input type="checkbox" aria-label={`${k} ${p.sku}`} checked={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.checked })} /></td>
      ))}
      <td className="p-2">
        <select aria-label={`Status ${p.sku}`} value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })} className="rounded border border-border px-1 py-1">
          <option value="ativo">Ativo</option><option value="inativo">Inativo</option>
        </select>
      </td>
      <td className="p-2 whitespace-nowrap">
        <button type="button" disabled={busy} onClick={save} className="rounded bg-primary px-3 py-1 font-semibold text-primary-foreground disabled:opacity-60">Salvar</button>
        <button type="button" onClick={duplicate} className="ml-1 rounded border border-border px-2 py-1">Duplicar</button>
        <button type="button" onClick={remove} className="ml-1 rounded border border-border px-2 py-1 text-destructive">Excluir</button>
      </td>
    </tr>
  );
}


function PedidosAdmin() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => (await supabase.from("orders").select("*, order_items(nome, quantidade, preco_unit), order_status_history(status, created_at)").order("created_at", { ascending: false })).data ?? [],
  });
  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    log("status", "pedido", id, { status });
    qc.invalidateQueries({ queryKey: ["admin-orders"] });
    qc.invalidateQueries({ queryKey: ["admin-products"] });
    if (status === "cancelado") toast.success("Pedido cancelado — estoque devolvido");
  };
  if (!data.length) return <p className="text-muted-foreground">Nenhum pedido ainda.</p>;
  return (
    <ul className="space-y-3">
      {data.map((o) => (
        <li key={o.id} className="rounded border border-border p-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong>#{o.numero} · {o.nome}</strong>
            <select aria-label={`Status do pedido ${o.numero}`} value={o.status} onChange={(e) => setStatus(o.id, e.target.value)} className="rounded border border-border px-2 py-1">
              {ORDER_STATUS.map((s) => <option key={s} value={s}>{statusLabel[s]}</option>)}
            </select>
          </div>
          <p className="text-muted-foreground">{new Date(o.created_at).toLocaleString("pt-BR")} · {o.documento} · {o.telefone} · {o.email}</p>
          <p className="text-muted-foreground">{o.endereco}, {o.numero_end} {o.complemento} — {o.bairro}, {o.cidade}/{o.estado} · CEP {o.cep}</p>
          <ul className="mt-2">{o.order_items.map((i, k) => <li key={k}>{i.quantidade}× {i.nome} — {brl(Number(i.preco_unit))}</li>)}</ul>
          <p className="mt-1">Total {brl(Number(o.total))} · {o.forma_pagamento} · frete a combinar</p>
          <details className="mt-2"><summary className="cursor-pointer text-primary">Histórico</summary>
            <ol className="mt-1 text-muted-foreground">{[...o.order_status_history].sort((a, b) => a.created_at.localeCompare(b.created_at)).map((h, k) => <li key={k}>{new Date(h.created_at).toLocaleString("pt-BR")} — {statusLabel[h.status] ?? h.status}</li>)}</ol>
          </details>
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

const CSV_COLS = ["sku", "nome", "preco", "estoque", "minimo", "peso_kg", "status"] as const;

function ImportExport({ data, onDone }: { data: AdminProduct[]; onDone: () => void }) {
  const exportCsv = () => {
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = data.map((p) => [p.sku, p.nome, p.preco ?? "", p.inventory?.quantidade ?? 0, p.inventory?.minimo ?? 0, p.peso_kg ?? "", p.status].map(esc).join(";"));
    const blob = new Blob(["\ufeff" + [CSV_COLS.join(";"), ...rows].join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `produtos-7x-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };
  const importCsv = async (file: File) => {
    const text = (await file.text()).replace(/^\ufeff/, "");
    const [head, ...lines] = text.split(/\r?\n/).filter((l) => l.trim());
    const sep = head!.includes(";") ? ";" : ",";
    const parse = (l: string) => (l.match(new RegExp(`("([^"]|"")*"|[^${sep}]*)(${sep}|$)`, "g")) ?? []).slice(0, -1).map((c) => c.replace(new RegExp(`${sep}$`), "").replace(/^"|"$/g, "").replace(/""/g, '"').trim());
    const cols = parse(head!).map((c) => c.toLowerCase());
    const bySku = new Map(data.map((p) => [p.sku, p]));
    const num = (s?: string) => (!s ? null : Number(s.replace(/\./g, "").replace(",", ".")));
    let ok = 0, skip = 0;
    for (const l of lines) {
      const v = parse(l);
      const get = (k: string) => v[cols.indexOf(k)];
      const p = bySku.get(get("sku") ?? "");
      if (!p) { skip++; continue; }
      const patch: { preco?: number | null; peso_kg?: number | null; status?: string } = {};
      if (cols.includes("preco")) patch.preco = num(get("preco"));
      if (cols.includes("peso_kg")) patch.peso_kg = num(get("peso_kg"));
      if (cols.includes("status") && ["ativo", "inativo"].includes(get("status") ?? "")) patch.status = get("status")!;
      if (Object.keys(patch).length) await supabase.from("products").update(patch).eq("id", p.id);
      if (cols.includes("estoque") || cols.includes("minimo")) {
        const q = cols.includes("estoque") ? Math.max(0, parseInt(get("estoque") || "0", 10)) : p.inventory?.quantidade ?? 0;
        const m = cols.includes("minimo") ? Math.max(0, parseInt(get("minimo") || "0", 10)) : p.inventory?.minimo ?? 0;
        await supabase.from("inventory").upsert({ product_id: p.id, quantidade: q, minimo: m, updated_at: new Date().toISOString() });
        const before = p.inventory?.quantidade ?? 0;
        if (q !== before) await supabase.from("stock_movements").insert({ product_id: p.id, delta: q - before, motivo: "importacao" });
      }
      ok++;
    }
    log("importar", "produto", "csv", { atualizados: ok, ignorados: skip });
    toast.success(`${ok} produtos atualizados${skip ? ` · ${skip} SKUs não encontrados` : ""}`);
    onDone();
  };
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
      <button type="button" onClick={exportCsv} className="rounded border border-border px-3 py-1.5 font-semibold">Exportar planilha (CSV)</button>
      <label className="cursor-pointer rounded border border-border px-3 py-1.5 font-semibold">
        Importar planilha (CSV)
        <input type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) importCsv(f); e.target.value = ""; }} />
      </label>
      <span className="text-muted-foreground">Colunas: {CSV_COLS.join(", ")} — o SKU identifica o produto.</span>
    </div>
  );
}

const MOTIVO: Record<string, string> = { venda_loja: "Venda (loja)", ajuste_admin: "Ajuste manual", cancelamento: "Cancelamento de pedido", importacao: "Importação de planilha" };

function Movimentos() {
  const { data = [] } = useQuery({
    queryKey: ["admin-movements"],
    queryFn: async () => (await supabase.from("stock_movements").select("id, delta, motivo, created_at, products(sku)").order("created_at", { ascending: false }).limit(300)).data ?? [],
  });
  if (!data.length) return <p className="text-muted-foreground">Nenhuma movimentação ainda.</p>;
  return (
    <div className="overflow-x-auto rounded border border-border">
      <table className="w-full text-sm">
        <thead className="bg-secondary text-left text-xs uppercase"><tr><th className="p-2">Data</th><th className="p-2">Produto</th><th className="p-2">Tipo</th><th className="p-2">Quantidade</th></tr></thead>
        <tbody>{data.map((m) => (
          <tr key={m.id} className="border-t border-border">
            <td className="p-2">{new Date(m.created_at).toLocaleString("pt-BR")}</td>
            <td className="p-2">{(m.products as { sku: string } | null)?.sku ?? "—"}</td>
            <td className="p-2">{m.delta > 0 ? "Entrada" : "Saída"} · {MOTIVO[m.motivo] ?? m.motivo}</td>
            <td className={`p-2 font-semibold ${m.delta > 0 ? "text-primary" : ""}`}>{m.delta > 0 ? `+${m.delta}` : m.delta}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
