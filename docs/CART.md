# Cart design notes

How the basket works, in plain words. It was built in Assignments 11 to 15.

## Two different numbers

| Name | Where it lives | Meaning | Example |
| --- | --- | --- | --- |
| Package quantity | `product.quantity` (from the database) | The pack size label | `Pack of 5`, `500 ml` |
| Selected count | `CartItem.count` (in the basket) | How many the shopper picked | `3` |

They are never added together or mixed. The pack size is text. The count is a number.

## State shape

```text
CartProvider  (one, above all routes, in src/app/_layout.tsx)
└── items: CartItem[]            the only stored basket state
      CartItem = { product: Product, count: number }
      Product  = { id, name, image, category_id, quantity, price }
```

| Rule | Detail |
| --- | --- |
| Identity | A row is found by `product.id`. The name is not used. |
| One row per product | Adding a known id raises `count`. It never adds a second row. |
| No zero rows | A row at count 0 is removed. |
| Immutable | Every action builds a new list. Old lists and rows are never changed. |

## Actions

| Action | What it does | Edge cases |
| --- | --- | --- |
| `addToCart(product)` | New id: appends `{ product, count: 1 }`. Known id: `count + 1` and the row takes the product as it is now. | none |
| `decrementQuantity(id)` | `count - 1`. Removes the row at 1. | Unknown id: nothing changes |
| `removeFromCart(id)` | Removes the whole row. | Unknown id: nothing changes |
| `clearCart()` | Empties the basket. | Safe on an empty basket |
| `syncProducts(products)` | Refreshes name, price and pack size of rows that are already in the basket, from freshly loaded catalogue rows. Counts never change. | If nothing differs, the same list is kept |
| `getProductCount(id)` | Returns the count, or 0. | Unknown id: 0 |

All updates use the functional form `setItems(previous => ...)`. They start from the newest list, so quick repeated taps never lose a count.

## Derived values

| Value | How it is worked out |
| --- | --- |
| `totalItems` | The sum of every row's `count` (`reduce`) |
| `totalAmount` | The sum of every row's `price × count` (`reduce`) |
| Rows (products) | `items.length` |
| A card's count | `getProductCount(product.id)` |

They are computed from `items` every time (`useMemo`). They are **not** stored in state. A second copy could go out of date. Two units of one product are two items but one row.

## Who reads the basket

| Surface | Reads |
| --- | --- |
| Product card (ADD or selector) | `getProductCount` |
| Floating cart bar | `totalItems`, `totalAmount` |
| Cart screen rows and footer | `items`, `totalItems`, `totalAmount` |
| Category screen | `syncProducts` after each successful load |

## Why the basket resets after a cold restart

The basket is plain React state in memory. When the app is closed or the web page is reloaded, the memory is released and the state starts empty again. Saving the basket to the device is a different feature (storage), and it is not part of this stage. Signing in later does not change this: session storage and basket storage are separate.

## What the cart never does

- It never writes to the database. Cart actions send no requests.
- It never shows made-up products. Empty and failed catalogue states stay different from each other.
- There is no checkout, order or payment.

## Known limits

| Limit | Why |
| --- | --- |
| Prices in the basket follow the catalogue only when a category screen loads or the product is added again | The basket keeps a copy of the product. It is refreshed at those two moments. |
| A product deleted from the database stays in the basket until removed | The basket is not connected to the database. |
| Only the web preview was measured for layout | No phone or emulator was available for the automated checks. |
