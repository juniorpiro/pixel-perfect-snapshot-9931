import { createFileRoute } from "@tanstack/react-router";
import { EmBreve, InstPage, instHead } from "@/components/site/InstPage";

export const Route = createFileRoute("/servicos")({
  head: () => instHead("Serviços", "Serviços da 7X Madeira e Ferragens para obras, marcenarias e clientes finais.", "/servicos"),
  component: () => (
    <InstPage eyebrow="7X Madeira e Ferragens" title="Serviços" intro="Serviços da 7X Madeira e Ferragens para obras, marcenarias e clientes finais.">
      <EmBreve texto="Em breve detalharemos aqui os serviços da 7X. Enquanto isso, fale com a gente pelo orçamento." />
    </InstPage>
  ),
});
