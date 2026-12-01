export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image:
      'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'snacks',
    name: 'Snacks & Treats',
    image:
      'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'bottles',
    name: 'Bottles & Mugs',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: 'exam-kits',
    name: 'Exam Kits',
    image:
      'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=400&q=70&auto=format&fit=crop',
  },
];
