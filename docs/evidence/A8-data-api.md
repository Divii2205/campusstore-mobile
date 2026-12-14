# Assignment 8 — Data API security evidence

The catalogue is public to read. Nobody using the public API can change it. This file shows how that is set up and how it was tested.

## Files

| File | Purpose |
| --- | --- |
| [`database/permissions.sql`](../../database/permissions.sql) | Grants, RLS policies, and queries that verify both |
| [`docs/postman/CampusStore-Data-API.postman_collection.json`](../postman/CampusStore-Data-API.postman_collection.json) | Six requests: four reads, one denied write, one check that the data is unchanged |

## Project URL and keys

| Value | Where to find it | Safe in the app? |
| --- | --- | --- |
| Project URL | Supabase, Project Settings, Data API | Yes. It is only an address. |
| Publishable key | Supabase, Project Settings, API Keys | **Yes.** It only identifies the project. What it may do is decided by grants and policies. |
| Secret / service_role key | Supabase, Project Settings, API Keys | **Never.** It skips every security rule. |
| Database password | Chosen when the project was created | **Never.** It gives full access to the database. |

A mobile app can be unpacked, so anything inside it can be read by anyone. That is why only the publishable key goes in the app. The secret key and the database password stay out of the client and out of this repository.

## Three layers, three different jobs

| Layer | Question it answers | Where it is set |
| --- | --- | --- |
| **Table exposure** | Does the API serve this table at all? | The `public` schema is exposed in Data API settings. Tables are not granted automatically. |
| **Operation privileges (grants)** | Which actions may a role run: SELECT, INSERT, UPDATE or DELETE? | `grant select ...` in `permissions.sql` |
| **Row policies (RLS)** | Which rows may the role see? | `create policy ... for select ... using (true)` in `permissions.sql` |

All three must allow a request. If any one says no, the request fails. A read of `products` needs the table to be exposed, `SELECT` to be granted, **and** a policy that lets those rows through.

## What was set up

| Setting | Value |
| --- | --- |
| Roles used by the app | `anon` (guest) and `authenticated` (signed-in user) |
| Privileges on `category` and `products` | `SELECT` only. `INSERT`, `UPDATE`, `DELETE` and everything else are revoked. |
| RLS | Stays on for both tables |
| Policies | One `SELECT` policy per table, for `anon` and `authenticated`. There are no write policies. |
| Duplicates | `permissions.sql` first lists the existing grants and policies. It drops a policy before creating it, so it never adds a second copy. |
| `is_available` column | Not used. The catalogue rows are public on purpose, so every row is readable. |

## Postman checks

These six requests were run with the publishable key only, in the `apikey` header. The URL and key are redacted here. The collection was run with Newman, which is Postman's command-line runner, against the real project.

| # | Request | Result |
| --- | --- | --- |
| 1 | GET all categories | **200**. 6 rows |
| 2 | GET all products | **200**. All products |
| 3 | GET products of one category (`category_id=eq.2`) | **200**. Only Stationery products: ids 5, 10 and 11 |
| 4 | GET products under ₹100, cheapest first (`price=lt.100&order=price.asc`) | **200**. Sorted from ₹20 upward |
| 5 | PATCH a product price with the guest key | **401 Unauthorized**, code `42501`, "permission denied for table products" |
| 6 | GET the same product again | **200**. Price is still `85`, so nothing changed |

![Public read requests](../../demo/screenshots/A8-1-get.png)

![Guest write denied and data unchanged](../../demo/screenshots/A8-2-denied.png)

*The screenshots show the Newman run of the collection. You can import the same collection into the Postman app and run it there.*

### The denied write

```text
PATCH /rest/v1/products?id=eq.10        apikey: <publishable-key>
body: { "price": 1 }

401 Unauthorized
{ "code": "42501", "message": "permission denied for table products",
  "hint": "Grant the required privileges to the current role with: GRANT UPDATE ON public.products TO anon;" }
```

The database refused the write because the `anon` role has no `UPDATE` privilege. The follow-up read still returns `"price": 85`.

## Why a SQL Editor query does not prove this

The SQL Editor runs as an admin role that skips RLS. A query that works there says nothing about what a guest can do. The proof is a request made with the guest key, like the Postman checks above.

## How the rules were verified

| Check | How | Result |
| --- | --- | --- |
| Guest can read both tables | Postman requests 1 to 4 on the live project | Passed |
| Guest cannot update | Postman request 5 on the live project | Denied (401) |
| Data is unchanged | Postman request 6 on the live project | Passed |
| Guest cannot insert or delete, and signed-in users cannot update | `permissions.sql` run on a local PostgreSQL copy, acting as each role | All denied |
| Grants and policies are as intended | The verification queries at the bottom of `permissions.sql` | Only `SELECT` is granted. One `SELECT` policy per table. |

No private keys or tokens appear in the code, the collection or the screenshots.
