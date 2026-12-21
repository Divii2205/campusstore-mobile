import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

import {
  addItem,
  countFor,
  decrementItem,
  refreshItems,
  removeItem,
  totalAmount as sumAmount,
  totalItems as sumItems,
} from './cartLogic';

type CartContextValue = {
  /** The rows in the basket. Read only: change it with the actions below. */
  items: CartItem[];
  /** Number of selected units. Worked out from `items` every time. Never stored. */
  totalItems: number;
  /** Total price in rupees. Worked out from `items` every time. Never stored. */
  totalAmount: number;
  /** Adds one unit of the product. */
  addToCart: (product: Product) => void;
  /** Removes one unit. The row is removed at zero. An unknown id does nothing. */
  decrementQuantity: (productId: string) => void;
  /** Refreshes name, price and pack size of basket rows from freshly loaded catalogue rows. */
  syncProducts: (products: Product[]) => void;
  /** Removes the whole row for this product id. */
  removeFromCart: (productId: string) => void;
  /** Empties the basket. */
  clearCart: () => void;
  /** How many units of this product id are in the basket. */
  getProductCount: (productId: string) => number;
};

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Holds the basket for the whole app.
 * It is mounted once in the root layout, above every screen, so the basket
 * survives moving between categories. It lives in memory only.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // The functional form reads the latest list, so quick repeated taps never lose a count.
  const addToCart = useCallback((product: Product) => {
    setItems((previous) => addItem(previous, product));
  }, []);

  const decrementQuantity = useCallback((productId: string) => {
    setItems((previous) => decrementItem(previous, productId));
  }, []);

  const syncProducts = useCallback((products: Product[]) => {
    setItems((previous) => refreshItems(previous, products));
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((previous) => removeItem(previous, productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const getProductCount = useCallback((productId: string) => countFor(items, productId), [items]);

  // Derived values: no separate state, so they can never disagree with `items`.
  const totalItems = useMemo(() => sumItems(items), [items]);
  const totalAmount = useMemo(() => sumAmount(items), [items]);

  const value = useMemo(
    () => ({
      items,
      totalItems,
      totalAmount,
      addToCart,
      decrementQuantity,
      syncProducts,
      removeFromCart,
      clearCart,
      getProductCount,
    }),
    [
      items,
      totalItems,
      totalAmount,
      addToCart,
      decrementQuantity,
      syncProducts,
      removeFromCart,
      clearCart,
      getProductCount,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Reads the basket. It must be used under CartProvider. */
export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside CartProvider. Check src/app/_layout.tsx.');
  }
  return context;
}
