import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import logo from "@/assets/logo-7x.png.asset.json";
import { useCart } from "@/lib/cart";

const navItems = [
  { label: "Início", to: "/" },
  { label: "A Empresa", to: "/empresa" },
  { label: "Produtos", to: "/produtos" },
  { label: "Serviços", to: "/servicos" },
  { label: "Projetos", to: "/projetos" },
  { label: "Blog", to: "/blog" },
  { label: "Contato", to: "/contato" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const iconCls =
    "relative inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary hover:text-primary";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className={`container-7x flex items-center gap-4 transition-all duration-200 ${scrolled ? "h-16" : "h-20 md:h-24"}`}>
        <Link to="/" className="flex shrink-0 items-center" aria-label="7X Ferragens e Madeiras — início">
          <img
            src={logo.url}
            alt="7X Ferragens e Madeiras"
            width={1920}
            height={640}
            className={`w-auto transition-all duration-200 ${scrolled ? "h-7 md:h-8" : "h-8 md:h-11"}`}
          />
        </Link>

        <nav aria-label="Navegação principal" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "text-primary" }}
                  className="font-display text-sm font-semibold tracking-wide text-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 xl:ml-4">
          <Link to="/loja/prateleiras" aria-label="Buscar na loja" className={iconCls}>
            <Search className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link to="/loja/minha-conta" aria-label="Minha conta" className={iconCls}>
            <User className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link to="/loja/carrinho" aria-label={`Carrinho: ${count} itens`} className={iconCls}>
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
              {count}
            </span>
          </Link>
          <Link to="/orcamento" className="btn-7x btn-outline-7x ml-1 hidden md:inline-flex">
            Solicitar Orçamento
          </Link>
          <Link to="/loja" className="btn-7x btn-primary-7x ml-1 hidden md:inline-flex">
            Loja virtual
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary xl:hidden"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Navegação mobile" className="border-t border-border bg-background xl:hidden">
          <ul className="container-7x flex flex-col py-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3 font-display text-sm font-semibold text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="grid grid-cols-2 gap-2 py-3">
              <Link to="/orcamento" onClick={() => setOpen(false)} className="btn-7x btn-outline-7x">Solicitar Orçamento</Link>
              <Link to="/loja" onClick={() => setOpen(false)} className="btn-7x btn-primary-7x">Loja virtual</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
