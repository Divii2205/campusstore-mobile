import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

/**
 * Pure basket rules. Each function takes the old list and returns a new one.
 * The old list is never changed, so React can see that the state is new.
 * The product id is the only identity: two products with the same name but
 * different ids are two different rows.
 */

/** Adds one unit. A new product gets a new row, a known product gets count + 1. */
export function addItem(items: CartItem[], product: Product): CartItem[] {
  const exists = items.some((item) => item.product.id === product.id);
  if (!exists) return [...items, { product, count: 1 }];
  return items.map((item) =>
    item.product.id === product.id ? { ...item, count: item.count + 1 } : item,
  );
}

/** How many of this product are in the basket. 0 when it is not there. */
export function countFor(items: CartItem[], productId: string): number {
  return items.find((item) => item.product.id === productId)?.count ?? 0;
}
