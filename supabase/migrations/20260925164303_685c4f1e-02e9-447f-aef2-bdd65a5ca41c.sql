drop policy if exists "read settings" on public.settings;
revoke select on public.settings from anon;

drop policy if exists "public read categories" on public.categories;
create policy "public read active categories" on public.categories for select to anon, authenticated
  using (ativo or public.has_role(auth.uid(), 'admin'::app_role));

drop policy if exists "public read inventory" on public.inventory;
create policy "public read store inventory" on public.inventory for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = inventory.product_id and p.disponivel_loja and p.status = 'ativo')
         or public.has_role(auth.uid(), 'admin'::app_role));