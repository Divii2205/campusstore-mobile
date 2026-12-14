-- CampusStore SQL exercises (Assignment 7)
--
-- Run each numbered query on its own in the Supabase SQL Editor, after
-- schema.sql and seed.sql. Only query 7 changes data, and it changes one row.
-- Results are written up in docs/evidence/A7-seed-and-queries.md.

-- 1. List all categories and all products ------------------------------------
select * from public.category order by id;

select * from public.products order by id;

-- 2. Products in one selected category ---------------------------------------
-- The category is chosen by name, so no id is assumed.
select p.*
from public.products p
where p.category_id = (select id from public.category where name = 'Stationery')
order by p.id;

-- 3. Find products by a partial name, ignoring upper/lower case --------------
select id, name, price
from public.products
where name ilike '%pen%';

-- 4. Products priced below ₹100, and all products by price (low to high) -----
select id, name, price
from public.products
where price < 100
order by price asc;

select id, name, price
from public.products
order by price asc;

-- 5. Join products to their category names -----------------------------------
select p.id, p.name as product, c.name as category, p.price
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

-- 6. Count products per category, including categories with none --------------
-- LEFT JOIN keeps "Exam Kits" in the result with a count of 0.
select c.id, c.name as category, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.id;

-- 7. Targeted update: change ONE product's image, then check it --------------
-- Before: note the current image.
select id, name, image from public.products where name = 'Ruled Spiral Notebook';

-- Update only that product. The WHERE clause matches exactly one row.
update public.products
set image = 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&q=80&auto=format&fit=crop'
where name = 'Ruled Spiral Notebook'
returning id, name, image;

-- After: the same row shows the new image, and no other row has it.
select id, name, image from public.products where name = 'Ruled Spiral Notebook';

select count(*) as rows_with_new_image
from public.products
where image like '%w=600&q=80%';
-- Expected: 1
