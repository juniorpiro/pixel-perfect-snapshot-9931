import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Beneficios } from "@/components/site/Beneficios";
import { Categorias } from "@/components/site/Categorias";
import { ProdutosDestaque } from "@/components/site/ProdutosDestaque";
import { Marketplaces } from "@/components/site/Marketplaces";
import { Sobre } from "@/components/site/Sobre";
import { CtaComercial } from "@/components/site/CtaComercial";
import { Contato } from "@/components/site/Contato";
import { Footer } from "@/components/site/Footer";
import { company, seo } from "@/config/site";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:site_name", content: seo.siteName },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seo.title },
      { name: "twitter:description", content: seo.description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: company.tradeName,
              legalName: company.legalName,
              taxID: company.cnpj,
              address: {
                "@type": "PostalAddress",
                streetAddress: company.address.street,
                addressLocality: company.address.city,
                addressRegion: company.address.state,
                addressCountry: "BR",
              },
            },
            {
              "@type": "WebSite",
              name: seo.siteName,
              inLanguage: "pt-BR",
            },
            {
              "@type": "WebPage",
              name: seo.title,
              description: seo.description,
              inLanguage: "pt-BR",
            },
          ],
        }),
      },
    ],
  }),
});

function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Beneficios />
        <Categorias />
        <ProdutosDestaque />
        <Marketplaces />
        <Sobre />
        <CtaComercial />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
