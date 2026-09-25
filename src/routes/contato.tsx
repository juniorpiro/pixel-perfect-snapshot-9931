import { createFileRoute } from "@tanstack/react-router";
import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstPage, instHead } from "@/components/site/InstPage";
import { QuoteForm } from "@/components/site/QuoteForm";
import { company } from "@/config/site";

const crumbs = [{ label: "Contato" }];

export const Route = createFileRoute("/contato")({
  head: () => instHead("7X Madeira e Ferragens | Contato", "Fale com a 7X Madeira e Ferragens: formulário de contato, endereço, atendimento e localização.", "/contato", crumbs),
  component: Contato,
});

function Contato() {
  const { contact, address } = company;
  const rows = [
    { icon: Phone, label: "Telefone", value: contact.phone },
    { icon: MessageCircle, label: "WhatsApp", value: contact.whatsapp },
    { icon: Mail, label: "E-mail", value: contact.email },
    { icon: Clock, label: "Atendimento", value: contact.openingHours },
  ].filter((r) => r.value.length > 0);
  const mapQ = encodeURIComponent(`${address.street}, ${address.city} - ${address.state}, ${address.country}`);

  return (
    <InstPage title="Contato" crumbs={crumbs} intro="Envie sua mensagem ou venha nos visitar.">
      <section className="section-7x">
        <div className="container-7x grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-2xl">Envie uma mensagem</h2>
            <div className="rule-7x mb-6 mt-3" />
            <QuoteForm label="Mensagem" cta="Enviar mensagem" prefix="[Contato] " />
          </div>
          <aside className="space-y-5">
            <div className="rounded border border-border p-6">
              <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide"><MapPin className="h-4 w-4 text-primary" aria-hidden="true" /> Endereço</h2>
              <address className="mt-3 text-sm not-italic text-muted-foreground">{address.street}<br />{address.city} – {address.state}<br />{address.country}</address>
            </div>
            {rows.length > 0 && (
              <div className="rounded border border-border p-6">
                <h2 className="font-display text-sm font-bold uppercase tracking-wide">Atendimento</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {rows.map(({ icon: Icon, label, value }) => <li key={label} className="flex items-center gap-2"><Icon className="h-4 w-4 text-primary" aria-hidden="true" /><strong>{label}:</strong> {value}</li>)}
                </ul>
              </div>
            )}
            <div className="rounded border border-border p-6">
              <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide"><Building2 className="h-4 w-4 text-primary" aria-hidden="true" /> Dados empresariais</h2>
              <p className="mt-3 text-sm font-semibold">{company.legalName}</p>
              <p className="text-sm text-muted-foreground">CNPJ: {company.cnpj}</p>
            </div>
          </aside>
        </div>
      </section>
      <section aria-label="Localização">
        <iframe title="Mapa de localização da 7X Madeira e Ferragens" src={`https://www.google.com/maps?q=${mapQ}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-96 w-full border-0" />
      </section>
    </InstPage>
  );
}
