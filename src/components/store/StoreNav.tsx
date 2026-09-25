import { Link } from "@tanstack/react-router";

const items = [
  { to: "/loja", label: "Loja" },
  { to: "/loja/prateleiras", label: "Prateleiras" },
  { to: "/loja/categorias", label: "Categorias" },
  { to: "/loja/carrinho", label: "Carrinho" },
  { to: "/loja/minha-conta", label: "Minha Conta" },
  { to: "/loja/pedidos", label: "Pedidos" },
] as const;

export function StoreNav() {
  return (
    <nav aria-label="Navegação da loja" className="border-b border-border bg-secondary">
      <ul className="container-7x flex gap-5 overflow-x-auto py-3 text-sm font-semibold">
        {items.map((i) => (
          <li key={i.to} className="shrink-0">
            <Link to={i.to} activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} className="hover:text-primary">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
