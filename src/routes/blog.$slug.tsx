import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CtaBand, InstPage, instHead } from "@/components/site/InstPage";
import { artigos } from "@/config/institucional";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const a = artigos.find((x) => x.slug === params.slug);
    if (!a) throw notFound();
    return { titulo: a.titulo, resumo: a.resumo };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Artigo não encontrado | 7X" }, { name: "robots", content: "noindex" }] };
    const h = instHead(`${loaderData.titulo} | Blog 7X`, loaderData.resumo, `/blog/${params.slug}`, [{ label: "Blog", to: "/blog" }, { label: loaderData.titulo }]);
    return { ...h, meta: h.meta.map((m) => ("property" in m && m.property === "og:type" ? { property: "og:type", content: "article" } : m)) };
  },
  notFoundComponent: () => (
    <InstPage title="Artigo não encontrado" crumbs={[{ label: "Blog", to: "/blog" }, { label: "Não encontrado" }]}>
      <div className="container-7x py-12"><Link to="/blog" className="btn-7x btn-primary-7x">Voltar ao blog</Link></div>
    </InstPage>
  ),
  component: Artigo,
});

function Artigo() {
  const { slug } = Route.useParams();
  const a = artigos.find((x) => x.slug === slug)!;
  return (
    <InstPage title={a.titulo} crumbs={[{ label: "Blog", to: "/blog" }, { label: a.titulo }]} intro={a.resumo}>
      <article className="section-7x">
        <div className="container-7x max-w-3xl">
          <img src={a.img} alt={a.alt} width={1024} height={800} fetchPriority="high" className="aspect-[16/9] w-full rounded object-cover" />
          <div className="mt-8 space-y-5 text-lg leading-relaxed">
            {a.corpo.map((b, i) => (
              <div key={i}>
                {b.h && <h2 className="mb-2 text-2xl">{b.h}</h2>}
                <p className="text-muted-foreground">{b.p}</p>
              </div>
            ))}
          </div>
          <Link to="/blog" className="mt-10 inline-block font-semibold text-primary underline">← Todos os artigos</Link>
        </div>
      </article>
      <CtaBand />
    </InstPage>
  );
}
