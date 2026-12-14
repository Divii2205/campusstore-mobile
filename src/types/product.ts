export type Product = {
  /** The database id, turned into a string. */
  id: string;
  name: string;
  image: string;
  /** The id of the category this product belongs to, as a string. */
  category_id: string;
  /** Pack size label, for example "Pack of 5" or "750 ml". */
  quantity: string;
  /** Price in rupees as a number. The ₹ symbol is added in the UI. */
  price: number;
};
