revoke execute on function public.handle_new_user() from public, anon, authenticated;
drop policy "public read store products" on public.products;
create policy "anon read store products" on public.products for select to anon
  using (disponivel_loja and status = 'ativo');
create policy "auth read store products" on public.products for select to authenticated
  using ((disponivel_loja and status = 'ativo') or public.has_role(auth.uid(), 'admin'));
revoke execute on function public.has_role(uuid, app_role) from public, anon;
grant execute on function public.has_role(uuid, app_role) to authenticated;