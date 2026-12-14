-- CampusStore schema checks (Assignment 6)
--
-- Controlled tests that prove the constraints work. Nothing is saved: every
-- bad insert is rejected. Each part ends with a results table, one row per
-- check, so it is easy to read and to screenshot.
--
-- Part 1 can run on the empty tables, right after schema.sql.
-- Part 2 needs the seed data from seed.sql (Assignment 7).
-- Run each part as one script (select all, then Run).

-- ===========================================================================
-- Part 1: run after schema.sql
-- ===========================================================================
drop table if exists pg_temp.check_results;
create temp table check_results (check_name text, outcome text);

-- 1a. A negative price is rejected by the CHECK constraint.
do $$
begin
  insert into public.products (name, image, quantity, price, category_id)
  values ('Test item', 'https://example.com/a.jpg', '1 piece', -5, -1);
  insert into check_results values ('Negative price is rejected', 'FAIL: it was accepted');
exception when check_violation then
  insert into check_results values ('Negative price is rejected', 'PASS: ' || sqlerrm);
end $$;

-- 1b. A product that points to a category that does not exist is rejected.
do $$
begin
  insert into public.products (name, image, quantity, price, category_id)
  values ('Test item', 'https://example.com/a.jpg', '1 piece', 10, -1);
  insert into check_results values ('Invalid category reference is rejected', 'FAIL: it was accepted');
exception when foreign_key_violation then
  insert into check_results values ('Invalid category reference is rejected', 'PASS: ' || sqlerrm);
end $$;

-- 1c. Required fields cannot be null.
do $$
begin
  insert into public.products (name, image, quantity, price, category_id)
  values (null, 'https://example.com/a.jpg', '1 piece', 10, -1);
  insert into check_results values ('Null product name is rejected', 'FAIL: it was accepted');
exception when not_null_violation then
  insert into check_results values ('Null product name is rejected', 'PASS: ' || sqlerrm);
end $$;

do $$
begin
  insert into public.category (name, image) values ('No image category', null);
  insert into check_results values ('Null category image is rejected', 'FAIL: it was accepted');
exception when not_null_violation then
  insert into check_results values ('Null category image is rejected', 'PASS: ' || sqlerrm);
end $$;

-- 1d. RLS is switched on for both tables.
insert into check_results
select 'RLS is enabled on ' || c.relname,
       case when c.relrowsecurity then 'PASS: row level security is on' else 'FAIL: RLS is off' end
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relname in ('category', 'products')
order by c.relname;

select * from check_results;

-- ===========================================================================
-- Part 2: run after seed.sql
-- ===========================================================================
drop table if exists pg_temp.check_results;
create temp table check_results (check_name text, outcome text);

-- 2a. A category name must be unique.
do $$
begin
  insert into public.category (name, image)
  values ('Stationery', 'https://example.com/a.jpg');
  insert into check_results values ('Duplicate category name is rejected', 'FAIL: it was accepted');
exception when unique_violation then
  insert into check_results values ('Duplicate category name is rejected', 'PASS: ' || sqlerrm);
end $$;

-- 2b. A category that still has products cannot be deleted.
-- "on delete restrict" reports restrict_violation (23001); a plain foreign
-- key reports foreign_key_violation (23503). Either one means it was blocked.
do $$
begin
  delete from public.category
  where id = (select category_id from public.products limit 1);
  insert into check_results values ('Deleting a category that has products is rejected', 'FAIL: it was deleted');
exception when restrict_violation or foreign_key_violation then
  insert into check_results values ('Deleting a category that has products is rejected', 'PASS: ' || sqlerrm);
end $$;

-- 2c. Every product points to a real category (expected: 0 orphans).
insert into check_results
select 'No orphaned products',
       case when count(*) = 0 then 'PASS: 0 orphans' else 'FAIL: ' || count(*) || ' orphans' end
from public.products p
left join public.category c on c.id = p.category_id
where c.id is null;

select * from check_results;
