import type { Product } from '@/types/product';

/**
 * One row in the basket.
 *
 * `count` is how many of this product the shopper selected.
 * It is not the same as `product.quantity`, which is the pack size label,
 * for example "500 ml" or "Pack of 5".
 */
export type CartItem = {
  product: Product;
  count: number;
};
