import { createFileRoute } from "@tanstack/react-router";
import { InstPage, instHead } from "@/components/site/InstPage";
import { Sobre } from "@/components/site/Sobre";
import { Beneficios } from "@/components/site/Beneficios";
export const Route = createFileRoute("/empresa")({
  head: () => instHead("Empresa", "Conheça a 7X Madeira e Ferragens: madeiras, MDF, ferragens e acessórios para obra e marcenaria.", "/empresa"),
  component: () => (
    <InstPage eyebrow="7X Madeira e Ferragens" title="Empresa" intro="Conheça a 7X Madeira e Ferragens: madeiras, MDF, ferragens e acessórios para obra e marcenaria.">
      <Sobre /><Beneficios />
    </InstPage>
  ),
});
