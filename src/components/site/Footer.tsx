import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-7x.png.asset.json";
import { company } from "@/config/site";

export function Footer() {
  const social = Object.entries(company.social).filter(([, url]) => url.length > 0);

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-7x py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <img
              src={logo.url}
              alt="7X Ferragens e Madeiras"
              width={1920}
              height={640}
              loading="lazy"
              decoding="async"
              className="h-9 w-auto brightness-0 invert"
            />
            <ul className="mt-5 space-y-2 text-sm text-white/70">
              <li><Link to="/" className="transition-colors hover:text-primary">Início</Link></li>
              <li><Link to="/empresa" className="transition-colors hover:text-primary">Empresa</Link></li>
              <li><Link to="/produtos" className="transition-colors hover:text-primary">Produtos</Link></li>
              <li><Link to="/solucoes" className="transition-colors hover:text-primary">Soluções</Link></li>
              <li><Link to="/projetos" className="transition-colors hover:text-primary">Projetos</Link></li>
              <li><Link to="/blog" className="transition-colors hover:text-primary">Blog</Link></li>
              <li><Link to="/orcamento" className="transition-colors hover:text-primary">Solicitar orçamento</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Atendimento
            </h2>
            <ul className="mt-5 space-y-2 text-sm text-white/70">
              <li>
                <Link to="/contato" className="transition-colors hover:text-primary">
                  Contato
                </Link>
              </li>
              {company.contact.whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${company.contact.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {company.contact.email && (
                <li>
                  <a
                    href={`mailto:${company.contact.email}`}
                    className="transition-colors hover:text-primary"
                  >
                    E-mail
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Loja virtual
            </h2>
            <ul className="mt-5 space-y-2 text-sm text-white/70">
              <li><Link to="/loja" className="transition-colors hover:text-primary">Página da loja</Link></li>
              <li><Link to="/loja/prateleiras" className="transition-colors hover:text-primary">Prateleiras</Link></li>
              <li><Link to="/loja/carrinho" className="transition-colors hover:text-primary">Carrinho</Link></li>
              <li><Link to="/loja/minha-conta" className="transition-colors hover:text-primary">Minha conta</Link></li>
            </ul>
          </div>


          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Dados empresariais
            </h2>
            <div className="mt-5 space-y-1 text-sm text-white/70">
              <p className="font-semibold text-white">{company.legalName}</p>
              <p>CNPJ: {company.cnpj}</p>
              <address className="not-italic">
                {company.address.street}
                <br />
                {company.address.city} – {company.address.state}
                <br />
                {company.address.country}
              </address>
            </div>

            {social.length > 0 && (
              <ul className="mt-4 flex gap-4 text-sm text-white/70">
                {social.map(([name, url]) => (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="capitalize transition-colors hover:text-primary"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 7X Ferragens e Madeiras. Todos os direitos reservados.</p>
          <p>Política de Privacidade e Termos de Uso em elaboração.</p>
        </div>
      </div>
    </footer>
  );
}
