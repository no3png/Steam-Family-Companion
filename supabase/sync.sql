-- À exécuter UNE fois (SQL Editor > New query > Run) avant la première synchro.
create extension if not exists pg_trgm with schema public;
create index if not exists docs_catalog_nom on public.docs using gin ((data->>'n') public.gin_trgm_ops) where coll = 'catalog';
create or replace function public.merge_catalog(rows jsonb) returns void language sql security definer set search_path = public
as $$ insert into docs(coll,id,data) select 'catalog', r->>'id', coalesce(r->'data','{}') from jsonb_array_elements(rows) r
 on conflict (coll,id) do update set data = docs.data || excluded.data $$;
revoke execute on function public.merge_catalog(jsonb) from public, anon, authenticated;
