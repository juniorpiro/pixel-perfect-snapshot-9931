import { BadgeCheck, Boxes, Headset, ShoppingBag } from "lucide-react";

const items = [
  {
    icon: BadgeCheck,
    title: "Qualidade",
    text: "Produtos selecionados para diferentes necessidades.",
  },
  {
    icon: Boxes,
    title: "Variedade",
    text: "Madeiras, ferragens e soluções para sua obra e projeto.",
  },
  {
    icon: ShoppingBag,
    title: "Compra fácil",
    text: "Experiência simples, rápida e preparada para venda online.",
  },
  {
    icon: Headset,
    title: "Atendimento",
    text: "Suporte para ajudar na escolha dos produtos.",
  },
];

export function Beneficios() {
  return (
    <section className="border-b border-border bg-secondary py-10 md:py-14">
      <div className="container-7x">
        <h2 className="text-2xl md:text-3xl">Por que comprar com a 7X?</h2>
        <div className="rule-7x mt-3" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3 rounded-md border border-border bg-background p-4">
              <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wide">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
