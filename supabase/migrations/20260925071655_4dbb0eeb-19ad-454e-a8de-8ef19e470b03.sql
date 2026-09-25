create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  nome text not null, email text not null, telefone text, mensagem text not null,
  status text not null default 'novo',
  created_at timestamptz not null default now()
);
grant insert on public.quote_requests to anon, authenticated;
grant select, update on public.quote_requests to authenticated;
grant all on public.quote_requests to service_role;
alter table public.quote_requests enable row level security;
create policy "anyone can request quote" on public.quote_requests for insert to anon, authenticated
  with check (length(nome) between 2 and 120 and length(email) between 5 and 200 and length(mensagem) between 5 and 3000);
create policy "admin read quotes" on public.quote_requests for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "admin update quotes" on public.quote_requests for update to authenticated using (public.has_role(auth.uid(), 'admin'));