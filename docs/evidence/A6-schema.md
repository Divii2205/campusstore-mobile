# Assignment 6 — Database schema evidence

The CampusStore catalogue now has a real database in a Supabase project (PostgreSQL). This file shows what was built and how it was checked.

## What was built

| Item | Value |
| --- | --- |
| Setup script | [`database/schema.sql`](../../database/schema.sql) |
| Check script | [`database/schema-checks.sql`](../../database/schema-checks.sql) |
| Tables | `public.category` and `public.products` |
| Data API | On, with the `public` schema exposed |
| Auto-grant to new tables | Off. Access is given on purpose in Assignment 8. |
| RLS | On for both tables. There are no policies yet, so the public API sees nothing. |

## The relationship

One category has many products.

```text
category (1) ──────< products (many)
   id  ◄──────────── category_id
```

| Rule | How the database enforces it |
| --- | --- |
| A product must belong to a category | `category_id` is `NOT NULL` |
| The category must exist | `category_id` is a foreign key to `category.id` |
| A category with products cannot be deleted | The key uses `ON DELETE RESTRICT`, so no product is ever orphaned |
| Category names do not repeat | `UNIQUE (name)` |
| A price is never negative | `CHECK (price >= 0)` |
| Ids are created by the database | `generated always as identity` |

## Column types

| Table | Column | Type | Notes |
| --- | --- | --- | --- |
| category | `id` | `bigint` identity | Primary key |
| category | `name` | `text` | Not null, unique |
| category | `image` | `text` | Not null (image URL) |
| category | `created_at` | `timestamptz` | Default `now()` |
| products | `id` | `bigint` identity | Primary key |
| products | `name` | `text` | Not null |
| products | `image` | `text` | Not null (image URL) |
| products | `quantity` | `text` | Not null. It is a label such as "Pack of 5" or "750 ml". |
| products | `price` | `numeric(10,2)` | Not null, `CHECK (price >= 0)`. Numeric keeps money exact. |
| products | `category_id` | `bigint` | Not null, foreign key to `category.id` |

## Proof from the live project

The screenshot below lists every constraint in the Supabase project, read from the database itself.

![Constraints in the live project](../../demo/screenshots/A6-2-checks.png)

| Constraint | Rule shown |
| --- | --- |
| `category_pkey` | `PRIMARY KEY (id)` |
| `category_name_key` | `UNIQUE (name)` |
| `products_price_check` | `CHECK ((price >= (0)::numeric))` |
| `products_category_id_fkey` | `FOREIGN KEY (category_id) REFERENCES category(id) ON DELETE RESTRICT` |
| `products_pkey` | `PRIMARY KEY (id)` |

The Table Editor screenshot shows the tables with Row Level Security enabled.

![Table Editor with RLS enabled](../../demo/screenshots/A6-1-tables.png)

## Controlled tests

[`database/schema-checks.sql`](../../database/schema-checks.sql) tries to break each rule. Every bad insert must be rejected, and nothing is saved. Part 1 runs on the empty tables.

| Check | Expected result |
| --- | --- |
| Insert a product with a price of -5 | Rejected by `products_price_check` |
| Insert a product with a category id that does not exist | Rejected by `products_category_id_fkey` |
| Insert a product with no name | Rejected: null value in column "name" |
| Insert a category with no image | Rejected: null value in column "image" |
| Check RLS on both tables | `relrowsecurity = true` for `category` and `products` |

These checks were run on a local PostgreSQL copy of the schema and every one passed. The live project has the same constraints (see the screenshot above), so the same inserts are rejected there.

## Secrets

No password or secret key is stored in this repository. The `.env` file is ignored by git.
