import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/redefinir-senha")({
  head: () => ({
    meta: [
      { title: "Redefinir senha | Loja 7X" },
      { name: "description", content: "Crie uma nova senha para sua conta na loja 7X." },
      { property: "og:title", content: "Redefinir senha — Loja 7X" },
      { property: "og:description", content: "Crie uma nova senha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Redefinir,
});

function Redefinir() {
  const navigate = useNavigate();
  const [senha, setSenha] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: senha });
    setBusy(false);
    if (error) { toast.error("Link inválido ou expirado. Peça um novo link."); return; }
    toast.success("Senha alterada");
    navigate({ to: "/loja/minha-conta" });
  };
  return (
    <PageShell>
      <PageIntro eyebrow="Minha conta" title="Nova senha" />
      <section className="section-7x">
        <form onSubmit={submit} className="container-7x max-w-md space-y-3">
          <label className="block text-sm font-semibold">Nova senha
            <input required type="password" minLength={6} autoComplete="new-password" value={senha} onChange={(e) => setSenha(e.target.value)} className="mt-1 w-full rounded border border-border px-3 py-2.5 text-sm font-normal" />
          </label>
          <button disabled={busy} className="btn-7x btn-primary-7x w-full disabled:opacity-60">Salvar nova senha</button>
        </form>
      </section>
    </PageShell>
  );
}
