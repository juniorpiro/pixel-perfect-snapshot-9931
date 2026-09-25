import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { useAuth } from "@/lib/auth";
import { brl } from "@/lib/store";
import { statusLabel } from "@/lib/orders";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/loja/pedido/$id")({
  head: () => ({
    meta: [
      { title: "Detalhes do pedido | Loja 7X" },
      { name: "description", content: "Itens, endereço e andamento do seu pedido na loja 7X." },
      { property: "og:title", content: "Detalhes do pedido — Loja 7X" },
      { property: "og:description", content: "Acompanhe seu pedido." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Pedido,
});

function Pedido() {
  const { id } = Route.useParams();
  const { user, loading } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["order", id, user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from("orders")
        .select("*, order_items(nome, sku, quantidade, preco_unit), order_status_history(status, created_at)")
        .eq("id", id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  return (
    <PageShell>
      <PageIntro crumbs={[{ label: "Loja", to: "/loja" }, { label: "Pedidos", to: "/loja/pedidos" }, { label: "Detalhes" }]} title={data ? `Pedido #${data.numero}` : "Pedido"} />
      <StoreNav />
      <section className="section-7x">
        <div className="container-7x max-w-3xl">
          {!loading && !user ? (
            <Link to="/entrar" search={{ redirect: `/loja/pedido/${id}` }} className="btn-7x btn-primary-7x">Entrar para ver o pedido</Link>
          ) : isLoading || loading ? (
            <p className="text-muted-foreground">Carregando…</p>
          ) : !data ? (
            <p className="text-muted-foreground">Pedido não encontrado.</p>
          ) : (
            <div className="space-y-8">
              <p className="text-lg">Status: <strong>{statusLabel[data.status] ?? data.status}</strong></p>
              <div>
                <h2 className="text-lg">Itens</h2>
                <ul className="mt-2 divide-y divide-border rounded border border-border text-sm">
                  {data.order_items.map((i, k) => (
                    <li key={k} className="flex justify-between gap-2 p-3">
                      <span>{i.quantidade}× {i.nome} <span className="text-muted-foreground">({i.sku})</span></span>
                      <span>{brl(Number(i.preco_unit) * i.quantidade)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-right">Subtotal {brl(Number(data.subtotal))} · Frete a combinar · <strong>Total {brl(Number(data.total))}</strong></p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 text-sm">
                <div>
                  <h2 className="text-lg">Entrega</h2>
                  <p className="mt-2 text-muted-foreground">{data.nome}<br />{data.endereco}, {data.numero_end} {data.complemento}<br />{data.bairro} — {data.cidade}/{data.estado}<br />CEP {data.cep}</p>
                </div>
                <div>
                  <h2 className="text-lg">Pagamento</h2>
                  <p className="mt-2 text-muted-foreground">{data.forma_pagamento}</p>
                </div>
              </div>
              <div>
                <h2 className="text-lg">Histórico</h2>
                <ol className="mt-2 space-y-1 text-sm">
                  {[...data.order_status_history].sort((a, b) => a.created_at.localeCompare(b.created_at)).map((h, k) => (
                    <li key={k}><span className="text-muted-foreground">{new Date(h.created_at).toLocaleString("pt-BR")}</span> — {statusLabel[h.status] ?? h.status}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
