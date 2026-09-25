import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { InstPage, instHead } from "@/components/site/InstPage";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/orcamento")({
  head: () => instHead("Solicitar orçamento", "Peça um orçamento de madeiras, MDF, ferragens e prateleiras à 7X Madeira e Ferragens.", "/orcamento"),
  component: Orcamento,
});

function Orcamento() {
  const [f, setF] = useState({ nome: "", telefone: "", email: "", mensagem: "" });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.from("quote_requests").insert(f);
    setBusy(false);
    if (error) { toast.error("Não foi possível enviar. Tente novamente."); return; }
    setSent(true);
  };
  const input = "mt-1 w-full rounded border border-border px-3 py-2 text-sm font-normal";
  return (
    <InstPage eyebrow="Atendimento" title="Solicitar orçamento" intro="Conte o que você precisa e a equipe 7X retorna com o orçamento.">
      <section className="section-7x">
        <div className="container-7x max-w-xl">
          {sent ? (
            <p role="status" className="rounded border border-primary bg-secondary p-6 text-center font-semibold">Solicitação enviada! Em breve a 7X entra em contato.</p>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <label className="block text-sm font-semibold">Nome<input required maxLength={120} value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} className={input} autoComplete="name" /></label>
              <label className="block text-sm font-semibold">Telefone / WhatsApp<input required type="tel" maxLength={30} value={f.telefone} onChange={(e) => setF({ ...f, telefone: e.target.value })} className={input} autoComplete="tel" /></label>
              <label className="block text-sm font-semibold">E-mail<input type="email" maxLength={160} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={input} autoComplete="email" /></label>
              <label className="block text-sm font-semibold">O que você precisa?<textarea required rows={6} maxLength={3000} value={f.mensagem} onChange={(e) => setF({ ...f, mensagem: e.target.value })} className={input} placeholder="Ex.: 10 prateleiras 120x30 preto, entrega em ..." /></label>
              <button disabled={busy} className="btn-7x btn-primary-7x w-full disabled:opacity-60">{busy ? "Enviando…" : "Enviar solicitação"}</button>
            </form>
          )}
        </div>
      </section>
    </InstPage>
  );
}
