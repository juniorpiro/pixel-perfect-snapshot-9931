import { createFileRoute } from "@tanstack/react-router";
import { InstPage, instHead } from "@/components/site/InstPage";
import { NossosProdutos } from "@/components/site/NossosProdutos";
export const Route = createFileRoute("/produtos")({
  head: () => instHead("Produtos", "Linhas de produtos da 7X: prateleiras em MDF, madeiras, ferragens e acessórios.", "/produtos"),
  component: () => (
    <InstPage eyebrow="7X Madeira e Ferragens" title="Produtos" intro="Linhas de produtos da 7X: prateleiras em MDF, madeiras, ferragens e acessórios.">
      <NossosProdutos />
    </InstPage>
  ),
});
