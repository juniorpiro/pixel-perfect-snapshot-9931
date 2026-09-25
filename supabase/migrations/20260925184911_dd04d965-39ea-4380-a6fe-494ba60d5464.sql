drop policy "public read active categories" on public.categories;
create policy "anon read active categories" on public.categories for select to anon using (ativo);
create policy "auth read categories" on public.categories for select to authenticated using (ativo or public.has_role(auth.uid(),'admin'));
drop policy "public read store inventory" on public.inventory;
create policy "anon read store inventory" on public.inventory for select to anon using (exists (select 1 from public.products p where p.id=inventory.product_id and p.disponivel_loja and p.status='ativo'));
create policy "auth read store inventory" on public.inventory for select to authenticated using (exists (select 1 from public.products p where p.id=inventory.product_id and p.disponivel_loja and p.status='ativo') or public.has_role(auth.uid(),'admin'));