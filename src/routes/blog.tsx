import { createFileRoute } from "@tanstack/react-router";
import { EmBreve, InstPage, instHead } from "@/components/site/InstPage";

export const Route = createFileRoute("/blog")({
  head: () => instHead("Blog", "Dicas sobre madeira, MDF, ferragens e instalação de prateleiras.", "/blog"),
  component: () => (
    <InstPage eyebrow="7X Madeira e Ferragens" title="Blog" intro="Dicas sobre madeira, MDF, ferragens e instalação de prateleiras.">
      <EmBreve texto="Os primeiros artigos do blog 7X estão em preparação." />
    </InstPage>
  ),
});
