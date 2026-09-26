import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, MessageSquare, Send } from "lucide-react";
import { InstPage, instHead } from "@/components/site/InstPage";
import { QuoteForm } from "@/components/site/QuoteForm";

const crumbs = [{ label: "Solicitar orçamento" }];

export const Route = createFileRoute("/orcamento")({
  head: () => instHead("7X Madeira e Ferragens | Solicitar Orçamento", "Peça um orçamento de madeiras, MDF, ferragens e prateleiras à 7X Madeira e Ferragens.", "/orcamento", crumbs),
  validateSearch: (s: Record<string, unknown>): { produto?: string } => (typeof s["produto"] === "string" ? { produto: s["produto"].slice(0, 500) } : {}),
  component: Orcamento,
});

const passos = [
  { icon: ClipboardList, t: "Descreva", p: "Informe os materiais, medidas e quantidades." },
  { icon: Send, t: "Envie", p: "A solicitação chega direto à equipe 7X." },
  { icon: MessageSquare, t: "Receba", p: "Retornamos com o orçamento pelo contato informado." },
];

function Orcamento() {
  const { produto } = Route.useSearch();
  return (
    <InstPage title="Solicitar orçamento" crumbs={crumbs} intro="Conte o que você precisa e a equipe 7X retorna com o orçamento.">
      <section className="section-7x">
        <div className="container-7x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <ol className="space-y-6">
            {passos.map(({ icon: Icon, t, p }, i) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <div><h2 className="font-display text-lg font-bold">{i + 1}. {t}</h2><p className="text-muted-foreground">{p}</p></div>
              </li>
            ))}
          </ol>
          <div className="rounded border border-border p-6 md:p-8">
            <QuoteForm label="Materiais e quantidades" placeholder="Ex.: 10 prateleiras 120x30 preto; 5 chapas MDF 15 mm branco..." cta="Enviar solicitação" prefix="[Orçamento] " initial={produto ?? ""} key={produto ?? ""} />
          </div>
        </div>
      </section>
    </InstPage>
  );
}
