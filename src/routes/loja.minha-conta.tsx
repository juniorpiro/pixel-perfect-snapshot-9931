import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/loja/minha-conta")({
  head: () => ({
    meta: [
      { title: "Minha conta | Loja 7X" },
      { name: "description", content: "Gerencie seus dados de cadastro na loja 7X Madeira e Ferragens." },
      { property: "og:title", content: "Minha conta — Loja 7X" },
      { property: "og:description", content: "Seus dados na loja 7X." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Conta,
});

function Conta() {
  const { user, loading, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [f, setF] = useState({ nome: "", documento: "", telefone: "" });

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("nome, documento, telefone").eq("id", user.id).maybeSingle().then(({ data }) => {
      if (data) setF({ nome: data.nome ?? "", documento: data.documento ?? "", telefone: data.telefone ?? "" });
    });
  }, [user]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("profiles").update(f).eq("id", user!.id);
    error ? toast.error(error.message) : toast.success("Dados salvos");
  };

  return (
    <PageShell>
      <PageIntro crumbs={[{ label: "Loja", to: "/loja" }, { label: "Minha conta" }]} title="Minha conta" />
      <StoreNav />
      <section className="section-7x">
        <div className="container-7x max-w-lg">
          {loading ? null : !user ? (
            <div className="text-center">
              <Link to="/entrar" search={{ redirect: "/loja/minha-conta" }} className="btn-7x btn-primary-7x">Entrar ou criar conta</Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">Conectado como <strong className="text-foreground">{user.email}</strong></p>
              <form onSubmit={save} className="mt-4 space-y-3">
                {(["nome", "documento", "telefone"] as const).map((k) => (
                  <label key={k} className="block text-sm font-semibold">{{ nome: "Nome", documento: "CPF ou CNPJ", telefone: "Telefone" }[k]}
                    <input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="mt-1 w-full rounded border border-border px-3 py-2 text-sm font-normal" />
                  </label>
                ))}
                <button className="btn-7x btn-primary-7x">Salvar</button>
              </form>
              <div className="mt-8 flex flex-wrap gap-2">
                <Link to="/loja/pedidos" className="btn-7x btn-outline-7x">Meus pedidos</Link>
                {isAdmin && <Link to="/admin" className="btn-7x btn-dark-7x">Painel administrativo</Link>}
                <button type="button" onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/loja" }); }} className="btn-7x btn-outline-7x">Sair</button>
              </div>
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}
