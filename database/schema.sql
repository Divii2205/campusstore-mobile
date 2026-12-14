-- CampusStore database schema (Assignment 6)
--
-- Run this once in the Supabase SQL Editor of your own development project.
-- It is safe to run again: every statement checks before it creates.
--
-- Relationship: one category has many products (one-to-many).
--   category.id  <--  products.category_id
--
-- No client access is given here. RLS is switched on and there are no
-- policies, so the public API cannot read or write anything yet.
-- Read access is added later in permissions.sql (Assignment 8).

-- ---------------------------------------------------------------------------
-- category
-- ---------------------------------------------------------------------------
create table if not exists public.category (
  id         bigint generated always as identity primary key,
  name       text        not null unique,
  image      text        not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- products
-- ---------------------------------------------------------------------------
-- price    : numeric, so money is exact. It can never be negative.
-- quantity : text, because it is a pack-size label such as "Pack of 5" or "750 ml".
-- category_id : required. "on delete restrict" blocks deleting a category
--               that still has products, so no product is ever orphaned.
create table if not exists public.products (
  id          bigint generated always as identity primary key,
  name        text          not null,
  image       text          not null,
  quantity    text          not null,
  price       numeric(10,2) not null check (price >= 0),
  category_id bigint        not null
                references public.category (id) on delete restrict
);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
-- Switched on for both tables. With no policy, API users see no rows and can
-- write nothing. The SQL Editor runs as an admin role and is not affected.
alter table public.category enable row level security;
alter table public.products enable row level security;
