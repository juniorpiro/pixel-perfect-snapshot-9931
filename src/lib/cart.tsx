import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = { product_id: string; slug: string; sku: string; nome: string; preco: number; quantidade: number; image?: string | undefined };

type Ctx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: Omit<CartItem, "quantidade">, qtd?: number) => void;
  setQty: (id: string, qtd: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<Ctx | null>(null);
const KEY = "7x-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const value: Ctx = {
    items,
    count: items.reduce((s, i) => s + i.quantidade, 0),
    subtotal: items.reduce((s, i) => s + i.preco * i.quantidade, 0),
    add: (item, qtd = 1) =>
      setItems((cur) => {
        const ex = cur.find((c) => c.product_id === item.product_id);
        if (ex) return cur.map((c) => (c.product_id === item.product_id ? { ...c, quantidade: c.quantidade + qtd } : c));
        return [...cur, { ...item, quantidade: qtd }];
      }),
    setQty: (id, qtd) => setItems((cur) => cur.map((c) => (c.product_id === id ? { ...c, quantidade: Math.max(1, qtd) } : c))),
    remove: (id) => setItems((cur) => cur.filter((c) => c.product_id !== id)),
    clear: () => setItems([]),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart fora do CartProvider");
  return ctx;
}
