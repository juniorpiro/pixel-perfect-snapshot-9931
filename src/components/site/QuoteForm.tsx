import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export function QuoteForm({ label = "O que você precisa?", placeholder, cta = "Enviar", prefix = "", initial = "" }: { label?: string; placeholder?: string; cta?: string; prefix?: string; initial?: string }) {
  const [f, setF] = useState({ nome: "", telefone: "", email: "", mensagem: initial });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.from("quote_requests").insert({ ...f, mensagem: prefix + f.mensagem });
    setBusy(false);
    if (error) { toast.error("Não foi possível enviar. Verifique os campos e tente novamente."); return; }
    setSent(true);
  };
  const input = "mt-1 w-full rounded border border-border bg-background px-3 py-2 text-sm font-normal";
  if (sent) return <p role="status" className="rounded border border-primary bg-secondary p-6 text-center font-semibold">Mensagem enviada! Em breve a 7X entra em contato.</p>;
  return (
    <form onSubmit={submit} className="space-y-3">
      <label className="block text-sm font-semibold">Nome<input required minLength={2} maxLength={120} value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} className={input} autoComplete="name" /></label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold">Telefone / WhatsApp<input type="tel" maxLength={30} value={f.telefone} onChange={(e) => setF({ ...f, telefone: e.target.value })} className={input} autoComplete="tel" /></label>
        <label className="block text-sm font-semibold">E-mail<input required type="email" maxLength={200} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={input} autoComplete="email" /></label>
      </div>
      <label className="block text-sm font-semibold">{label}<textarea required minLength={5} rows={6} maxLength={3000} value={f.mensagem} onChange={(e) => setF({ ...f, mensagem: e.target.value })} className={input} placeholder={placeholder} /></label>
      <button disabled={busy} className="btn-7x btn-primary-7x w-full disabled:opacity-60">{busy ? "Enviando…" : cta}</button>
    </form>
  );
}
