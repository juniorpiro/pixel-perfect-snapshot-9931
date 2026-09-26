import { createFileRoute, redirect } from "@tanstack/react-router";
import { productParams } from "@/lib/store";

/** URL antiga: redireciona permanentemente (301) para /loja/prateleiras/{cor}/{medida}. */
export const Route = createFileRoute("/loja/produto/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/loja/prateleiras/$cor/$medida", params: productParams({ slug: params.slug }), statusCode: 301 });
  },
});
