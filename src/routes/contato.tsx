import { createFileRoute } from "@tanstack/react-router";
import { EmBreve, InstPage, instHead } from "@/components/site/InstPage";
import { Contato } from "@/components/site/Contato";
export const Route = createFileRoute("/contato")({
  head: () => instHead("Contato", "Fale com a 7X Madeira e Ferragens: dados da empresa, endereço e solicitação de orçamento.", "/contato"),
  component: () => (
    <InstPage eyebrow="7X Madeira e Ferragens" title="Contato" intro="Fale com a 7X Madeira e Ferragens: dados da empresa, endereço e solicitação de orçamento.">
      <Contato /><EmBreve texto="Prefere mandar uma mensagem? Use o formulário de orçamento." />
    </InstPage>
  ),
});
