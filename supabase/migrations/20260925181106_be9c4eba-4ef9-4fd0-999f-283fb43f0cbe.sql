-- Endereços salvos
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  apelido text,
  cep text not null, endereco text not null, numero text not null, complemento text,
  bairro text not null, cidade text not null, estado text not null,
  principal boolean not null default false,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.addresses to authenticated;
grant all on public.addresses to service_role;
alter table public.addresses enable row level security;
create policy "own addresses" on public.addresses for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Estoque mínimo / reservado
alter table public.inventory add column reservado integer not null default 0, add column minimo integer not null default 0;

-- Histórico de status de pedido
create table public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  status text not null,
  user_id uuid,
  created_at timestamptz not null default now()
);
grant select on public.order_status_history to authenticated;
grant all on public.order_status_history to service_role;
alter table public.order_status_history enable row level security;
create policy "own or admin history" on public.order_status_history for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.has_role(auth.uid(),'admin'))));

update public.orders set status = 'pagamento_confirmado' where status = 'pago';

create or replace function public.track_order_status() returns trigger language plpgsql security definer set search_path = public as $$
declare _it record;
begin
  if tg_op = 'INSERT' then
    insert into order_status_history (order_id, status, user_id) values (new.id, new.status, auth.uid());
  elsif new.status is distinct from old.status then
    if new.status not in ('aguardando_pagamento','pagamento_confirmado','em_separacao','enviado','entregue','cancelado') then
      raise exception 'Status inválido';
    end if;
    insert into order_status_history (order_id, status, user_id) values (new.id, new.status, auth.uid());
    if new.status = 'cancelado' and old.status <> 'cancelado' then
      for _it in select product_id, quantidade from order_items where order_id = new.id and product_id is not null loop
        update inventory set quantidade = quantidade + _it.quantidade, updated_at = now() where product_id = _it.product_id;
        insert into stock_movements (product_id, delta, motivo, order_id, user_id) values (_it.product_id, _it.quantidade, 'cancelamento', new.id, auth.uid());
      end loop;
    end if;
  end if;
  return new;
end $$;
revoke execute on function public.track_order_status() from anon, authenticated, public;
create trigger orders_status_history after insert or update of status on public.orders for each row execute function public.track_order_status();
insert into public.order_status_history (order_id, status, created_at) select id, status, created_at from public.orders;

-- Permitir excluir produtos sem quebrar pedidos antigos
alter table public.order_items drop constraint order_items_product_id_fkey,
  add constraint order_items_product_id_fkey foreign key (product_id) references public.products(id) on delete set null;
alter table public.inventory drop constraint inventory_product_id_fkey,
  add constraint inventory_product_id_fkey foreign key (product_id) references public.products(id) on delete cascade;
alter table public.stock_movements drop constraint stock_movements_product_id_fkey,
  add constraint stock_movements_product_id_fkey foreign key (product_id) references public.products(id) on delete cascade;