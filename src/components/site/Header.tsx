import { useEffect, useState } from "react";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import logo from "@/assets/logo-7x.png.asset.json";
import { sections } from "@/config/site";

const navItems = [
  { label: "Início", href: sections.inicio },
  { label: "Institucional", href: sections.sobre },
  { label: "Produtos", href: sections.produtos },
  { label: "Categorias", href: sections.categorias },
  { label: "Loja", href: sections.marketplaces },
  { label: "Contato", href: sections.contato },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div
        className={`container-7x flex items-center gap-4 transition-all duration-200 ${
          scrolled ? "h-16" : "h-20 md:h-24"
        }`}
      >
        <a href={sections.inicio} className="flex shrink-0 items-center" aria-label="7X Ferragens e Madeiras — início">
          <img
            src={logo.url}
            alt="7X Ferragens e Madeiras"
            width={1920}
            height={640}
            className={`w-auto transition-all duration-200 ${scrolled ? "h-7 md:h-8" : "h-8 md:h-11"}`}
          />
        </a>

        <nav aria-label="Navegação principal" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="font-display text-sm font-semibold tracking-wide text-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-6 lg:gap-2">
          <a
            href={sections.produtos}
            aria-label="Buscar produtos"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary hover:text-primary"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={sections.produtos}
            aria-label="Carrinho: 0 itens"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary hover:text-primary"
          >
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
              0
            </span>
          </a>
          <a href={sections.produtos} className="btn-7x btn-primary-7x ml-1 hidden md:inline-flex">
            Comprar agora
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Navegação mobile" className="border-t border-border bg-background lg:hidden">
          <ul className="container-7x flex flex-col py-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-3 font-display text-sm font-semibold text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <a
                href={sections.produtos}
                onClick={() => setOpen(false)}
                className="btn-7x btn-primary-7x w-full"
              >
                Comprar agora
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
