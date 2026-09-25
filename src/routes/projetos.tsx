import { createFileRoute } from "@tanstack/react-router";
import { EmBreve, InstPage, instHead } from "@/components/site/InstPage";

export const Route = createFileRoute("/projetos")({
  head: () => instHead("Projetos", "Projetos e ambientes realizados com produtos da 7X Madeira e Ferragens.", "/projetos"),
  component: () => (
    <InstPage eyebrow="7X Madeira e Ferragens" title="Projetos" intro="Projetos e ambientes realizados com produtos da 7X Madeira e Ferragens.">
      <EmBreve texto="Em breve publicaremos aqui projetos realizados com produtos 7X." />
    </InstPage>
  ),
});
