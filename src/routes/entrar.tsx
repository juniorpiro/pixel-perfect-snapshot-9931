import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

const safe = (r?: string) => (r && r.startsWith("/") && !r.startsWith("//") ? r : "/loja/minha-conta");

export const Route = createFileRoute("/entrar")({
  validateSearch: (s) => z.object({ redirect: z.string().optional() }).parse(s),
  head: () => ({
    meta: [
      { title: "Entrar ou criar conta | Loja 7X" },
      { name: "description", content: "Acesse sua conta na loja 7X Madeira e Ferragens para comprar e acompanhar pedidos." },
      { property: "og:title", content: "Entrar — Loja 7X" },
      { property: "og:description", content: "Acesse sua conta na loja 7X." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Entrar,
});

function Entrar() {
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "cadastro" | "recuperar">("login");
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ nome: "", email: "", senha: "" });
  const target = safe(redirect);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "recuperar") {
        const { error } = await supabase.auth.resetPasswordForEmail(f.email, { redirectTo: window.location.origin + "/redefinir-senha" });
        if (error) throw error;
        toast.success("Enviamos um link para redefinir sua senha. Confira seu e-mail.");
        setMode("login");
      } else if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email: f.email, password: f.senha });
        if (error) throw error;
        navigate({ to: target });
      } else {
        const { error } = await supabase.auth.signUp({
          email: f.email,
          password: f.senha,
          options: { emailRedirectTo: window.location.origin + target, data: { nome: f.nome } },
        });
        if (error) throw error;
        toast.success("Conta criada! Confirme pelo link enviado ao seu e-mail.");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Não foi possível continuar");
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    sessionStorage.setItem("7x-after-login", target);
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + "/entrar" });
    if (r.error) { toast.error("Não foi possível entrar com Google"); return; }
    if (r.redirected) return;
    navigate({ to: target });
  };

  // Retorno do Google (redirect completo)
  if (typeof window !== "undefined") {
    supabase.auth.getSession().then(({ data }) => {
      const after = sessionStorage.getItem("7x-after-login");
      if (data.session && after) {
        sessionStorage.removeItem("7x-after-login");
        navigate({ to: safe(after) });
      }
    });
  }

  const input = "w-full rounded border border-border px-3 py-2.5 text-sm";
  return (
    <PageShell>
      <PageIntro eyebrow="Minha conta" title={mode === "login" ? "Entrar" : mode === "cadastro" ? "Criar conta" : "Recuperar senha"} />
      <section className="section-7x">
        <div className="container-7x max-w-md">
          <button type="button" onClick={google} className="btn-7x btn-outline-7x w-full">Continuar com Google</button>
          <p className="my-4 text-center text-xs uppercase tracking-wider text-muted-foreground">ou</p>
          <form onSubmit={submit} className="space-y-3">
            {mode === "cadastro" && (
              <label className="block text-sm font-semibold">Nome
                <input required value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} className={input} autoComplete="name" />
              </label>
            )}
            <label className="block text-sm font-semibold">E-mail
              <input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={input} autoComplete="email" />
            </label>
            {mode !== "recuperar" && <label className="block text-sm font-semibold">Senha
              <input required type="password" minLength={6} value={f.senha} onChange={(e) => setF({ ...f, senha: e.target.value })} className={input}
                autoComplete={mode === "login" ? "current-password" : "new-password"} />
            </label>}
            <button disabled={busy} className="btn-7x btn-primary-7x w-full disabled:opacity-60">{mode === "login" ? "Entrar" : mode === "cadastro" ? "Criar conta" : "Enviar link"}</button>
          </form>
          <button type="button" onClick={() => setMode(mode === "login" ? "cadastro" : "login")} className="mt-4 w-full text-sm font-semibold text-primary underline">
            {mode === "login" ? "Não tem conta? Cadastre-se" : "Já tem conta? Entrar"}
          </button>
          {mode === "login" && (
            <button type="button" onClick={() => setMode("recuperar")} className="mt-2 w-full text-sm text-muted-foreground underline">Esqueci minha senha</button>
          )}
        </div>
      </section>
    </PageShell>
  );
}
