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
              <Enderecos userId={user.id} />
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

type Addr = { id: string; apelido: string | null; cep: string; endereco: string; numero: string; complemento: string | null; bairro: string; cidade: string; estado: string; principal: boolean };
const EMPTY = { apelido: "", cep: "", endereco: "", numero: "", complemento: "", bairro: "", cidade: "", estado: "" };

function Enderecos({ userId }: { userId: string }) {
  const [list, setList] = useState<Addr[]>([]);
  const [f, setF] = useState(EMPTY);
  const [open, setOpen] = useState(false);
  const load = () => supabase.from("addresses").select("*").order("principal", { ascending: false }).then(({ data }) => setList((data ?? []) as Addr[]));
  useEffect(() => { load(); }, []);
  const cep = async (v: string) => {
    const d = v.replace(/\D/g, "");
    if (d.length !== 8) return;
    try {
      const r = await fetch(`https://viacep.com.br/ws/${d}/json/`).then((x) => x.json());
      if (!r.erro) setF((c) => ({ ...c, endereco: r.logradouro || c.endereco, bairro: r.bairro || c.bairro, cidade: r.localidade || c.cidade, estado: r.uf || c.estado }));
    } catch {}
  };
  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("addresses").insert({ ...f, user_id: userId, principal: list.length === 0 });
    if (error) { toast.error(error.message); return; }
    setF(EMPTY); setOpen(false); load();
  };
  const principal = async (id: string) => {
    await supabase.from("addresses").update({ principal: false }).eq("user_id", userId);
    await supabase.from("addresses").update({ principal: true }).eq("id", id);
    load();
  };
  const del = async (id: string) => { await supabase.from("addresses").delete().eq("id", id); load(); };
  const labels: Record<keyof typeof EMPTY, string> = { apelido: "Nome (ex.: Casa, Obra)", cep: "CEP", endereco: "Endereço", numero: "Número", complemento: "Complemento", bairro: "Bairro", cidade: "Cidade", estado: "UF" };
  return (
    <div className="mt-10">
      <h2 className="text-lg">Endereços salvos</h2>
      {list.length === 0 && <p className="mt-2 text-sm text-muted-foreground">Nenhum endereço salvo.</p>}
      <ul className="mt-2 space-y-2">
        {list.map((a) => (
          <li key={a.id} className="rounded border border-border p-3 text-sm">
            <strong>{a.apelido || "Endereço"}</strong>{a.principal && <span className="ml-2 text-xs text-primary">principal</span>}
            <p className="text-muted-foreground">{a.endereco}, {a.numero} {a.complemento} — {a.bairro}, {a.cidade}/{a.estado} · CEP {a.cep}</p>
            <div className="mt-1 flex gap-3">
              {!a.principal && <button type="button" onClick={() => principal(a.id)} className="font-semibold text-primary underline">Tornar principal</button>}
              <button type="button" onClick={() => del(a.id)} className="text-muted-foreground underline">Excluir</button>
            </div>
          </li>
        ))}
      </ul>
      {open ? (
        <form onSubmit={add} className="mt-3 grid gap-2 sm:grid-cols-2">
          {(Object.keys(EMPTY) as (keyof typeof EMPTY)[]).map((k) => (
            <label key={k} className="block text-sm font-semibold">{labels[k]}
              <input required={k !== "complemento" && k !== "apelido"} maxLength={k === "estado" ? 2 : 150} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} onBlur={k === "cep" ? (e) => cep(e.target.value) : undefined} className="mt-1 w-full rounded border border-border px-3 py-2 text-sm font-normal" />
            </label>
          ))}
          <div className="flex gap-2 sm:col-span-2"><button className="btn-7x btn-primary-7x">Salvar endereço</button><button type="button" onClick={() => setOpen(false)} className="btn-7x btn-outline-7x">Cancelar</button></div>
        </form>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="btn-7x btn-outline-7x mt-3">Adicionar endereço</button>
      )}
    </div>
  );
}
