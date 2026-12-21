import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

/**
 * Pure basket rules. Each function takes the old list and returns a new one.
 * The old list is never changed, so React can see that the state is new.
 * The product id is the only identity: two products with the same name but
 * different ids are two different rows.
 */

/**
 * Adds one unit. A new product gets a new row, a known product gets count + 1.
 * The row also takes the product as it is now, so the price in the cart is the
 * price the shopper just saw on the card.
 */
export function addItem(items: CartItem[], product: Product): CartItem[] {
  const exists = items.some((item) => item.product.id === product.id);
  if (!exists) return [...items, { product, count: 1 }];
  return items.map((item) =>
    item.product.id === product.id ? { product, count: item.count + 1 } : item,
  );
}

/** How many of this product are in the basket. 0 when it is not there. */
export function countFor(items: CartItem[], productId: string): number {
  return items.find((item) => item.product.id === productId)?.count ?? 0;
}

/**
 * Removes one unit. The row disappears when its count reaches zero,
 * so there is never an invisible zero-count row.
 * An unknown id changes nothing and returns the same list.
 */
export function decrementItem(items: CartItem[], productId: string): CartItem[] {
  const row = items.find((item) => item.product.id === productId);
  if (!row) return items;
  if (row.count <= 1) return items.filter((item) => item.product.id !== productId);
  return items.map((item) =>
    item.product.id === productId ? { ...item, count: item.count - 1 } : item,
  );
}

/** Total number of selected units: 2 notebooks and 1 pen are 3 items but 2 rows. */
export function totalItems(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.count, 0);
}

/** Total price: every row's unit price times its count. */
export function totalAmount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.count, 0);
}

/** Removes a whole row, whatever its count. An unknown id changes nothing. */
export function removeItem(items: CartItem[], productId: string): CartItem[] {
  if (!items.some((item) => item.product.id === productId)) return items;
  return items.filter((item) => item.product.id !== productId);
}

const sameProduct = (a: Product, b: Product): boolean =>
  a.name === b.name &&
  a.image === b.image &&
  a.quantity === b.quantity &&
  a.price === b.price &&
  a.category_id === b.category_id;

/**
 * Updates the product details of rows that are already in the basket, using
 * freshly loaded catalogue rows. Counts never change. Rows that are not in the
 * new list are left alone. If nothing differs, the same list is returned,
 * so React does not render again.
 */
export function refreshItems(items: CartItem[], latest: Product[]): CartItem[] {
  if (items.length === 0 || latest.length === 0) return items;
  const byId = new Map(latest.map((product) => [product.id, product]));
  let changed = false;
  const next = items.map((item) => {
    const fresh = byId.get(item.product.id);
    if (!fresh || sameProduct(item.product, fresh)) return item;
    changed = true;
    return { ...item, product: fresh };
  });
  return changed ? next : items;
}
