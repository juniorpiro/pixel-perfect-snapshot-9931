import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company, sections } from "@/config/site";

export function Contato() {
  const { contact } = company;

  /** Somente dados realmente cadastrados são exibidos. */
  const optionalRows = [
    { icon: Phone, label: "Telefone", value: contact.phone },
    { icon: MessageCircle, label: "WhatsApp", value: contact.whatsapp },
    { icon: Mail, label: "E-mail", value: contact.email },
    { icon: Clock, label: "Horário de atendimento", value: contact.openingHours },
  ].filter((row) => row.value.length > 0);

  return (
    <section id="contato" className="section-7x bg-secondary">
      <div className="container-7x">
        <h2 className="text-2xl md:text-3xl">Contato</h2>
        <div className="rule-7x mt-3" />

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-background p-6">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide">
              <Building2 className="h-4 w-4 text-primary" aria-hidden="true" />
              Dados empresariais
            </h3>
            <p className="mt-3 font-semibold">{company.legalName}</p>
            <p className="text-sm text-muted-foreground">CNPJ: {company.cnpj}</p>
          </div>

          <div className="rounded-lg border border-border bg-background p-6">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              Endereço
            </h3>
            <address className="mt-3 text-sm not-italic text-muted-foreground">
              {company.address.street}
              <br />
              {company.address.city} – {company.address.state}
              <br />
              {company.address.country}
            </address>
          </div>

          {optionalRows.length > 0 && (
            <div className="rounded-lg border border-border bg-background p-6 md:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide">
                Canais de atendimento
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {optionalRows.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span className="font-semibold text-foreground">{label}:</span> {value}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-8">
          {contact.email ? (
            <a href={`mailto:${contact.email}`} className="btn-7x btn-primary-7x">
              Fale conosco
            </a>
          ) : (
            <>
              <button
                type="button"
                disabled
                className="btn-7x btn-primary-7x cursor-not-allowed opacity-50"
                aria-label="Fale conosco — canais de atendimento em cadastro"
              >
                Fale conosco
              </button>
              <p className="mt-2 text-xs text-muted-foreground">
                Telefone, WhatsApp, e-mail e horário serão publicados assim que cadastrados.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
