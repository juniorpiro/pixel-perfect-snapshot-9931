import { Store } from "lucide-react";
import { marketplaces } from "@/config/site";

export function Marketplaces() {
  return (
    <section id="marketplaces" className="section-7x bg-ink text-ink-foreground">
      <div className="container-7x">
        <h2 className="text-2xl text-ink-foreground md:text-3xl">
          Compre também nos principais marketplaces
        </h2>
        <div className="rule-7x mt-3" />
        <p className="mt-4 max-w-2xl text-white/70">
          Canais de venda preparados para receber loja, estoque e pedidos. Os links serão publicados
          assim que cada canal for configurado.
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {marketplaces.map((channel) => {
            const hasUrl = channel.url.length > 0;
            const content = (
              <>
                <span className="flex h-10 w-10 items-center justify-center rounded bg-white/10">
                  <Store className="h-5 w-5 text-white/80" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-base font-bold">{channel.name}</span>
                  <span className="block text-xs text-white/60">
                    {hasUrl ? channel.storeName || "Loja oficial 7X" : "Canal em configuração"}
                  </span>
                </span>
              </>
            );

            return (
              <li key={channel.key}>
                {hasUrl ? (
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-md border border-white/15 bg-white/5 p-4 transition-colors hover:border-primary"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    className="flex items-center gap-4 rounded-md border border-white/10 bg-white/5 p-4"
                    aria-label={`${channel.name} — canal em configuração`}
                  >
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
