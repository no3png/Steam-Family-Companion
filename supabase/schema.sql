-- Steam Family : à coller dans Supabase > SQL Editor, puis « Run ».

create table public.docs(
  coll text not null,
  id text not null,
  data jsonb not null default '{}',
  created_at timestamptz not null default now(),
  primary key (coll, id)
);
create table public.profiles(
  user_id uuid primary key references auth.users on delete cascade,
  member smallint not null unique check (member between 0 and 5),
  admin boolean not null default false
);

alter table public.docs enable row level security;
alter table public.profiles enable row level security;
alter table public.docs replica identity full;

create function public.is_member() returns boolean language sql security definer stable set search_path = public
as $$ select exists(select 1 from profiles where user_id = auth.uid()) $$;
create function public.is_admin() returns boolean language sql security definer stable set search_path = public
as $$ select coalesce((select admin from profiles where user_id = auth.uid()), false) $$;

-- Les membres lisent tout.
create policy docs_lecture on public.docs for select to authenticated using (public.is_member());
-- Les membres écrivent les wishlists et l'historique.
create policy docs_membres on public.docs for all to authenticated
  using (coll in ('wish','events') and public.is_member())
  with check (coll in ('wish','events') and public.is_member());
-- Seul l'admin écrit le catalogue, les achats et les infos de synchro.
create policy docs_admin on public.docs for all to authenticated
  using (coll in ('catalog','bought','meta') and public.is_admin())
  with check (coll in ('catalog','bought','meta') and public.is_admin());

create policy profils_lecture on public.profiles for select to authenticated using (true);
create policy profils_creation on public.profiles for insert to authenticated
  with check (user_id = auth.uid() and admin = false);

alter publication supabase_realtime add table public.docs;
