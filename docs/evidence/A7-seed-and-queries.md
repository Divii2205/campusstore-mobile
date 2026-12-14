# Assignment 7 — Seed data and SQL exercises evidence

The database now holds the real campus catalogue. These results were read back from the live Supabase project. Nothing here contains a password or a secret key.

## Files

| File | Purpose |
| --- | --- |
| [`database/seed.sql`](../../database/seed.sql) | Batch insert of 6 categories and 15 products. Safe to run again. |
| [`database/queries.sql`](../../database/queries.sql) | The 7 SQL exercises. Only query 7 changes data, and only one row. |

## Seed coverage

| Requirement | Result |
| --- | --- |
| At least 5 categories | **6** categories |
| At least 15 distinct products | **16** products (15 from `seed.sql` plus 1 added by hand) |
| At least 2 products in each populated category | Yes. Every populated category has 3 or more. |
| At least one category with an odd count (3 or 5) | Yes. Stationery, Snacks & Treats, Bottles & Mugs and Room Essentials have 3 each. |
| Category ids are not assumed | Products find their category by **name** in `seed.sql`. The ids here start at 2, so assuming 1 would have been wrong. |
| Prices are numeric, with pack-size text | Yes (`price` is `numeric`, `quantity` is text) |
| Image URLs are HTTPS | Yes. All are real Unsplash photos. None are placeholders. |
| No duplicate seeds | Every insert checks first. Running `seed.sql` twice leaves the counts unchanged. |

### One manual insert and one batch insert

| Method | What was added |
| --- | --- |
| Batch SQL (`seed.sql`) | 6 categories and 15 products |
| Table Editor, by hand | 1 product: **Highlighter Set**, Pack of 4, ₹90, in Study Gear (id 19) |

*Exam Kits* has no products on purpose. It is used to show the empty state in the app and a count of 0 in query 6.

## Query results

### 1. All categories and all products
All 6 categories and every product are listed. The screenshot was taken before the hand-added product, so it shows the 15 seeded products.

![All rows](../../demo/screenshots/A7-1-all-rows.png)

| id | name |
| --- | --- |
| 2 | Stationery |
| 3 | Snacks & Treats |
| 4 | Study Gear |
| 5 | Bottles & Mugs |
| 6 | Room Essentials |
| 7 | Exam Kits |

### 2. Products in one category (Stationery)
The category is chosen by name, not by id.

![Stationery products](../../demo/screenshots/A7-2-category-filter.png)

| id | name | quantity | price |
| --- | --- | --- | --- |
| 5 | Exam Clipboard with Writing Pad | A4 · 1 piece | ₹120 |
| 10 | Ruled Spiral Notebook | A5 · 200 pages | ₹85 |
| 11 | Smooth-Flow Gel Pens | Pack of 5 | ₹50 |

### 3. Partial name search, ignoring case
`where name ilike '%pen%'`

| id | name | price |
| --- | --- | --- |
| 11 | Smooth-Flow Gel Pens | ₹50 |

### 4. Priced below ₹100, and all products by price
Products under ₹100, cheapest first:

| id | name | price |
| --- | --- | --- |
| 4 | Packaged Drinking Water | ₹20 |
| 18 | Classic Salted Potato Chips | ₹30 |
| 7 | Choco Chip Cookies | ₹40 |
| 11 | Smooth-Flow Gel Pens | ₹50 |
| 14 | Masala Instant Noodles | ₹56 |
| 10 | Ruled Spiral Notebook | ₹85 |
| 19 | Highlighter Set | ₹90 |

All 16 products sorted by ascending price run from ₹20 (Packaged Drinking Water) to ₹1499 (Over-Ear Study Headphones).

### 5. Join products to category names

| id | product | category | price |
| --- | --- | --- | --- |
| 4 | Packaged Drinking Water | Bottles & Mugs | ₹20 |
| 5 | Exam Clipboard with Writing Pad | Stationery | ₹120 |
| 6 | Everyday Campus Backpack | Study Gear | ₹1299 |
| 7 | Choco Chip Cookies | Snacks & Treats | ₹40 |
| 8 | LED Study Lamp | Room Essentials | ₹899 |
| 9 | Ceramic Coffee Mug | Bottles & Mugs | ₹199 |
| 10 | Ruled Spiral Notebook | Stationery | ₹85 |
| 11 | Smooth-Flow Gel Pens | Stationery | ₹50 |
| 12 | Mini Desk Succulent | Room Essentials | ₹249 |
| 13 | Scientific Calculator | Study Gear | ₹650 |
| 14 | Masala Instant Noodles | Snacks & Treats | ₹56 |
| 15 | Soft Hostel Pillow | Room Essentials | ₹349 |
| 16 | Over-Ear Study Headphones | Study Gear | ₹1499 |
| 17 | Insulated Steel Bottle | Bottles & Mugs | ₹699 |
| 18 | Classic Salted Potato Chips | Snacks & Treats | ₹30 |
| 19 | Highlighter Set | Study Gear | ₹90 |

### 6. Count of products per category, including empty ones
A `LEFT JOIN` keeps *Exam Kits* in the result with a count of 0.

| id | category | products |
| --- | --- | --- |
| 2 | Stationery | 3 |
| 3 | Snacks & Treats | 3 |
| 4 | Study Gear | 4 |
| 5 | Bottles & Mugs | 3 |
| 6 | Room Essentials | 3 |
| 7 | Exam Kits | 0 |

The counts add up to 16, the same as the number of products.

### 7. Targeted update of one image
`update products set image = '…w=600&q=80…' where name = 'Ruled Spiral Notebook'` changed exactly one row.

| Check | Result |
| --- | --- |
| Product after the update | id 10, Ruled Spiral Notebook |
| New image | `https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&q=80&auto=format&fit=crop` |
| Rows that have the new image | **1** (only the intended product) |

## Security note
These results were read with the public (publishable) key through the Data API. That key can only read. No password or secret key is stored in the repository.
