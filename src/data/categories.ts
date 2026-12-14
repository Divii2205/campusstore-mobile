import type { Category } from '@/types/category';

/**
 * TEMPORARY (Assignment 9 checkpoint).
 * Home now loads categories from Supabase. This local list is used only by the
 * category screen, which still reads local products until Assignment 10.
 * The ids match the ids in this project's Supabase `category` table (2 to 7),
 * so a category opened from Home is found here.
 */

export const categories: Category[] = [
  {
    id: '2',
    name: 'Stationery',
    image:
      'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Snacks & Treats',
    image:
      'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '4',
    name: 'Study Gear',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '5',
    name: 'Bottles & Mugs',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '6',
    name: 'Room Essentials',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=70&auto=format&fit=crop',
  },
  {
    id: '7',
    name: 'Exam Kits',
    image:
      'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=400&q=70&auto=format&fit=crop',
  },
];
