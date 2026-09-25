-- Papéis
create type public.app_role as enum ('admin', 'user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create policy "own roles or admin" on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "admin manage roles" on public.user_roles for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- Perfis (clientes)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text, email text, telefone text, documento text,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "own profile or admin" on public.profiles for select to authenticated
  using (id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "own profile insert" on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "own profile update" on public.profiles for update to authenticated using (id = auth.uid());

-- Novo usuário: cria perfil; o primeiro usuário vira admin
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, nome) values (new.id, new.email, new.raw_user_meta_data->>'nome');
  insert into public.user_roles (user_id, role) values (new.id, 'user');
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  end if;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Categorias
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  nome text not null,
  parent_id uuid references public.categories(id) on delete set null,
  image_key text,
  ordem int not null default 0,
  ativo boolean not null default true
);
grant select on public.categories to anon, authenticated;
grant insert, update, delete on public.categories to authenticated;
grant all on public.categories to service_role;
alter table public.categories enable row level security;
create policy "public read categories" on public.categories for select to anon, authenticated using (true);
create policy "admin write categories" on public.categories for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- Cadastro central de produtos
create table public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  slug text not null unique,
  nome text not null,
  category_id uuid references public.categories(id) on delete set null,
  subcategory_id uuid references public.categories(id) on delete set null,
  acabamento text, cor text, padrao text, material text,
  comprimento_cm numeric, profundidade_cm numeric, espessura_cm numeric,
  peso_kg numeric,
  descricao text,
  image_key text,
  preco numeric(12,2),
  status text not null default 'ativo',
  exibir_institucional boolean not null default false,
  disponivel_loja boolean not null default true,
  enviar_marketplaces boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant all on public.products to service_role;
alter table public.products enable row level security;
create policy "public read store products" on public.products for select to anon, authenticated
  using ((disponivel_loja and status = 'ativo') or public.has_role(auth.uid(), 'admin'));
create policy "admin write products" on public.products for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- Estoque central
create table public.inventory (
  product_id uuid primary key references public.products(id) on delete cascade,
  quantidade int not null default 0,
  updated_at timestamptz not null default now()
);
grant select on public.inventory to anon, authenticated;
grant insert, update on public.inventory to authenticated;
grant all on public.inventory to service_role;
alter table public.inventory enable row level security;
create policy "public read inventory" on public.inventory for select to anon, authenticated using (true);
create policy "admin write inventory" on public.inventory for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create table public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  delta int not null,
  motivo text not null,
  order_id uuid,
  user_id uuid,
  created_at timestamptz not null default now()
);
grant select, insert on public.stock_movements to authenticated;
grant all on public.stock_movements to service_role;
alter table public.stock_movements enable row level security;
create policy "admin movements" on public.stock_movements for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- Pedidos
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  numero bigserial unique,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'aguardando_pagamento',
  nome text not null, documento text not null, telefone text not null, email text not null,
  cep text not null, endereco text not null, numero_end text not null, complemento text,
  bairro text not null, cidade text not null, estado text not null,
  entrega text not null default 'a_combinar',
  frete numeric(12,2),
  forma_pagamento text not null,
  subtotal numeric(12,2) not null,
  total numeric(12,2) not null,
  canal text not null default 'loja',
  created_at timestamptz not null default now()
);
grant select, update on public.orders to authenticated;
grant all on public.orders to service_role;
alter table public.orders enable row level security;
create policy "own or admin orders" on public.orders for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "admin update orders" on public.orders for update to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  sku text not null, nome text not null,
  preco_unit numeric(12,2) not null, quantidade int not null
);
grant select on public.order_items to authenticated;
grant all on public.order_items to service_role;
alter table public.order_items enable row level security;
create policy "own or admin items" on public.order_items for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.has_role(auth.uid(), 'admin'))));

-- Configurações, integrações (preparadas) e logs
create table public.settings (key text primary key, value jsonb not null default '{}'::jsonb);
grant select on public.settings to anon, authenticated;
grant insert, update on public.settings to authenticated;
grant all on public.settings to service_role;
alter table public.settings enable row level security;
create policy "read settings" on public.settings for select to anon, authenticated using (true);
create policy "admin settings" on public.settings for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create table public.integrations (
  id uuid primary key default gen_random_uuid(),
  canal text not null unique,
  nome text not null,
  ativo boolean not null default false,
  status text not null default 'nao_configurado',
  updated_at timestamptz not null default now()
);
grant select, insert, update on public.integrations to authenticated;
grant all on public.integrations to service_role;
alter table public.integrations enable row level security;
create policy "admin integrations" on public.integrations for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid, acao text not null, entidade text, entidade_id text, detalhes jsonb,
  created_at timestamptz not null default now()
);
grant select, insert on public.audit_logs to authenticated;
grant all on public.audit_logs to service_role;
alter table public.audit_logs enable row level security;
create policy "admin logs read" on public.audit_logs for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "admin logs insert" on public.audit_logs for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));

-- Criação de pedido com validação de preço/estoque e baixa automática
create or replace function public.place_order(_items jsonb, _cliente jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  _uid uuid := auth.uid();
  _order uuid;
  _it jsonb; _p record; _q int; _sub numeric := 0;
begin
  if _uid is null then raise exception 'Faça login para finalizar a compra'; end if;
  if jsonb_array_length(_items) = 0 then raise exception 'Carrinho vazio'; end if;
  for _it in select * from jsonb_array_elements(_items) loop
    _q := (_it->>'quantidade')::int;
    if _q is null or _q < 1 then raise exception 'Quantidade inválida'; end if;
    select p.*, coalesce(i.quantidade,0) as estoque into _p
      from products p left join inventory i on i.product_id = p.id
      where p.id = (_it->>'product_id')::uuid and p.disponivel_loja and p.status = 'ativo' for update of p;
    if not found then raise exception 'Produto indisponível'; end if;
    if _p.preco is null then raise exception 'Produto % sem preço cadastrado', _p.sku; end if;
    if _p.estoque < _q then raise exception 'Estoque insuficiente para %', _p.sku; end if;
    _sub := _sub + _p.preco * _q;
  end loop;

  insert into orders (user_id, nome, documento, telefone, email, cep, endereco, numero_end, complemento,
    bairro, cidade, estado, forma_pagamento, subtotal, total)
  values (_uid, _cliente->>'nome', _cliente->>'documento', _cliente->>'telefone', _cliente->>'email',
    _cliente->>'cep', _cliente->>'endereco', _cliente->>'numero', _cliente->>'complemento',
    _cliente->>'bairro', _cliente->>'cidade', _cliente->>'estado', _cliente->>'forma_pagamento', _sub, _sub)
  returning id into _order;

  for _it in select * from jsonb_array_elements(_items) loop
    _q := (_it->>'quantidade')::int;
    insert into order_items (order_id, product_id, sku, nome, preco_unit, quantidade)
      select _order, p.id, p.sku, p.nome, p.preco, _q from products p where p.id = (_it->>'product_id')::uuid;
    update inventory set quantidade = quantidade - _q, updated_at = now() where product_id = (_it->>'product_id')::uuid;
    insert into stock_movements (product_id, delta, motivo, order_id, user_id)
      values ((_it->>'product_id')::uuid, -_q, 'venda_loja', _order, _uid);
  end loop;
  return _order;
end $$;
revoke all on function public.place_order(jsonb, jsonb) from public, anon;
grant execute on function public.place_order(jsonb, jsonb) to authenticated;

-- Seed: categorias
insert into public.categories (slug, nome, ordem) values ('prateleiras', 'Prateleiras', 1);
insert into public.categories (slug, nome, parent_id, image_key, ordem)
select v.slug, v.nome, (select id from public.categories where slug = 'prateleiras'), v.slug, v.ordem
from (values
  ('uv-avela', 'Avela', 1),
  ('uv-branco-artigo', 'Branco Artigo', 2),
  ('uv-preto', 'Preto', 3),
  ('uv-teka-madri', 'Teka Madri', 4),
  ('uv-chocolate', 'Chocolate', 5)
) as v(slug, nome, ordem);

-- Seed: 43 produtos oficiais (preço, estoque e peso vazios até a planilha)
insert into public.products (sku, slug, nome, category_id, subcategory_id, acabamento, cor, padrao, material,
  comprimento_cm, profundidade_cm, espessura_cm, descricao, image_key)
select
  'PBA' || s.c || 'X' || s.p || 'X1 1,5CM ' || f.suf,
  'pba' || s.c || 'x' || s.p || 'x1-' || f.slug,
  'PRATELEIRA PBA' || s.c || 'X' || s.p || 'X1 1,5CM ' || f.suf,
  (select id from public.categories where slug = 'prateleiras'),
  (select id from public.categories where slug = f.slug),
  'UV', f.cor, f.padrao, 'MDF', s.c, s.p, 1.5,
  'Prateleira de parede em MDF com acabamento UV ' || f.cor || coalesce(' ' || f.padrao, '') ||
    '. Medidas: ' || s.c || ' cm de comprimento, ' || s.p || ' cm de profundidade e 1,5 cm de espessura.',
  f.slug
from (values
  ('uv-avela', 'UV AVELA', 'Avela', null::text, 1),
  ('uv-branco-artigo', 'UV BRANCO ARTIGO', 'Branco', 'Artigo', 2),
  ('uv-preto', 'UV PRETO', 'Preto', null, 3),
  ('uv-teka-madri', 'UV TEKA MADRI', 'Teka Madri', null, 4),
  ('uv-chocolate', 'UV CHOCOLATE', 'Chocolate', null, 5)
) as f(slug, suf, cor, padrao, ord)
join (values
  ('uv-avela',60,20,1),('uv-avela',60,25,2),('uv-avela',60,30,3),('uv-avela',90,20,4),('uv-avela',90,25,5),
  ('uv-avela',90,30,6),('uv-avela',120,20,7),('uv-avela',120,25,8),('uv-avela',120,30,9),('uv-avela',56,8,10),
  ('uv-branco-artigo',60,20,1),('uv-branco-artigo',60,25,2),('uv-branco-artigo',60,30,3),('uv-branco-artigo',90,20,4),
  ('uv-branco-artigo',90,25,5),('uv-branco-artigo',90,30,6),('uv-branco-artigo',120,20,7),('uv-branco-artigo',120,25,8),
  ('uv-branco-artigo',120,30,9),
  ('uv-preto',60,20,1),('uv-preto',60,25,2),('uv-preto',60,30,3),('uv-preto',90,20,4),('uv-preto',90,25,5),
  ('uv-preto',90,30,6),('uv-preto',120,20,7),('uv-preto',120,25,8),('uv-preto',120,30,9),('uv-preto',56,8,10),
  ('uv-teka-madri',60,20,1),('uv-teka-madri',60,30,2),('uv-teka-madri',90,20,3),('uv-teka-madri',120,20,4),
  ('uv-teka-madri',120,30,5),
  ('uv-chocolate',60,20,1),('uv-chocolate',60,25,2),('uv-chocolate',60,30,3),('uv-chocolate',90,20,4),
  ('uv-chocolate',90,25,5),('uv-chocolate',90,30,6),('uv-chocolate',120,20,7),('uv-chocolate',120,25,8),
  ('uv-chocolate',120,30,9)
) as s(fam, c, p, ord) on s.fam = f.slug
order by f.ord, s.ord;

insert into public.inventory (product_id, quantidade) select id, 0 from public.products;

insert into public.integrations (canal, nome) values
  ('mercado-livre','Mercado Livre'),('shopee','Shopee'),('amazon','Amazon'),('magalu','Magalu');
