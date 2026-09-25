import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { brl } from "@/lib/store";

type Entry = { id: string; tipo: string; descricao: string; categoria: string | null; valor: number; vencimento: string; pago_em: string | null; status: string };
const PAID = ["pagamento_confirmado", "em_separacao", "enviado", "entregue", "pago"];
const month = () => new Date().toISOString().slice(0, 7);
const fmtDate = (d: string) => d.split("-").reverse().join("/");
const inp = "rounded border border-border bg-background px-3 py-2 text-sm";

function Stat({ l, v }: { l: string; v: number }) {
  return <div className="rounded border border-border p-4"><p className="text-xs uppercase tracking-wider text-muted-foreground">{l}</p><p className="mt-1 font-display text-xl font-bold">{brl(v)}</p></div>;
}

export function Financeiro() {
  const qc = useQueryClient();
  const [mes, setMes] = useState(month());
  const [f, setF] = useState({ tipo: "despesa", descricao: "", categoria: "", valor: "", vencimento: new Date().toISOString().slice(0, 10) });

  const { data } = useQuery({
    queryKey: ["admin-fin", mes],
    queryFn: async () => {
      const start = `${mes}-01`;
      const d = new Date(start + "T00:00:00Z");
      d.setUTCMonth(d.getUTCMonth() + 1);
      const end = d.toISOString().slice(0, 10);
      const [e, o] = await Promise.all([
        supabase.from("financial_entries").select("*").gte("vencimento", start).lt("vencimento", end).order("vencimento"),
        supabase.from("orders").select("id, total, status, forma_pagamento").gte("created_at", start).lt("created_at", end),
      ]);
      return { entries: (e.data ?? []) as Entry[], orders: o.data ?? [] };
    },
  });
  const entries = data?.entries ?? [];
  const orders = data?.orders ?? [];
  const pagos = orders.filter((o) => PAID.includes(o.status));
  const vendas = pagos.reduce((s, o) => s + Number(o.total), 0);
  const aReceberPedidos = orders.filter((o) => o.status === "aguardando_pagamento").reduce((s, o) => s + Number(o.total), 0);
  const sum = (tipo: string, status: string) => entries.filter((e) => e.tipo === tipo && e.status === status).reduce((s, e) => s + Number(e.valor), 0);
  const receitasPagas = sum("receita", "pago");
  const despesasPagas = sum("despesa", "pago");
  const aReceber = aReceberPedidos + sum("receita", "pendente");
  const aPagar = sum("despesa", "pendente");
  const saldo = vendas + receitasPagas - despesasPagas;
  const porPagamento = pagos.reduce<Record<string, number>>((m, o) => ({ ...m, [o.forma_pagamento]: (m[o.forma_pagamento] ?? 0) + Number(o.total) }), {});
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin-fin"] });

  const add = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const valor = Number(f.valor.replace(",", "."));
    if (!f.descricao.trim() || !(valor > 0)) { toast.error("Informe descrição e valor."); return; }
    const { error } = await supabase.from("financial_entries").insert({ tipo: f.tipo, descricao: f.descricao.trim(), categoria: f.categoria.trim() || null, valor, vencimento: f.vencimento });
    if (error) { toast.error(error.message); return; }
    toast.success("Lançamento salvo");
    setF({ ...f, descricao: "", categoria: "", valor: "" });
    refresh();
  };
  const setStatus = async (e: Entry, status: string) => {
    const { error } = await supabase.from("financial_entries").update({ status, pago_em: status === "pago" ? new Date().toISOString().slice(0, 10) : null }).eq("id", e.id);
    if (error) toast.error(error.message);
    else refresh();
  };
  const del = async (e: Entry) => {
    if (!confirm(`Excluir "${e.descricao}"?`)) return;
    await supabase.from("financial_entries").delete().eq("id", e.id);
    refresh();
  };
  const exportCsv = () => {
    const rows = [["Tipo", "Descrição", "Categoria", "Valor", "Vencimento", "Pago em", "Situação"], ...entries.map((e) => [e.tipo, e.descricao, e.categoria ?? "", String(e.valor).replace(".", ","), e.vencimento, e.pago_em ?? "", e.status])];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    a.download = `financeiro-${mes}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-3">
        <label className="text-sm font-semibold">Mês <input type="month" value={mes} onChange={(e) => setMes(e.target.value || month())} className={`${inp} ml-2`} /></label>
        <button type="button" onClick={exportCsv} className="btn-7x btn-outline-7x">Exportar CSV</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Stat l="Vendas da loja (pagas)" v={vendas} />
        <Stat l="Outras receitas recebidas" v={receitasPagas} />
        <Stat l="Despesas pagas" v={despesasPagas} />
        <Stat l="A receber" v={aReceber} />
        <Stat l="A pagar" v={aPagar} />
        <Stat l="Saldo do mês" v={saldo} />
      </div>
      {Object.keys(porPagamento).length > 0 && (
        <div>
          <h2 className="text-lg">Vendas por forma de pagamento</h2>
          <ul className="mt-2 text-sm">{Object.entries(porPagamento).map(([k, v]) => <li key={k} className="flex justify-between border-b border-border py-1"><span>{k}</span><strong>{brl(v)}</strong></li>)}</ul>
        </div>
      )}
      <form onSubmit={add} className="grid gap-2 rounded border border-border p-4 sm:grid-cols-6">
        <select aria-label="Tipo" value={f.tipo} onChange={(e) => setF({ ...f, tipo: e.target.value })} className={inp}><option value="despesa">Despesa</option><option value="receita">Receita</option></select>
        <input aria-label="Descrição" placeholder="Descrição" value={f.descricao} onChange={(e) => setF({ ...f, descricao: e.target.value })} className={`${inp} sm:col-span-2`} />
        <input aria-label="Categoria" placeholder="Categoria" value={f.categoria} onChange={(e) => setF({ ...f, categoria: e.target.value })} className={inp} />
        <input aria-label="Valor" placeholder="Valor (R$)" inputMode="decimal" value={f.valor} onChange={(e) => setF({ ...f, valor: e.target.value })} className={inp} />
        <input aria-label="Vencimento" type="date" value={f.vencimento} onChange={(e) => setF({ ...f, vencimento: e.target.value })} className={inp} />
        <button className="btn-7x btn-primary-7x sm:col-span-6">Adicionar lançamento</button>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left"><th className="p-2">Vencimento</th><th className="p-2">Descrição</th><th className="p-2">Tipo</th><th className="p-2 text-right">Valor</th><th className="p-2">Situação</th><th className="p-2"><span className="sr-only">Ações</span></th></tr></thead>
          <tbody>
            {entries.length === 0 && <tr><td colSpan={6} className="p-4 text-center text-muted-foreground">Nenhum lançamento neste mês.</td></tr>}
            {entries.map((e) => (
              <tr key={e.id} className="border-b border-border">
                <td className="p-2">{fmtDate(e.vencimento)}</td>
                <td className="p-2">{e.descricao}{e.categoria && <span className="block text-xs text-muted-foreground">{e.categoria}</span>}</td>
                <td className="p-2">{e.tipo === "receita" ? "Receita" : "Despesa"}</td>
                <td className="p-2 text-right font-semibold">{brl(Number(e.valor))}</td>
                <td className="p-2">
                  <select aria-label="Situação" value={e.status} onChange={(ev) => setStatus(e, ev.target.value)} className={inp}>
                    <option value="pendente">Pendente</option>
                    <option value="pago">{e.tipo === "receita" ? "Recebido" : "Pago"}</option>
                    <option value="cancelado">Cancelado</option>
                  </select>
                </td>
                <td className="p-2"><button type="button" onClick={() => del(e)} className="text-xs font-semibold text-primary underline">Excluir</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
