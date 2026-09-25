import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { StoreNav } from "@/components/store/StoreNav";
import { useAuth } from "@/lib/auth";
import { brl } from "@/lib/store";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/loja/pedidos")({
  validateSearch: (s) => z.object({ novo: z.string().optional() }).parse(s),
  head: () => ({
    meta: [
      { title: "Meus pedidos | Loja 7X" },
      { name: "description", content: "Acompanhe seus pedidos na loja 7X Madeira e Ferragens." },
      { property: "og:title", content: "Meus pedidos — Loja 7X" },
      { property: "og:description", content: "Acompanhe seus pedidos." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Pedidos,
});

export const statusLabel: Record<string, string> = {
  novo: "Recebido", aguardando_pagamento: "Aguardando pagamento", pendente: "Aguardando pagamento", pago: "Pago", enviado: "Enviado", entregue: "Entregue", cancelado: "Cancelado",
};

function Pedidos() {
  const { novo } = Route.useSearch();
  const { user, loading } = useAuth();
  const { data = [], isLoading } = useQuery({
    queryKey: ["my-orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("id, numero, status, total, created_at, forma_pagamento, order_items(nome, quantidade, preco_unit)").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <PageShell>
      <PageIntro crumbs={[{ label: "Loja", to: "/loja" }, { label: "Pedidos" }]} title="Meus pedidos" />
      <StoreNav />
      <section className="section-7x">
        <div className="container-7x">
          {novo && <p role="status" className="mb-6 rounded border border-primary bg-secondary p-4 font-semibold">Pedido recebido! A 7X vai entrar em contato para confirmar frete e pagamento.</p>}
          {!loading && !user ? (
            <div className="text-center">
              <Link to="/entrar" search={{ redirect: "/loja/pedidos" }} className="btn-7x btn-primary-7x">Entrar para ver seus pedidos</Link>
            </div>
          ) : isLoading || loading ? (
            <p className="text-muted-foreground">Carregando…</p>
          ) : data.length === 0 ? (
            <p className="text-muted-foreground">Você ainda não fez pedidos. <Link to="/loja/prateleiras" className="font-semibold text-primary underline">Ver prateleiras</Link></p>
          ) : (
            <ul className="space-y-4">
              {data.map((o) => (
                <li key={o.id} className="rounded border border-border p-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <strong>Pedido #{o.numero}</strong>
                    <span className="text-sm">{new Date(o.created_at).toLocaleDateString("pt-BR")} · {statusLabel[o.status] ?? o.status}</span>
                  </div>
                  <ul className="mt-2 text-sm text-muted-foreground">
                    {o.order_items.map((i, k) => <li key={k}>{i.quantidade}× {i.nome}</li>)}
                  </ul>
                  <p className="mt-2 text-sm">Total: <strong>{brl(Number(o.total))}</strong> · {o.forma_pagamento} · frete a combinar</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </PageShell>
  );
}
