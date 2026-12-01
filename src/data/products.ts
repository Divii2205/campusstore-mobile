export type Product = {
  id: string;
  /** Must match a Category.id in src/data/categories.ts */
  categoryId: string;
  name: string;
  /** Price in rupees, stored as a number; the ₹ symbol is added in the UI. */
  price: number;
  /** Pack size or quantity label, e.g. "Pack of 5" or "750 ml". */
  quantity: string;
  image: string;
};

const unsplash = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?w=400&q=70&auto=format&fit=crop`;

export const products: Product[] = [
  // Stationery
  {
    id: 'p-101',
    categoryId: 'stationery',
    name: 'Ruled Spiral Notebook',
    price: 85,
    quantity: 'A5 · 200 pages',
    image: unsplash('1531346878377-a5be20888e57'),
  },
  {
    id: 'p-102',
    categoryId: 'stationery',
    name: 'Smooth-Flow Gel Pens',
    price: 50,
    quantity: 'Pack of 5',
    image: unsplash('1585336261022-680e295ce3fe'),
  },
  {
    id: 'p-103',
    categoryId: 'stationery',
    name: 'Exam Clipboard with Writing Pad',
    price: 120,
    quantity: 'A4 · 1 piece',
    image: unsplash('1586281380349-632531db7ed4'),
  },

  // Snacks & Treats
  {
    id: 'p-201',
    categoryId: 'snacks',
    name: 'Classic Salted Potato Chips',
    price: 30,
    quantity: '52 g',
    image: unsplash('1599490659213-e2b9527bd087'),
  },
  {
    id: 'p-202',
    categoryId: 'snacks',
    name: 'Choco Chip Cookies',
    price: 40,
    quantity: 'Pack of 6',
    image: unsplash('1499636136210-6f4ee915583e'),
  },
  {
    id: 'p-203',
    categoryId: 'snacks',
    name: 'Masala Instant Noodles',
    price: 56,
    quantity: 'Pack of 4',
    image: unsplash('1612929633738-8fe44f7ec841'),
  },

  // Study Gear
  {
    id: 'p-301',
    categoryId: 'study-gear',
    name: 'Everyday Campus Backpack',
    price: 1299,
    quantity: '28 L',
    image: unsplash('1553062407-98eeb64c6a62'),
  },
  {
    id: 'p-302',
    categoryId: 'study-gear',
    name: 'Scientific Calculator',
    price: 650,
    quantity: '240 functions',
    image: unsplash('1587145820266-a5951ee6f620'),
  },
  {
    id: 'p-303',
    categoryId: 'study-gear',
    name: 'Over-Ear Study Headphones',
    price: 1499,
    quantity: 'Wired · 1 piece',
    image: unsplash('1505740420928-5e560c06d30e'),
  },

  // Bottles & Mugs
  {
    id: 'p-401',
    categoryId: 'bottles',
    name: 'Insulated Steel Bottle',
    price: 699,
    quantity: '750 ml',
    image: unsplash('1602143407151-7111542de6e8'),
  },
  {
    id: 'p-402',
    categoryId: 'bottles',
    name: 'Packaged Drinking Water',
    price: 20,
    quantity: '1 L',
    image: unsplash('1523362628745-0c100150b504'),
  },
  {
    id: 'p-403',
    categoryId: 'bottles',
    name: 'Ceramic Coffee Mug',
    price: 199,
    quantity: '350 ml',
    image: unsplash('1514228742587-6b1558fcca3d'),
  },

  // Room Essentials
  {
    id: 'p-501',
    categoryId: 'room-essentials',
    name: 'LED Study Lamp',
    price: 899,
    quantity: '3 brightness modes',
    image: unsplash('1507473885765-e6ed057f782c'),
  },
  {
    id: 'p-502',
    categoryId: 'room-essentials',
    name: 'Soft Hostel Pillow',
    price: 349,
    quantity: '45 × 70 cm',
    image: unsplash('1584100936595-c0654b55a2e2'),
  },
  {
    id: 'p-503',
    categoryId: 'room-essentials',
    name: 'Mini Desk Succulent',
    price: 249,
    quantity: 'Pot included',
    image: unsplash('1485955900006-10f4d324d411'),
  },

  // Exam Kits: intentionally no products yet (restocking before mid-semester exams).
];
