export type Promotion = {
  id: string;
  /** Name of the category the banner opens. Home looks up its id in the loaded categories. */
  categoryName: string;
  eyebrow: string;
  title: string;
  cta: string;
  background: string;
  image: string;
};

export const promotions: Promotion[] = [
  {
    id: 'promo-exam',
    categoryName: 'Stationery',
    eyebrow: 'MID-SEM READY',
    title: 'Notebooks, pens & clipboards for exam week',
    cta: 'Shop stationery',
    background: '#14213D',
    image:
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'promo-snacks',
    categoryName: 'Snacks & Treats',
    eyebrow: 'LATE-NIGHT CRAVINGS',
    title: 'Hostel snacks restocked every evening',
    cta: 'Shop snacks',
    background: '#7A2E1F',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'promo-room',
    categoryName: 'Room Essentials',
    eyebrow: 'NEW SEMESTER',
    title: 'Make your hostel room feel like home',
    cta: 'Shop room essentials',
    background: '#1F5C46',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=70&auto=format&fit=crop',
  },
];
