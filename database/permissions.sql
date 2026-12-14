-- CampusStore API permissions (Assignment 8)
--
-- Goal: anyone can READ the catalogue. Nobody using the public API can
-- change it.
--
-- Three separate layers, and all three must agree:
--   1. Exposure : the table is in the "public" schema, which the Data API serves.
--   2. Grants   : which operations a role may run (SELECT, INSERT, ...).
--   3. RLS      : which rows a role may see, decided by policies.
--
-- Run this in the SQL Editor of your own development project, after
-- schema.sql and seed.sql. It is safe to run again.

-- ---------------------------------------------------------------------------
-- Inspect first (read only). Run these before and after to see the change.
-- ---------------------------------------------------------------------------
-- Existing grants for the two public client roles:
select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('category', 'products')
  and grantee in ('anon', 'authenticated')
order by table_name, grantee, privilege_type;

-- Existing policies:
select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public'
  and tablename in ('category', 'products')
order by tablename, policyname;

-- ---------------------------------------------------------------------------
-- 1. Grants: SELECT only
-- ---------------------------------------------------------------------------
-- Start from nothing, so no leftover INSERT / UPDATE / DELETE remains.
revoke all on public.category from anon, authenticated;
revoke all on public.products from anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on public.category to anon, authenticated;
grant select on public.products to anon, authenticated;

-- ---------------------------------------------------------------------------
-- 2. RLS: stays enabled; one read policy per table, no write policies
-- ---------------------------------------------------------------------------
alter table public.category enable row level security;
alter table public.products enable row level security;

-- Dropping first means this file never creates a duplicate policy.
drop policy if exists "Public can read categories" on public.category;
create policy "Public can read categories"
  on public.category
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- Verify
-- ---------------------------------------------------------------------------
-- Expected: only SELECT for anon and authenticated on both tables.
select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('category', 'products')
  and grantee in ('anon', 'authenticated')
order by table_name, grantee, privilege_type;

-- Expected: exactly one SELECT policy per table.
select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public'
  and tablename in ('category', 'products')
order by tablename, policyname;

-- Expected: rls_enabled = true for both tables.
select relname as table_name, relrowsecurity as rls_enabled
from pg_class
where relnamespace = 'public'::regnamespace
  and relname in ('category', 'products')
order by relname;

-- Expected: anon and authenticated can select, and cannot insert/update/delete.
select r.role,
       has_table_privilege(r.role, 'public.products', 'SELECT') as can_select,
       has_table_privilege(r.role, 'public.products', 'INSERT') as can_insert,
       has_table_privilege(r.role, 'public.products', 'UPDATE') as can_update,
       has_table_privilege(r.role, 'public.products', 'DELETE') as can_delete
from (values ('anon'), ('authenticated')) as r (role);
